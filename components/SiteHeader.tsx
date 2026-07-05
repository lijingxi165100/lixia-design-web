"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const lastScrollY = useRef(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateReducedMotion = () => setReduceMotion(motionQuery.matches);

    updateReducedMotion();
    motionQuery.addEventListener("change", updateReducedMotion);

    return () => {
      motionQuery.removeEventListener("change", updateReducedMotion);
    };
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateHeader = () => {
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY.current;

      if (currentScrollY < 16) {
        setIsHidden(false);
      } else if (Math.abs(currentScrollY - lastScrollY.current) > 6) {
        setIsHidden(scrollingDown);
      }

      lastScrollY.current = currentScrollY;
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateHeader);
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isContactOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsContactOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isContactOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full  bg-white/35 backdrop-blur-[18px]"
        style={{
          transform: isHidden ? "translateY(-100%)" : "translateY(0)",
          transition: reduceMotion
            ? "none"
            : "transform 280ms ease-out, background-color 280ms ease-out, border-color 280ms ease-out",
        }}
      >
        <nav
          className="flex w-full items-center justify-between px-[2em] py-5"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="flex items-center font-medium text-neutral-950 transition-opacity duration-200 ease-out hover:opacity-55"
          >
            <Image
              src="/logo.svg"
              alt="Lixia Design"
              width={517}
              height={60}
              className="h-[1em] w-auto"
              priority
            />
          </Link>
          <div className="flex gap-[2em] text-base text-neutral-700">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors duration-200 ease-out hover:text-neutral-400"
              >
                {item.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => setIsContactOpen(true)}
              className="transition-colors duration-200 ease-out hover:text-neutral-400"
            >
              Contact
            </button>
          </div>
        </nav>
      </header>

      {isContactOpen ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/35 px-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setIsContactOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl bg-neutral-950 px-8 py-8 text-neutral-50"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close contact modal"
              onClick={() => setIsContactOpen(false)}
              className="absolute right-5 top-5 text-neutral-400 transition-colors duration-200 ease-out hover:text-neutral-50"
            >
              ×
            </button>
            <div className="space-y-8">
              <div>
                <h2
                  id="contact-modal-title"
                  className="text-lg font-medium text-neutral-50"
                >
                  Contact
                </h2>
                <p className="mt-2 text-sm leading-6 text-neutral-400">
                  For collaborations, project inquiries, or conversations about
                  design.
                </p>
              </div>
              <div className="space-y-4 text-sm">
                <a
                  href="mailto:lijingxi165100@gmail.com"
                  className="block text-neutral-200 transition-colors duration-200 ease-out hover:text-white"
                >
                  lijingxi165100@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/xia-li-51450513a/"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-neutral-200 transition-colors duration-200 ease-out hover:text-white"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/lixia_design/"
                  target="_blank"
                  rel="noreferrer"
                  className="block text-neutral-200 transition-colors duration-200 ease-out hover:text-white"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
