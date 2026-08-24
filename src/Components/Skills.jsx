import { skills } from "../data/content";
import Section from "./Section";

const Skills = () => {
  return (
    <Section title="Skills">
      <dl className="space-y-4">
        {skills.map((group) => (
          <div key={group.label} className="sm:flex sm:gap-6">
            <dt className="font-mono text-xs uppercase tracking-wide text-muted sm:w-32 sm:shrink-0 sm:pt-[3px]">
              {group.label}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-muted sm:mt-0">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};

export default Skills;
