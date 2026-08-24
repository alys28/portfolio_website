import { createContext, useContext, useEffect, useState } from "react";

const SEEN_KEY = "intro-seen";

// While the seal is up, scroll reveals must stay parked — otherwise they
// fire behind the cover and the page is already faded in when it lifts.
export const IntroContext = createContext(false);
export const useIntroPlaying = () => useContext(IntroContext);

// Reads sessionStorage defensively — it throws in some privacy modes.
const alreadySeen = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    /* ignore */
  }
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Returns whether the intro should run, so the page can hold its content
// back until the seal lifts.
export const useIntro = () => {
  const [playing, setPlaying] = useState(
    () => !alreadySeen() && !prefersReducedMotion(),
  );

  useEffect(() => {
    if (!playing) return;
    markSeen();
    // Release once the flap is mostly open, so the page fades in behind it
    // as it lifts rather than after a blank pause.
    const done = setTimeout(() => setPlaying(false), 550);
    return () => clearTimeout(done);
  }, [playing]);

  return playing;
};

// The seal itself: a paper-toned cover whose flap folds up and away.
const EnvelopeIntro = ({ playing }) => {
  if (!playing) return null;

  return (
    <div
      aria-hidden="true"
      className="intro-overlay pointer-events-none fixed inset-0 z-50 overflow-hidden bg-seal"
    >
      {/* The envelope's V-shaped flap, drawn as a triangle that hinges
          open from the top edge and lifts away. */}
      <svg
        className="intro-flap absolute inset-x-0 top-0 h-[54%] w-full"
        viewBox="0 0 100 54"
        preserveAspectRatio="none"
      >
        <polygon points="0,0 100,0 50,54" className="fill-flap" />
        <polyline
          points="0,0 50,54 100,0"
          className="stroke-flapline"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Seam where the two lower panels meet. */}
      <div className="intro-seam absolute inset-0" />
    </div>
  );
};

export default EnvelopeIntro;
