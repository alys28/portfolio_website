---
title: "Writing Flash Attention in Triton"
slug: flash-attention-triton
date: 2026-08-24
summary: "A learning project: writing attention kernels by hand to understand what the GPU is actually doing under all the abstraction."
repo: https://github.com/alys28/flash_attention_cuda
---

## Why I did this

I've spent most of my time a few layers up the stack: training models, evaluating them, writing research code. That work leans on `scaled_dot_product_attention` as a black box that takes tensors and returns tensors, and for a long time I was fine with that. But "fine with that" started to feel like a gap. I could write the attention equation from memory and still not tell you why the fused version is faster, or what "fused" even means at the level of the hardware.

So this was a deliberate detour into systems. Not a library anyone should depend on, but a way to force myself through the details I'd been happy to skip. Reimplementing something that already exists, and exists in a far better version, is a good way to find out how much of it you actually understood. The answer, repeatedly, was less than I thought.

What follows is the derivation as I worked through it, and the parts of the implementation that turned out to be harder than the math.

## The memory problem

Standard attention has an embarrassing memory problem. The math is innocent enough:

$$\text{Attn}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$

But look at the shape of $QK^T$. With $Q, K \in \mathbb{R}^{N \times d}$, the score matrix $S$ is $N \times N$, quadratic in sequence length and completely independent of head dimension. At $N = 8192$ that's 67 million floats per head, per layer, materialized in memory just to be immediately consumed by a softmax and a matmul.

The insight behind Flash Attention is that you never actually need $S$ to exist all at once. You need its *effect* on the output. If you can compute the output block by block, the score matrix stays in fast on-chip memory and never touches HBM.

Getting there requires solving one real problem: softmax refuses to be computed incrementally. Or so it appears.

## Softmax doesn't want to be tiled

The numerically stable softmax subtracts the row max before exponentiating, which means it needs three passes over the data:

```
m = -inf
for i = 1 to N:              # pass 1: find the max
    m = max(m, x[i])

l = 0
for j = 1 to N:              # pass 2: sum the exponentials
    l += exp(x[j] - m)

for k = 1 to N:              # pass 3: normalize
    x[k] = exp(x[k] - m) / l
```

Pass 2 depends on the final max from pass 1. Pass 3 depends on the final sum from pass 2. Each pass needs the previous one *finished*, over the whole row. That's exactly the dependency a tiled algorithm can't afford, since you'd need the entire row in memory, which is the thing we're trying to avoid.

The trick is to notice that the max only enters as a shift, and shifts can be corrected after the fact. Keep a running max $m_i$ and a running sum $\ell_i$, and when the max changes, rescale the sum you've accumulated so far:

$$m_i = \max(m_{i-1}, x_i), \qquad \ell_i = \ell_{i-1} \cdot e^{m_{i-1} - m_i} + e^{x_i - m_i}$$

The correction factor $e^{m_{i-1} - m_i}$ retroactively converts every term in $\ell_{i-1}$ from "shifted by the old max" to "shifted by the new max." Concretely, if you've accumulated $e^{3-3} + e^{2-3}$ and then see $x_i = 5$:

$$\ell_2 = (e^{3-3} + e^{2-3}) \cdot e^{3-5} + e^{5-5} = e^{3-5} + e^{2-5} + e^{5-5}$$

Exactly what you'd have gotten with the true max from the start. Passes 1 and 2 fuse into one, and the result is provably identical by induction on $i$.

## Extending the correction to the output

Online softmax handles the normalizer, but attention accumulates something bigger: the output block $O \in \mathbb{R}^{B_r \times d}$. The same rescaling logic applies, one row at a time.

Working through one query block $Q_i$ against key blocks $K_1, K_2, \dots$, the state at step $j$ is:

$$S^{(j)} = Q_i K_j^T, \qquad m^{(j)} = \max\left(m^{(j-1)}, \text{rowmax}(S^{(j)})\right)$$

$$\tilde{P}^{(j)} = \exp\left(S^{(j)} - m^{(j)}\right), \qquad \ell^{(j)} = e^{m^{(j-1)} - m^{(j)}}\ell^{(j-1)} + \text{rowsum}(\tilde{P}^{(j)})$$

$$O^{(j)} = \text{diag}\left(e^{m^{(j-1)} - m^{(j)}}\right)O^{(j-1)} + \tilde{P}^{(j)}V_j$$

That $\text{diag}(\cdot)$ is doing something simple dressed up in notation. Multiplying by a diagonal matrix on the left scales each *row* of $O^{(j-1)}$ by its own correction factor. Row $r$ gets $e^{m_r^{(j-1)} - m_r^{(j)}}$, because each row has its own running max. In code it's just a broadcast multiply, no matrix involved:

