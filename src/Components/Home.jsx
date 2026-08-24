import { profile, education } from "../data/content";

const Home = () => {
  return (
    <section className="py-14">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {profile.name}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-muted">
        {profile.tagline}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        {education.degree} at the{" "}
        <span className="text-ink">{education.school}</span>, {education.period}.
      </p>
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        <a className="underline underline-offset-4 decoration-rule hover:decoration-ink" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <a
          className="underline underline-offset-4 decoration-rule hover:decoration-ink"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a
          className="underline underline-offset-4 decoration-rule hover:decoration-ink"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Home;
