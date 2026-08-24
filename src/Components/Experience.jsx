import { experience } from "../data/content";
import Section from "./Section";

const Experience = () => {
  return (
    <Section title="Experience">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={`${job.org}-${job.period}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-medium">
                {job.role}
                <span className="text-muted"> · </span>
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
            <p className="mt-1 text-xs text-muted">
              {job.sub ? `${job.sub} · ` : ""}
              {job.location}
              {job.note ? ` · ${job.note}` : ""}
            </p>
            {job.summary && (
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {job.summary}
              </p>
            )}
            <ul className="mt-3 space-y-2">
              {job.points.map((point) => (
                <li
                  key={point}
                  className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-rule"
                >
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Experience;
