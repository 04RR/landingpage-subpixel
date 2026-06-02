"use client";

import { motion, useReducedMotion } from "framer-motion";
import SARBackground from "../SARBackground";
import { LatLon, Telemetry } from "../ui";

const TELE_LINES = [
  "SENTINEL-1 · VV/VH · 12-DAY REVISIT",
  "INSAR · MM-SCALE · MULTI-YEAR STACK",
  "LST/NDVI · LANDSAT · ECOSTRESS",
];

function CornerReadout({
  pos,
  children,
}: {
  pos: "tl" | "tr" | "bl" | "br";
  children: React.ReactNode;
}) {
  const map = {
    tl: "left-5 top-20 sm:left-8 items-start text-left",
    tr: "right-5 top-20 sm:right-8 items-end text-right",
    bl: "left-5 bottom-8 sm:left-8 items-start text-left",
    br: "right-5 bottom-8 sm:right-8 items-end text-right",
  };
  return (
    <div className={`pointer-events-none absolute z-20 hidden flex-col gap-1 lg:flex ${map[pos]}`}>
      {children}
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden">
      {/* generative SAR backdrop */}
      <SARBackground className="absolute inset-0 h-full w-full" />

      {/* coordinate grid overlay */}
      <div className="coord-grid pointer-events-none absolute inset-0 opacity-[0.5]" />
      <div className="coord-grid-fine pointer-events-none absolute inset-0 opacity-30" />

      {/* vignette so text stays legible over fringes */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 38%, rgba(5,6,10,0.35) 0%, rgba(5,6,10,0.72) 55%, rgba(5,6,10,0.95) 100%)",
        }}
      />
      {/* film grain */}
      <div className="grain pointer-events-none absolute inset-0" />

      {/* corner telemetry readouts */}
      <CornerReadout pos="tl">
        <Telemetry dot>ACQUISITION · NOMINAL</Telemetry>
        <LatLon lat={12.9716} lon={77.5946} />
      </CornerReadout>
      <CornerReadout pos="tr">
        <Telemetry>ORBIT · DESCENDING</Telemetry>
        <span className="font-mono text-2xs tracking-tele text-ink-faint tnum">
          INC 98.18° · 693 KM
        </span>
      </CornerReadout>
      <CornerReadout pos="bl">
        <span className="font-mono text-2xs tracking-tele text-ink-faint">
          [ θ 39.4° · AZ 102° ]
        </span>
        <Telemetry>BASELINE ⊥ 64 m</Telemetry>
      </CornerReadout>
      <CornerReadout pos="br">
        <Telemetry>COHERENCE γ 0.84</Telemetry>
        <span className="font-mono text-2xs tracking-tele text-ink-faint tnum">
          STACK · 247 SCENES
        </span>
      </CornerReadout>

      {/* center content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-content flex-col justify-center px-5 pb-16 pt-24 sm:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 border border-grid-line bg-base-900/50 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_8px_2px_rgba(61,214,232,0.6)]" />
            <span className="font-mono text-2xs uppercase tracking-tele text-ink-dim">
              Earth-observation risk intelligence
            </span>
          </div>

          <h1 className="text-balance text-4xl font-medium leading-[1.04] tracking-tight text-ink sm:text-5xl md:text-6xl lg:text-[4.2rem]">
            Stop pricing risk on{" "}
            <span className="text-ink-faint line-through decoration-danger/60 decoration-1">
              assurances
            </span>
            .
            <br />
            <span className="bg-gradient-to-r from-signal-400 via-signal to-phase-c bg-clip-text text-transparent">
              Measure it from orbit.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-ink-dim sm:text-lg">
            SubpixelAI turns satellite and street-level imagery into{" "}
            <span className="text-ink">auditable risk signals</span> — chronic
            flood, urban heat, and mm-scale ground deformation, measured instead
            of attested.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#property-risk"
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden border border-signal/50 bg-signal/10 px-6 py-3.5 font-mono text-xs uppercase tracking-tele text-signal transition-colors hover:bg-signal/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              Property Risk Score
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="#deformation"
              className="group inline-flex items-center justify-center gap-2.5 border border-grid-bright bg-base-900/40 px-6 py-3.5 font-mono text-xs uppercase tracking-tele text-ink-dim backdrop-blur-sm transition-colors hover:border-defo-subside2/60 hover:text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-defo-subside2" />
              Asset Monitoring
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          </div>

          {/* scrolling telemetry ticker */}
          <div className="mt-10 max-w-xl overflow-hidden border-y border-grid-soft py-2">
            <div className="flex gap-8 whitespace-nowrap [animation:ticker_36s_linear_infinite] motion-reduce:[animation:none]">
              {[...TELE_LINES, ...TELE_LINES, ...TELE_LINES].map((l, i) => (
                <span
                  key={i}
                  className="font-mono text-2xs uppercase tracking-tele text-ink-ghost"
                >
                  {l}
                  <span className="ml-8 text-grid-bright">·</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex justify-center">
        <span className="font-mono text-2xs tracking-tele text-ink-ghost motion-safe:animate-flicker">
          ▼ SCROLL · DECODE SIGNALS
        </span>
      </div>
    </section>
  );
}
