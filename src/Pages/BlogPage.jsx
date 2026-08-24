import PageNav from "../Components/PageNav";
import Reveal from "../Components/Reveal";

const BlogPage = () => {
  return (
    <section className="py-14">
      <Reveal className="flex items-start justify-between gap-6">
        <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
        <PageNav />
      </Reveal>
      <Reveal as="p" delay={90} className="mt-4 text-base leading-relaxed text-muted">
        Notes on machine learning research and systems.
      </Reveal>
      <Reveal delay={180} className="mt-10 border-t border-rule pt-10">
        <p className="font-mono text-sm text-muted">Coming soon.</p>
      </Reveal>
    </section>
  );
};

export default BlogPage;
