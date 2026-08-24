import { profile } from "../data/content";
import PageNav from "./PageNav";
import ContactLinks from "./ContactLinks";
import Reveal from "./Reveal";
import profilePic from "../img/aly_pic.jpg";

const Home = () => {
  return (
    <section className="py-14">
      <Reveal className="flex items-start justify-between gap-6">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {profile.name}
        </h1>
        <PageNav />
      </Reveal>
      <div className="mt-5 flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:gap-8">
        <div className="flex-1">
          <Reveal
            as="p"
            delay={90}
            className="text-pretty text-base leading-relaxed text-ink"
          >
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
        </div>
        <Reveal delay={120} className="shrink-0 self-start">
          <img
            src={profilePic}
            alt="Aly Shariff"
            width="640"
            height="640"
            className="h-36 w-36 rounded-full object-cover sm:h-44 sm:w-44"
          />
        </Reveal>
      </div>
      <Reveal delay={150 + profile.bio.length * 70} className="mt-6">
        <ContactLinks />
      </Reveal>
    </section>
  );
};

export default Home;
