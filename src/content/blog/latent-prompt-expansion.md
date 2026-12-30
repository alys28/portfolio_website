---
title: "Can a diffusion model correct itself?"
slug: latent-prompt-expansion
date: 2026-12-29
summary: "Early work on latent prompt expansion: letting an image model add corrective information to its own prompt during generation."
---

## When the image drifts from the prompt

Text-to-image and image-editing models do not always follow their instructions. Requested objects may be omitted, counts may be incorrect, and colors may be assigned to the wrong objects.

Because the prompt remains fixed throughout generation, no new information can redirect the model once the image begins to diverge from it. This work explores whether the model can instead extend its own prompt during generation with corrective information, an approach I call latent prompt expansion.

The work is at an early stage. The evidence so far consists of preliminary sanity checks and a single-sample overfitting experiment, and the proposed rewriter has not yet been trained.

## Early prompt edits change the image

I first tested whether changing the prompt during generation affects the output. Diffusion models start from noise and clean it up over many steps [\[1\]](https://arxiv.org/abs/2210.02747). In each test, an initial prompt was replaced with an extended prompt at different steps.

In the first test, the starting prompt was “five red balloons, two blue balloons, and one green balloon, floating in a row above a picnic table”. The new prompt added a small yellow bird perched on the table. In the second, a scene with a chair, table and vase gained a lit white candle.

Both additions appeared clearly when the prompt was replaced early, whereas later replacements had little or no visible effect. The earliest replacements also altered the overall composition.

![Grid of balloon images with the prompt swapped at steps 2 to 20; a yellow bird is visible in the earlier swaps](figures/latent-prompt/balloons.html)

Figure 1. Starting prompt: “five red balloons, two blue balloons, and one green balloon, floating in a row above a picnic table”. Swapped in at step t: the same prompt plus “; a small yellow bird is perched on the edge of the table”.

![Grid of furniture images with the prompt swapped at steps 2 to 20; a candle is visible in the earlier swaps](figures/latent-prompt/furniture.html)

Figure 2. Starting prompt: “a small wooden chair, a large metal table, and a medium-sized glass vase placed on top of the table”. Swapped in at step t: the same prompt plus “; a lit white candle stands next to the vase”.

The balloon images also illustrate the underlying problem: the prompt requests five red balloons, yet none appear red. These tests show that new content can be added during generation. They do not show that an existing error can be corrected.

## Method: a learned prompt rewriter

In the tests above, the extended prompts were written by hand. The objective is for a small trainable module, the rewriter, to generate these additions automatically and use them to correct errors in the image, not to introduce arbitrary objects.

At chosen steps, the rewriter looks at:

- the model’s current rough guess of the final image, $x_0$
- the current prompt embeddings
- the timestep, meaning how far along generation is
- the source image, for editing tasks

It then produces a small, fixed number of new embedding vectors and appends them to the prompt. The original prompt is left untouched. Each rewrite replaces the previous one, so the conditioning does not keep growing.

The design is Perceiver-style [\[2\]](https://arxiv.org/abs/2103.03206): a fixed set of learned queries uses cross-attention to pull out what matters from those inputs. This keeps the added compute small.

![Rewriter diagram: inputs form keys and values, learned queries cross-attend to them, then self-attention and an MLP produce new vectors](figures/latent-prompt/arch.svg)

Figure 3. The rewriter. The source image is used only for editing.

To train it, the diffusion model stays frozen, in a setup inspired by reward feedback learning [\[3\]](https://arxiv.org/abs/2304.05977). A reward model scores how well a preview image matches the prompt, with and without the rewriter, using the same seed. The rewriter is pushed to beat the no-rewriter score by a set margin. Small penalties discourage large or unnecessary corrections.

The training loop for the rewriter is:

1. Pick a rewrite timestep.
2. Run the frozen model up to it, applying the rewriter at earlier selected steps without gradients.
3. Apply the rewriter once more, with gradients, and preview the image.
4. Score the preview against a no-rewriter baseline with the same seed.
5. Update only the rewriter.

I also intend to compare two variants: one with a gate that controls how much correction is applied, and one that accumulates corrections across steps.

## Toward reinforcement learning

The training setup above is reward-driven, but it is not reinforcement learning in the usual sense: gradients flow directly from the reward model through the predicted image to the rewriter. This requires a reward that is differentiable with respect to the image.

A natural extension is online reinforcement learning, using methods such as PPO or GRPO. These treat the reward as a black-box score, which would allow a vision-language model to act as a judge. One candidate is EditScore [\[5\]](https://arxiv.org/abs/2509.23909), a reward model designed for online RL in image editing. This extension has not been implemented, and it would not by itself prevent reward hacking.

## Possible reward hacking

The first experiment tested whether appended vectors can change the reward at all. Without the rewriter module, I directly optimized 40 free vectors on one editing example, using EditReward [\[4\]](https://arxiv.org/abs/2509.26346) as the reward model, for 150 steps.

The instruction was: “Add exactly 9 small glowing skulls nestled among the red vines behind the skeleton warrior, 4 lit from within with green fire and 5 left dark and unlit.”

The reward increased. The gap over the unmodified baseline rose from −0.05 at the first step to +0.16 at step 150, with the baseline fixed at 0.689. The curve is noisy but trends upward.

![Line chart over 150 steps: the rewritten reward is noisy but trends upward, ending above the flat baseline of 0.689](figures/latent-prompt/reward.svg)

Figure 4. Rewritten reward against the fixed baseline reward. The distance between the two lines is the reward gap.

The images, however, do not reflect this gain. The rewritten and baseline outputs look almost identical, and neither clearly shows the five requested unlit skulls. This is a possible sign of reward hacking: finding a way to raise the score without making a better image.

![Rewritten and baseline skeleton warrior images side by side, nearly identical, with glowing green skulls among red vines](figures/latent-prompt/skulls.html)

Figure 5. Edit prompt: “Add exactly 9 small glowing skulls nestled among the red vines behind the skeleton warrior, 4 lit from within with green fire and 5 left dark and unlit.” After 150 steps, the two outputs are nearly indistinguishable.

Owing to limited compute, training was stopped at 150 steps, before the reward had clearly levelled off. No visible change has been observed so far, although longer training might produce one.

My hypothesis is that the rewriter needs more direct supervision than a single reward score, such as a signal about what should change in the image. This hypothesis remains untested.

## Limitations and next steps

The overfitting result comes from a single sample with no learned rewriter. The free vectors cannot respond to the image or the prompt, so this run says nothing about generalization.

Next, I plan to:

- Train the actual rewriter on a variety of prompts, which may lead to better generalization.
- Check both the reward and the images on prompts it has not seen.
- Test whether a mid-generation edit can fix a wrong color or count, not just add an object.
- Probe the model’s internal layers to see whether missed details are lost or simply unused.

The central open question is whether a model can learn what to add to its own prompt. I welcome suggestions on stronger forms of supervision.

## References

1. Lipman et al. [Flow Matching for Generative Modeling](https://arxiv.org/abs/2210.02747). 2022.
2. Jaegle et al. [Perceiver: General Perception with Iterative Attention](https://arxiv.org/abs/2103.03206). 2021.
3. Xu et al. [ImageReward: Learning and Evaluating Human Preferences for Text-to-Image Generation](https://arxiv.org/abs/2304.05977). 2023.
4. Wu et al. [EditReward: A Human-Aligned Reward Model for Instruction-Guided Image Editing](https://arxiv.org/abs/2509.26346). 2025.
5. Luo et al. [EditScore: Unlocking Online RL for Image Editing via High-Fidelity Reward Modeling](https://arxiv.org/abs/2509.23909). 2025.
