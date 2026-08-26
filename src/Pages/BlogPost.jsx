import { Link, Navigate, useParams } from "react-router-dom";
import PageNav from "../Components/PageNav";
import { getPost } from "../lib/posts";

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);

  // An unknown slug falls back to the index rather than rendering an empty page.
  if (!post) return <Navigate to="/blog" replace />;

  return (
    <article className="py-14">
      <div className="flex items-start justify-between gap-6">
        <h1 className="max-w-[32rem] text-3xl font-semibold leading-tight tracking-tight">
          {post.title}
        </h1>
        <PageNav />
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-4">
        <span className="font-mono text-xs text-muted">{post.displayDate}</span>
        {post.repo && (
          <a
            href={post.repo}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-muted underline underline-offset-4 decoration-rule hover:text-ink hover:decoration-ink"
          >
            Repository
          </a>
        )}
      </div>

      {/* Rendered from authored markdown at build time; no untrusted input. */}
      <div
        className="prose-post mt-10 border-t border-rule pt-10"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      <div className="mt-16 border-t border-rule pt-6">
        <Link
          to="/blog"
          className="font-mono text-sm text-muted transition-colors hover:text-ink"
        >
          ← Blog
        </Link>
      </div>
    </article>
  );
};

export default BlogPost;
