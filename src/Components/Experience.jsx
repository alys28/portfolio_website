import { experience } from "../data/content";
import Section from "./Section";

const Experience = () => {
  return (
    <Section title="Experience">
      <ol className="space-y-7">
        {experience.map((job) => (
          <li key={`${job.org}-${job.period}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-[17px] font-semibold tracking-tight">
                {job.url ? (
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 decoration-rule hover:decoration-ink"
                  >
                    {job.org}
                  </a>
                ) : (
                  <span>{job.org}</span>
                )}
              </h3>
              <span className="font-mono text-xs text-muted">{job.period}</span>
            </div>
            <p className="mt-1 text-[13px] text-muted">
              {job.role}
              {job.sub ? ` · ${job.sub}` : ""}
              {job.note ? ` · ${job.note}` : ""}
            </p>
            {job.summary && (
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {job.summary}
              </p>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
