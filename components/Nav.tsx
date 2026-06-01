"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#problem", label: "Problem" },
  { href: "#property-risk", label: "Property Risk" },
  { href: "#deformation", label: "Deformation" },
  { href: "#wedge", label: "Wedge" },
];

function Wordmark() {
  return (
    <a href="#top" className="group flex items-center gap-2.5">
      <span className="relative grid h-7 w-7 place-items-center">
        <svg viewBox="0 0 28 28" className="h-7 w-7" aria-hidden>
          <rect x="1" y="1" width="26" height="26" rx="3" className="fill-none stroke-grid-bright" strokeWidth="1" />
          <circle cx="14" cy="14" r="8" className="fill-none stroke-signal/70" strokeWidth="1" />
          <circle cx="14" cy="14" r="4" className="fill-none stroke-signal/40" strokeWidth="1" />
          <line x1="14" y1="14" x2="22" y2="6" className="stroke-signal" strokeWidth="1.2" />
          <circle cx="14" cy="14" r="1.4" className="fill-signal" />
        </svg>
      </span>
      <span className="font-mono text-sm font-medium tracking-wide text-ink">
        Sub<span className="text-signal">Pixel</span>AI
      </span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-grid-line bg-base-900/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-14 max-w-content items-center justify-between px-5 sm:px-8">
        <Wordmark />

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`font-mono text-xs uppercase tracking-tele transition-colors ${
                active === l.href.slice(1)
                  ? "text-signal"
                  : "text-ink-faint hover:text-ink-dim"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-2 border border-signal/40 bg-signal/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-tele text-signal transition-colors hover:bg-signal/10"
          >
            Request access
          </a>
        </div>

        <button
          className="flex h-9 w-9 items-center justify-center md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="space-y-1">
            <span className={`block h-px w-5 bg-ink-dim transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
            <span className={`block h-px w-5 bg-ink-dim transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-5 bg-ink-dim transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-grid-line bg-base-900/95 px-5 py-4 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-mono text-xs uppercase tracking-tele text-ink-dim"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex w-fit border border-signal/40 bg-signal/5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-tele text-signal"
            >
              Request access
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
