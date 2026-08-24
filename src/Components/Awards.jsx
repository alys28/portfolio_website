import { awards } from "../data/content";
import Section from "./Section";
import Reveal from "./Reveal";

const Awards = () => {
  return (
    <Section title="Awards">
      <ol className="space-y-8">
        {awards.map((award, i) => (
          <Reveal as="li" key={award.name} delay={i * 70}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-medium">
                {award.url ? (
                  <a
                    href={award.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 decoration-rule hover:decoration-ink"
                  >
                    {award.name}
                  </a>
                ) : (
                  award.name
                )}
              </h3>
              {award.meta && (
                <span className="font-mono text-xs text-muted">
                  {award.meta}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {award.desc}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};

export default Awards;
