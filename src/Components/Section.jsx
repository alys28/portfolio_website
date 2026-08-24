const Section = ({ title, children }) => {
  return (
    <section className="border-t border-rule py-12">
      <h2 className="mb-8 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Section;
