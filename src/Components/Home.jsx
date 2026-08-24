import { profile } from "../data/content";
import PageNav from "./PageNav";
import Reveal from "./Reveal";

const Home = () => {
  return (
    <section className="py-14">
      <Reveal className="flex items-start justify-between gap-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {profile.name}
        </h1>
        <PageNav />
      </Reveal>
      <Reveal as="p" delay={90} className="mt-4 text-pretty text-base leading-relaxed text-ink">
        {profile.tagline}
      </Reveal>
      {profile.bio.map((para, i) => (
        <Reveal
          as="p"
          key={i}
          delay={150 + i * 70}
          className="mt-4 text-[15px] leading-relaxed text-muted"
        >
          {para}
        </Reveal>
      ))}
    </section>
  );
};

export default Home;
