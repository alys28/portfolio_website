import Reveal from "./Reveal";

const Section = ({ title, children }) => {
  return (
    <section className="border-t border-rule py-12">
      <Reveal as="h2" className="mb-8 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        {title}
      </Reveal>
      {children}
    </section>
  );
};

export default Section;
