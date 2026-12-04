"use client";

import { useLayoutEffect, useRef, useState } from "react";

/**
 * Draws a composition at one design size and scales it to the width it is
 * given, so the product shot keeps its layout on a 390 px phone and a wide
 * screen alike. Only transform is animated or changed; the wrapper's
 * height follows so nothing below it jumps.
 */
export function FitToWidth({ width, height, children, className }: { width: number; height: number; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScale(Math.min(1, el.clientWidth / width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  // Before hydration the CSS fallback in landing.css (--fit) sizes it by breakpoint.
  const style = scale === null ? undefined : ({ "--fit": scale } as React.CSSProperties);
  return (
    <div ref={ref} className={`fit-frame ${className ?? ""}`} style={{ ...style, height: `calc(${height}px * var(--fit))` }}>
      <div className="fit-inner" style={{ width, height }}>
        {children}
      </div>
    </div>
  );
}
