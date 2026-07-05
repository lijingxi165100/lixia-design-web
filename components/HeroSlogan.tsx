"use client";

import { useEffect, useMemo, useState } from "react";

const firstLine = [
  "Design",
  "across",
  "technology,",
];
const secondLine = [
  "sustainability,",
  "and",
  "culture.",
];

const words = [...firstLine, ...secondLine];

function easeOut(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function clamp(value: number) {
  return Math.min(Math.max(value, 0), 1);
}

export function HeroSlogan() {
  const [progress, setProgress] = useState(1);
  const [isEnhanced, setIsEnhanced] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    let frame = 0;

    const updateProgress = () => {
      const revealDistance = window.innerHeight * 0.45;
      setProgress(clamp(window.scrollY / revealDistance));
      setIsEnhanced(true);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const wordStyles = useMemo(
    () =>
      words.map((_, index) => {
        if (!isEnhanced) {
          return undefined;
        }

        const staggeredProgress = clamp(progress * (words.length + 2) - index);
        const easedProgress = easeOut(staggeredProgress);

        return {
          opacity: 0.2 + easedProgress * 0.8,
          transform: `translateY(${(1 - easedProgress) * 0.2}em)`,
        };
      }),
    [isEnhanced, progress],
  );

  const renderLine = (line: string[], offset: number) =>
    line.map((word, index) => {
      const currentIndex = offset + index;

      return (
        <span
          key={`${word}-${currentIndex}`}
          className="inline-block transition-[opacity,transform] duration-500 ease-out will-change-transform"
          style={wordStyles[currentIndex]}
        >
          {word}
          {index < line.length - 1 ? "\u00a0" : null}
        </span>
      );
    });

  return (
    <h1 className="ml-auto max-w-4xl text-right text-5xl font-medium leading-[1.05] text-neutral-950">
      {renderLine(firstLine, 0)}
      <br />
      {renderLine(secondLine, firstLine.length)}
    </h1>
  );
}
