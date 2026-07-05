"use client";

import { useEffect, useRef } from "react";

export function ProjectPageScrollReveal() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const marker = markerRef.current;
    const parent = marker?.parentElement;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!marker || !parent || prefersReducedMotion) {
      return;
    }

    const blocks = Array.from(parent.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child !== marker,
    );

    blocks.forEach((block) => {
      block.style.opacity = "0";
      block.style.transform = "translateY(20px)";
      block.style.transition = "opacity 700ms ease-out, transform 700ms ease-out";
      block.style.willChange = "opacity, transform";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const block = entry.target as HTMLElement;
          block.style.opacity = "1";
          block.style.transform = "translateY(0)";
          observer.unobserve(block);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.12,
      },
    );

    blocks.forEach((block) => observer.observe(block));

    return () => {
      observer.disconnect();
      blocks.forEach((block) => {
        block.style.opacity = "";
        block.style.transform = "";
        block.style.transition = "";
        block.style.willChange = "";
      });
    };
  }, []);

  return <span ref={markerRef} hidden aria-hidden="true" />;
}
