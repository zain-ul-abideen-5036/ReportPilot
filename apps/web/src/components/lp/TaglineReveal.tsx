"use client";

import { Fragment, useEffect, useRef } from "react";

/**
 * The tagline moment. Every word starts muted and lights up in reading
 * order as the section scrolls through the screen, one word at a time.
 * A single passive scroll listener, throttled to one update per animation
 * frame, maps scroll progress to a word count; it does no work while the
 * section is off screen. Under reduced motion the CSS shows the finished
 * text straight away and nothing is attached.
 */
export function TaglineReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".tagline-word"));
    let frame = 0;
    let lit = -1;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the heading's top reaches 85% of the screen, 1 when its bottom passes 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height)));
      const next = Math.round(progress * words.length);
      if (next === lit) return;
      lit = next;
      words.forEach((w, i) => w.classList.toggle("is-lit", i < next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Only listen while the section is anywhere near the screen.
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      } else {
        window.removeEventListener("scroll", onScroll);
      }
    }, { rootMargin: "20% 0px 20% 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <h2 ref={ref} className="heading-2 mx-auto max-w-[680px] text-center">
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span key={line} className="block" aria-hidden>
          {line.split(" ").map((word, i) => (
            <Fragment key={`${word}-${i}`}>
              {i > 0 && " "}
              <span className="tagline-word">{word}</span>
            </Fragment>
          ))}
        </span>
      ))}
    </h2>
  );
}
