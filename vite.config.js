import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { readPosts, POSTS_DIR } from "./src/lib/renderPosts.js";

// Renders the markdown posts to HTML in Node at build time and hands the app
// the finished data through `virtual:posts`. Doing it here rather than in a
// module the app imports is what keeps markdown-it and KaTeX (and the whole
// TeX parser) out of the browser bundle — the client only ever sees strings.
const postsPlugin = () => {
  const virtualId = "virtual:posts";
  const resolvedId = "\0" + virtualId;

  return {
    name: "posts",
    resolveId: (id) => (id === virtualId ? resolvedId : null),
    load(id) {
      if (id !== resolvedId) return null;
      return `export const posts = ${JSON.stringify(readPosts())};`;
    },
    configureServer(server) {
      // Editing or adding a post in dev invalidates the virtual module so the
      // page reflects the change without a manual restart.
      server.watcher.add(POSTS_DIR);
      const reload = (file) => {
        if (!file.startsWith(POSTS_DIR) || !/\.(md|svg|html)$/.test(file)) return;
        const mod = server.moduleGraph.getModuleById(resolvedId);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      };
      server.watcher.on("change", reload);
      server.watcher.on("add", reload);
      server.watcher.on("unlink", reload);
    },
  };
};

export default defineConfig({
  plugins: [react(), tailwindcss(), postsPlugin()],
  build: { outDir: "build" },
});
