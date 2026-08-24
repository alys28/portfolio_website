import { projects } from "../data/content";
import Section from "./Section";

const Projects = () => {
  return (
    <Section title="Projects">
      <ol className="space-y-8">
        {projects.map((project) => (
          <li key={project.name}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-base font-medium">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4 decoration-rule hover:decoration-ink"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h3>
              {project.meta && (
                <span className="font-mono text-xs text-muted">
                  {project.meta}
                </span>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {project.desc}
            </p>
            <p className="mt-2 font-mono text-xs text-muted">
              {project.stack.join(" · ")}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default Projects;
