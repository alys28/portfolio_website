import PageNav from "../Components/PageNav";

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
        <p className="font-mono text-sm text-muted">Coming soon.</p>
      </div>
    </section>
  );
};

export default BlogPage;