```python
o = o * scale[:, None] + tl.dot(p_i, v)
```

Note that $O$ stays *unnormalized* the whole way through. Dividing by $\ell$ at every step would mean undoing and redoing the division on each iteration. Instead you divide exactly once, in the epilogue, after the last key block:

$$O_i = \text{diag}\left(\ell^{(T_c)}\right)^{-1} O^{(T_c)}$$

The peak memory is now $O(B_r \times B_c)$ for one score tile instead of $O(N^2)$ for the whole matrix, and that tile is small enough to live in SRAM.

## The forward kernel

Triton's programming model maps well onto this. Attention is embarrassingly parallel across batch, head, *and* query block: each query block's output depends only on its own $Q_i$ and the full $K, V$, with no cross-block communication. So the launch grid is three-dimensional, and each program owns one $(batch, head, query block)$ triple:

```python
grid = lambda args: (
    BATCH_SIZE,                                      # dim 0: batch index
    NUM_HEADS,                                       # dim 1: head index
    triton.cdiv(SEQ_LEN, args["BLOCK_SIZE_Q"]),      # dim 2: query blocks
)
```

Inside a program, the inner loop walks the key/value blocks, carrying $(O, \ell, m)$ as loop state:

```python
for kv_block_start in range(0, SEQ_LEN, BLOCK_SIZE_KV):
    k = tl.load(k_block_ptr, boundary_check=(0, 1), padding_option='zero')
    v = tl.load(v_block_ptr, boundary_check=(0, 1), padding_option='zero')
    s_i = tl.dot(q, k) * softmax_scale

    row_max = tl.max(s_i, axis=1)
    m_i_1 = tl.maximum(m_i, row_max)
    p_i = tl.exp(s_i - m_i_1[:, None])
    l_i_1 = tl.sum(p_i, axis=1) + l_i * tl.exp(m_i - m_i_1)

    scale = tl.exp(m_i - m_i_1)
    o = o * scale[:, None] + tl.dot(p_i, v)

    k_block_ptr = tl.advance(k_block_ptr, (0, BLOCK_SIZE_KV))
    v_block_ptr = tl.advance(v_block_ptr, (BLOCK_SIZE_KV, 0))
    l_i, m_i = l_i_1, m_i_1
```

Two details that cost me time:

**Transposing K for free.** $S = Q K^T$ needs $K$ transposed, but there's no reason to actually transpose anything in memory. A transpose is just a swap of shape and strides; the underlying buffer is untouched. So you build the block pointer with the dimensions already swapped and let the loads read it in the right order:

```python
k_block_ptr = tl.make_block_ptr(
    base=K + k_base_offset,
    shape=(HEAD_DIM, SEQ_LEN),                  # transposed
    strides=(stride_K_dim, stride_K_seq),       # strides swapped to match
    offsets=(0, 0),
    block_shape=(HEAD_DIM, BLOCK_SIZE_KV),
    order=(0, 1),
)
```

The same fact explains why `.view()` fails on a transposed PyTorch tensor while `.reshape()` works: after a transpose the elements are no longer contiguous in row-major order, so `view` has nothing valid to reinterpret and `reshape` has to allocate.

**Ragged tails.** When `SEQ_LEN` isn't a multiple of `BLOCK_SIZE_KV`, the last block runs off the end of the sequence. Zero-padding the loads isn't enough, because a padded score of $0$ becomes $e^0 = 1$ after exponentiation, which quietly pollutes the normalizer with phantom mass. The fix is to force those positions to $-\infty$ *before* the exponential, so they contribute exactly zero:

```python
kv_positions = kv_block_start + tl.arange(0, BLOCK_SIZE_KV)
kv_valid_mask = kv_positions < SEQ_LEN
s_i = tl.where(kv_valid_mask[None, :], s_i, float("-inf"))
```

Arbitrary masks ride the same path. Rather than hardcoding causality, the kernel takes an optional 4D mask, converts it from boolean to additive $\{0, -\infty\}$ on the host, and adds it into the scores. Causal masking becomes one case of a general mechanism.

## Saving the right thing for the backward pass

The epilogue writes out $O$, and one more quantity:

```python
L_i = m_i + tl.math.log(l_i)
```

This is the logsumexp trick, and it's a genuinely nice piece of bookkeeping. The backward pass needs to recompute $P = \text{softmax}(S)$, which naively means storing both $m$ and $\ell$ per row. But those two always appear in the same combination:

