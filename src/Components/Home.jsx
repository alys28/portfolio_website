import { profile } from "../data/content";

const Home = () => {
  return (
    <section className="py-14">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        {profile.name}
      </h1>
      <p className="mt-4 max-w-[32rem] text-base leading-relaxed text-ink">
        {profile.tagline}
      </p>
    </section>
  );
};

export default Home;
