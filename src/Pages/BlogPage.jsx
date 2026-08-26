import { Link } from "react-router-dom";
import PageNav from "../Components/PageNav";
import { posts } from "../lib/posts";

const BlogPage = () => {
  return (
    <section className="py-14">
      <div className="flex items-start justify-between gap-6">
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <PageNav />
      </div>
      <p className="mt-4 text-base leading-relaxed text-muted">
        Notes on machine learning research and systems.
      </p>
      <div className="mt-10 border-t border-rule pt-10">
        {posts.length === 0 ? (
          <p className="font-mono text-sm text-muted">Coming soon.</p>
        ) : (
          <ol className="space-y-8">
            {posts.map((post) => (
              <li key={post.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h2 className="max-w-[34rem] text-base font-medium leading-snug">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="underline underline-offset-4 decoration-rule hover:decoration-ink"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs text-muted">
                    {post.displayDate}
                  </span>
                </div>
                {post.summary && (
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {post.summary}
                  </p>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
};

export default BlogPage;
