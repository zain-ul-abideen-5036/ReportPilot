"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { Brand } from "./Brand";

const LINKS = [
  { href: "#benefits", id: "benefits", label: "What you get" },
  { href: "#how", id: "how", label: "How it works" },
  { href: "#proof", id: "proof", label: "Why trust it" },
  { href: "#faq", id: "faq", label: "FAQ" },
];

/**
 * A compact bar that floats off the top edge, sized to its content, over
 * a blur. The section in view is marked as current. On small screens the
 * menu opens as a full height panel and its links arrive one after
 * another, 60 ms apart.
 */
export function Nav() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter((s): s is HTMLElement => s !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setCurrent(hit.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
        <nav aria-label="Main" className="nav-bar flex w-full max-w-max items-center gap-2 rounded-2xl p-2 pl-4 md:gap-6">
          <Link href="/" aria-label="ReportPilot home" className="nav-link mr-auto rounded-lg md:mr-0"><Brand /></Link>
          <ul className="hidden items-center gap-6 md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link title-4" aria-current={current === l.id ? "true" : undefined}>{l.label}</a>
              </li>
            ))}
          </ul>
          <Link href="/demo" prefetch={false} className="btn btn-primary button-sm">
            Open the live demo
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="lp-menu"
            className="menu-toggle btn btn-secondary relative size-10 p-0"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="menu-line absolute h-0.5 w-4 rounded-full bg-current" style={{ transform: open ? "rotate(45deg)" : "translateY(-4px)" }} />
            <span aria-hidden className="menu-line absolute h-0.5 w-4 rounded-full bg-current" style={{ transform: open ? "rotate(-45deg)" : "translateY(4px)" }} />
          </button>
        </nav>
      </header>

      <div id="lp-menu" className={`menu-panel fixed inset-0 z-30 md:hidden ${open ? "is-open" : ""}`} inert={!open}>
        <ul className="flex h-full flex-col justify-center gap-2 px-6">
          {LINKS.map((l, i) => (
            <li key={l.href} className="menu-item" style={{ transitionDelay: open ? `${Math.min(i * 60, 340)}ms` : "0ms" }}>
              <a href={l.href} onClick={() => setOpen(false)} className="nav-link heading-4 block py-2" aria-current={current === l.id ? "true" : undefined}>
                {l.label}
              </a>
            </li>
          ))}
          <li className="menu-item mt-6" style={{ transitionDelay: open ? `${Math.min(LINKS.length * 60, 400)}ms` : "0ms" }}>
            <Link href="/demo" prefetch={false} className="btn btn-primary button-md">
              Open the live demo<ArrowRight size={16} className="btn-arrow" aria-hidden />
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
