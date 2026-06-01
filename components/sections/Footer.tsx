"use client";

import SARBackground from "../SARBackground";
import { LatLon, Reveal, Telemetry } from "../ui";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-grid-line bg-base-900"
    >
      {/* faint backdrop reprise */}
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <SARBackground className="h-full w-full" intensity={0.7} />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 0%, rgba(5,6,10,0.55) 0%, rgba(5,6,10,0.92) 60%, #05060A 100%)",
        }}
      />
      <div className="coord-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative mx-auto max-w-content px-5 py-24 sm:px-8 sm:py-28">
        {/* CTA */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <Telemetry dot>CHANNEL OPEN · ACCEPTING DESIGN PARTNERS</Telemetry>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-balance text-3xl font-medium leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-[2.7rem]">
              Point measurement at your next decision.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-ink-dim">
              Underwriters, real-estate platforms and asset operators — request
              access for a calibrated pilot over your portfolio.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="mailto:rohit@getsubpixel.com,shreyas@getsubpixel.com?subject=Request%20access%20%E2%80%94%20SubPixelAI"
                className="group inline-flex items-center gap-2.5 border border-signal/50 bg-signal/10 px-7 py-3.5 font-mono text-xs uppercase tracking-tele text-signal transition-colors hover:bg-signal/20"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_8px_2px_rgba(61,214,232,0.6)]" />
                Request access
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="mailto:rohit@getsubpixel.com,shreyas@getsubpixel.com"
                className="font-mono text-xs uppercase tracking-tele text-ink-faint underline-offset-4 transition-colors hover:text-ink-dim hover:underline"
              >
                rohit@getsubpixel.com
              </a>
            </div>
          </Reveal>
        </div>

        {/* wordmark + meta row */}
        <div className="mt-20 flex flex-col gap-8 border-t border-grid-line pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 28 28" className="h-7 w-7" aria-hidden>
              <rect x="1" y="1" width="26" height="26" rx="3" className="fill-none stroke-grid-bright" strokeWidth="1" />
              <circle cx="14" cy="14" r="8" className="fill-none stroke-signal/70" strokeWidth="1" />
              <line x1="14" y1="14" x2="22" y2="6" className="stroke-signal" strokeWidth="1.2" />
              <circle cx="14" cy="14" r="1.4" className="fill-signal" />
            </svg>
            <div>
              <div className="font-mono text-sm font-medium tracking-wide text-ink">
                Sub<span className="text-signal">Pixel</span>AI
              </div>
              <div className="font-mono text-2xs tracking-tele text-ink-ghost">
                MEASURED RISK FROM ORBIT
              </div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { href: "#property-risk", label: "Property Risk" },
              { href: "#deformation", label: "Deformation" },
              { href: "#wedge", label: "Wedge" },
              { href: "mailto:rohit@getsubpixel.com,shreyas@getsubpixel.com", label: "Contact" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="font-mono text-2xs uppercase tracking-tele text-ink-faint transition-colors hover:text-ink-dim"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-grid-soft pt-6 font-mono text-2xs tracking-tele text-ink-ghost sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} SUBPIXELAI · ALL FIGURES ON THIS PAGE ARE FABRICATED DEMO DATA</span>
          <LatLon lat={1.3521} lon={103.8198} />
        </div>
      </div>
    </footer>
  );
}
