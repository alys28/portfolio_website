// The posts arrive pre-rendered from the build-time plugin in vite.config.js;
// this module is just the app-facing accessor.
export { posts } from "virtual:posts";
import { posts } from "virtual:posts";

export const getPost = (slug) => posts.find((post) => post.slug === slug);
