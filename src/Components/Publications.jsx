import { publications } from "../data/content";
import Section from "./Section";
import Reveal from "./Reveal";

const Publications = () => {
  return (
    <Section title="Publications">
      <ol className="space-y-6">
        {publications.map((pub, i) => (
          <Reveal as="li" key={pub.title} delay={i * 70}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="max-w-[34rem] text-base font-medium leading-snug">
                {pub.url ? (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 decoration-rule hover:decoration-ink"
                  >
                    {pub.title}
                  </a>
                ) : (
                  pub.title
                )}
              </h3>
              <span className="font-mono text-xs text-muted">{pub.date}</span>
            </div>
            <p className="mt-1 text-sm text-muted">{pub.authors}</p>
            <p className="mt-1 font-mono text-xs text-muted">{pub.venue}</p>
            {pub.summary && (
              <p className="mt-2 text-sm leading-relaxed text-ink">
                {pub.summary}
              </p>
            )}
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};

export default Publications;
