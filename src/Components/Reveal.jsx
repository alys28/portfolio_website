import { useEffect, useRef, useState } from "react";
import { useIntroPlaying } from "./EnvelopeIntro";

// Fades content in as it scrolls into view. Fires once, then stops observing.
const Reveal = ({ children, as: Tag = "div", delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const introPlaying = useIntroPlaying();

  useEffect(() => {
    const node = ref.current;
    if (!node || introPlaying) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      setShown(true);
      return;
    }

    // Anything already in view on load reveals immediately.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [introPlaying]);

  return (
    <Tag
      ref={ref}
      style={shown && delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={[
        "motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-out",
        shown
          ? "opacity-100 translate-y-0"
          : "motion-safe:opacity-0 motion-safe:translate-y-3",
        className,
      ].join(" ")}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
