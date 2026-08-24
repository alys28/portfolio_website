import { createContext, useContext, useEffect, useState } from "react";

const SEEN_KEY = "intro-seen";

// While the curtain is closed, scroll reveals stay parked — otherwise they
// fire behind it and the page is already faded in when it opens.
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

// Beat 1: "Welcome" fades in and holds (~1.9s).
// Beat 2: the two halves part and slide off (~1.1s).
const HOLD_MS = 1900;
const SLIDE_MS = 1100;

// Returns whether the intro is still covering the page.
export const useIntro = () => {
  const [playing, setPlaying] = useState(
    () => !alreadySeen() && !prefersReducedMotion(),
  );

  useEffect(() => {
    if (!playing) return;
    markSeen();
    // Release the reveals as the panels start parting, so the page is
    // already settling in behind them rather than appearing after.
    const done = setTimeout(() => setPlaying(false), HOLD_MS + 250);
    return () => clearTimeout(done);
  }, [playing]);

  return playing;
};

// `playing` goes false partway through the slide so the page can start
// revealing behind the panels; the panels themselves must stay mounted
// until the slide actually finishes, so they track their own lifetime.
const EnvelopeIntro = ({ playing }) => {
  const [mounted, setMounted] = useState(playing);

  // Scheduled once on mount: `playing` flips false mid-slide, so watching
  // it here would cancel the timer before the panels finish leaving.
  useEffect(() => {
    if (!mounted) return;
    const t = setTimeout(() => setMounted(false), HOLD_MS + SLIDE_MS + 100);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Left half of the cover. */}
      <div className="intro-panel intro-panel-left absolute inset-y-0 left-0 w-1/2 bg-paper">
        {/* Both panels hold the identical stage, each clipped to its own
            side, so the whole composition tears apart at the seam. */}
        <IntroStage side="left" />
      </div>
      {/* Right half. */}
      <div className="intro-panel intro-panel-right absolute inset-y-0 right-0 w-1/2 bg-paper">
        <IntroStage side="right" />
      </div>
    </div>
  );
};

const WORD = "Welcome";

// The composition behind the seam: a rule that draws itself, the word
// rising letter by letter, and a small caption underneath.
const IntroStage = ({ side }) => (
  <div className={`intro-composition intro-composition-${side}`}>
    <span className="intro-rule intro-rule-top" />
    <span className="intro-word">
      {WORD.split("").map((letter, i) => (
        <span
          key={`${letter}-${i}`}
          className="intro-letter"
          style={{ animationDelay: `${180 + i * 85}ms` }}
        >
          {letter}
        </span>
      ))}
    </span>
    <span className="intro-rule intro-rule-bottom" />
  </div>
);

export default EnvelopeIntro;
