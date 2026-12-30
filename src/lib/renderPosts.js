import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import MarkdownIt from "markdown-it";
import katex from "katex";

// Runs in Node during the build, never in the browser. The Vite plugin in
// vite.config.js calls readPosts() and serializes the result into a virtual
// module, so markdown-it and KaTeX stay out of the client bundle entirely.
// Resolved against this file rather than process.cwd(), so the posts are found
// no matter which directory the build is invoked from.
export const POSTS_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../content/blog",
);

// Minimal YAML front matter reader: the delimited block at the top of a post.
// Only flat `key: value` pairs are supported, which is all a post header uses.
const parseFrontMatter = (raw) => {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw);
  if (!match) return { data: {}, body: raw };

  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line.trim());
    if (!pair) continue;
    // Strip the quotes an author uses to protect colons inside a value.
    data[pair[1]] = pair[2].trim().replace(/^["'](.*)["']$/, "$1");
  }

  return { data, body: raw.slice(match[0].length) };
};

const renderMath = (expression, displayMode) =>
  katex.renderToString(expression, {
    displayMode,
    // Throwing at build time turns a typo into a failed build rather than a
    // stretch of red error text sitting in the published post.
    throwOnError: true,
    strict: "ignore",
  });

// $$…$$ blocks sit on their own lines; markdown-it would otherwise wrap them
// in a paragraph and mangle the TeX with its inline rules (notably `_`).
const mathBlockPlugin = (md) => {
  md.block.ruler.before("fence", "math_block", (state, start, end, silent) => {
    const startPos = state.bMarks[start] + state.tShift[start];
    if (!state.src.startsWith("$$", startPos)) return false;

    let line = start;
    let closingPos = -1;
    // Scan for the closing fence, allowing single-line `$$x$$` to close itself.
    while (line <= end) {
      const from = line === start ? startPos + 2 : state.bMarks[line] + state.tShift[line];
      const found = state.src.indexOf("$$", from);
      if (found !== -1 && found < state.eMarks[line]) {
        closingPos = found;
        break;
      }
      line += 1;
    }
    if (closingPos === -1) return false;
    if (silent) return true;

    const token = state.push("math_block", "", 0);
    token.content = state.src.slice(startPos + 2, closingPos).trim();
    token.map = [start, line + 1];
    state.line = line + 1;
    return true;
  });

  // Inline $…$. A bare `$` (a price, a shell prompt) must not open math, so the
  // delimiter has to hug non-space and the closer must not be escaped.
  md.inline.ruler.before("escape", "math_inline", (state, silent) => {
    const { src, pos } = state;
    if (src[pos] !== "$" || src[pos + 1] === undefined) return false;
    if (/\s/.test(src[pos + 1])) return false;

    let end = -1;
    for (let i = pos + 1; i < state.posMax; i += 1) {
      if (src[i] === "\\") {
        i += 1;
        continue;
      }
      if (src[i] === "$" && !/\s/.test(src[i - 1])) {
        end = i;
        break;
      }
    }
    if (end === -1) return false;

    if (!silent) {
      const token = state.push("math_inline", "", 0);
      token.content = src.slice(pos + 1, end);
    }
    state.pos = end + 1;
    return true;
  });

  md.renderer.rules.math_block = (tokens, idx) =>
    `<div class="math-block">${renderMath(tokens[idx].content, true)}</div>`;
  md.renderer.rules.math_inline = (tokens, idx) =>
    renderMath(tokens[idx].content, false);
};

const md = new MarkdownIt({ html: false, linkify: true, typographer: true })
  .use(mathBlockPlugin);

// A relative image ending in .svg or .html is a figure kept beside the posts.
// It is inlined rather than linked so it picks up the page's fonts and color
// tokens, dark mode included. `{{ALT}}` in the file takes the image's alt text.
const defaultImage = md.renderer.rules.image;

md.renderer.rules.image = (tokens, idx, options, env, self) => {
  const src = tokens[idx].attrGet("src");
  if (!/^figures\/.+\.(svg|html)$/.test(src)) {
    return defaultImage(tokens, idx, options, env, self);
  }
  const alt = self.renderInlineAsText(tokens[idx].children, options, env);
  const figure = fs.readFileSync(path.join(POSTS_DIR, src), "utf8");
  return `<div class="figure">${figure.replace("{{ALT}}", () => md.utils.escapeHtml(alt))}</div>`;
};

// A figure's markup is block level, which a <p> cannot hold, so the paragraph
// around it is hidden.
md.core.ruler.push("figure_blocks", (state) => {
  state.tokens.forEach((token, i) => {
    const [first, ...rest] = token.children ?? [];
    if (first?.type === "image" && !rest.length && /^figures\//.test(first.attrGet("src"))) {
      state.tokens[i - 1].hidden = true;
      state.tokens[i + 1].hidden = true;
    }
  });
});

// "Figure 1. …" paragraphs are captions.
md.core.ruler.push("figure_captions", (state) => {
  state.tokens.forEach((token, i) => {
    if (token.type === "inline" && /^Figure \d+\./.test(token.content)) {
      state.tokens[i - 1].attrJoin("class", "caption");
    }
  });
});

// External links open in a new tab; the post body is trusted, authored content.
const defaultLinkOpen =
  md.renderer.rules.link_open ||
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options));

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const href = tokens[idx].attrGet("href");
  if (href && /^https?:\/\//.test(href)) {
    tokens[idx].attrSet("target", "_blank");
    tokens[idx].attrSet("rel", "noreferrer");
  }
  return defaultLinkOpen(tokens, idx, options, env, self);
};

// Dates are authored as plain YYYY-MM-DD. Parsing the parts by hand keeps the
// value in local time; `new Date("2026-08-24")` would parse as UTC and can
// render as the previous day for anyone west of Greenwich.
const formatDate = (value) => {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value ?? "");
  if (!parts) return value ?? "";
  const date = new Date(Number(parts[1]), Number(parts[2]) - 1, Number(parts[3]));
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const readPosts = () => {
  if (!fs.existsSync(POSTS_DIR)) return [];

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
      const { data, body } = parseFrontMatter(raw);
      return {
        ...data,
        slug: data.slug || file.replace(/\.md$/, ""),
        date: data.date ?? "",
        displayDate: formatDate(data.date),
        html: md.render(body),
      };
    })
    // Newest first. The authored `date` string sorts correctly as ISO text.
    .sort((a, b) => b.date.localeCompare(a.date));
};