$$\text{softmax}(x_i) = \frac{e^{x_i - m}}{\ell} = \frac{e^{x_i - m}}{e^{\log \ell}} = e^{x_i - m - \log \ell} = e^{x_i - L}$$

One vector instead of two. Store $L \in \mathbb{R}^{N}$ per head, and the backward pass reconstructs any probability it needs with a single subtract-and-exponentiate.

## The backward pass

Backward is where attention gets genuinely interesting, because the naive approach is catastrophic. Softmax is applied row-wise, and the Jacobian of a single row is:

$$\frac{\partial P_i}{\partial S_i} = \text{diag}(P_i) - P_i P_i^T$$

That's $N \times N$ per row, so $N^3$ for the full matrix. Materializing it is out of the question. But the vector-Jacobian product collapses beautifully:

$$dS_i = P_i \circ dP_i - (P_i^T dP_i)P_i$$

The scalar $D_i := P_i^T dP_i$ turns out to have a much cheaper form. Substituting $dP = dO \cdot V^T$:

$$D_i = \sum_j \frac{e^{q_i^T k_j}}{\ell_i} \, dO_i^T v_j = dO_i^T \left(\sum_j \frac{e^{q_i^T k_j}}{\ell_i} v_j\right) = dO_i^T O_i$$

$D_i$ is just the row-wise dot product of $dO$ with the *already-computed output* $O$. No softmax, no scores, just a cheap elementwise multiply and row sum, which is why it gets its own tiny preprocessing kernel:

```python
D_i = tl.sum(dOi * O_i, axis=1)
```

From there, with $dS_{ij} = P_{ij}(dP_{ij} - D_i)$, the three gradients fall out as sums that tile the same way the forward pass did:

$$dq_i = \sum_j dS_{ij}k_j, \qquad dk_j = \sum_i dS_{ij}q_i, \qquad dv_j = \sum_i P_{ij} dO_i$$

There's a parallelization wrinkle here. $dQ$ sums over key blocks; $dK$ and $dV$ sum over query blocks. Fusing them into one kernel would mean two programs racing to accumulate into the same output, so the backward pass splits into two kernels with opposite loop structures. `_attn_bwd_dk_dv` fixes a KV block and iterates over queries; `_attn_bwd_dq` fixes a query block and iterates over KV. Each writes to memory only it owns, and no atomics are needed.

## Where it stands

The forward pass is done and checks out against a PyTorch reference, with max absolute difference around $10^{-2}$ in fp32, which is what you'd expect from a different summation order.

All three backward kernels are written and wired into `torch.autograd.Function`, but I want to be precise about their status: **they are not yet verified against a reference implementation.** The comparison harness is still a stub, and writing it is the next thing on the list. Until it passes, treat the backward as untested code that typechecks and runs, not as something correct. Benchmarks against `torch.nn.functional.scaled_dot_product_attention` come after that; the block sizes are still at the small values I used for debugging, so there's real headroom.

## What I actually got out of it

The thing I was after wasn't a working kernel, since a working kernel already ships with PyTorch. It was the set of intuitions you only get by being forced to make every decision yourself.

A few that stuck:

**The bottleneck usually isn't arithmetic.** Flash Attention does *more* floating-point work than the naive version. The backward pass recomputes $P$ from scratch rather than storing it, and the whole thing is still faster, because it stops moving data between HBM and SRAM. Reading that in a paper is not the same as watching your own kernel's structure be dictated, line by line, by what fits in shared memory.

**Memory layout is a first-class concern.** I understood strides abstractly before this. I understand them differently now that I've spent an evening on a bug that was just a stride computed against the wrong dimension. Transposing $K$ for free by swapping shape and strides, and seeing why `.view()` fails where `.reshape()` succeeds, made a PyTorch error message I'd hit for years finally make sense.

**Most of the difficulty is bookkeeping, not mathematics.** The online softmax derivation is three lines. Getting strides right, keeping the ragged tail from poisoning the normalizer, and working out which loop each kernel should own so two programs never race on the same output: that's where the time actually goes. The math was the easy part, which was not what I expected.

**Correctness is quiet.** A wrong kernel doesn't crash. It returns a tensor of the right shape full of subtly wrong numbers, and the only way you find out is by checking against something you trust. That's exactly why I'm not claiming the backward works yet.

If you're in a similar position, comfortable using these primitives but hazy on what they do, I'd recommend the exercise. Not because the world needs another Flash Attention implementation, but because the abstractions you use every day stop being opaque once you've built a bad version of one yourself.

The code is [on GitHub](https://github.com/alys28/flash_attention_cuda).
