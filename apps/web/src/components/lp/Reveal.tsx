"use client";

import { useEffect } from "react";

/**
 * Reveals every .reveal element once, as it enters the viewport: one
 * IntersectionObserver for the whole page, never a scroll listener.
 * Without JavaScript, a <noscript> style in the page shows everything.
 */
export function RevealObserver() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".lp .reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
