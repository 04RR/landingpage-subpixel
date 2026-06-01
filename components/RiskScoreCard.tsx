"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { SAMPLE_PROPERTY, SUB_SCORES, type SubScore } from "@/lib/demoData";
import { thermalColor, ndviColor, defoColor } from "@/lib/colormaps";
import { CornerBrackets, CountUp, LatLon, RadialGauge, ScanLine, Telemetry } from "./ui";

function colorFor(s: SubScore) {
  const t = s.value / 100;
  switch (s.ramp) {
    case "thermal":
      return thermalColor(t);
    case "ndvi":
      return ndviColor(1 - t * 0.8); // greener = lower deficit
    case "defo":
      return defoColor((t - 0.5) * 50, 30);
    default:
      return "#3DD6E8";
  }
}

function bandColor(v: number) {
  if (v >= 66) return "#FF4D5E";
  if (v >= 40) return "#FFB020";
  return "#3DD6A0";
}

function ScoreBar({ s, delay }: { s: SubScore; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const color = colorFor(s);

  return (
    <div ref={ref} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-2.5">
      <div className="min-w-0">
        <div className="truncate text-[13px] font-medium text-ink">{s.label}</div>
        <div className="truncate font-mono text-[10px] uppercase tracking-tele text-ink-ghost">
          {s.caption}
        </div>
      </div>
      <div className="font-mono text-sm text-ink tnum" style={{ color }}>
        <CountUp to={s.value} duration={1} />
      </div>
      <div className="col-span-2 mt-1 h-1.5 overflow-hidden rounded-full bg-grid-soft">
        <motion.div
          className="h-full rounded-full"
          style={{ background: color, boxShadow: `0 0 8px ${color}99` }}
          initial={{ width: reduce ? `${s.value}%` : 0 }}
          animate={inView ? { width: `${s.value}%` } : undefined}
          transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function RiskScoreCard() {
  const p = SAMPLE_PROPERTY;
  const band = bandColor(p.composite);

  return (
    <div className="relative">
      {/* glow */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(61,214,232,0.12), transparent)" }}
      />
      <div className="relative overflow-hidden border border-grid-bright bg-base-panel/85 shadow-panel backdrop-blur-sm">
        <CornerBrackets color="rgba(61,214,232,0.5)" />
        <ScanLine />

        {/* header */}
        <div className="flex items-center justify-between border-b border-grid-line px-5 py-3">
          <Telemetry dot>RISK SCORE · v0 DEMO</Telemetry>
          <span className="font-mono text-[10px] tracking-tele text-ink-faint tnum">
            {p.id}
          </span>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:p-6">
          {/* composite gauge */}
          <div className="flex flex-col items-center gap-3 sm:items-start">
            <div className="self-center">
              <RadialGauge value={p.composite} color={band} label="RISK INDEX" />
            </div>
            <div className="flex flex-col items-center gap-1 sm:items-start">
              <span
                className="border px-2 py-0.5 font-mono text-[10px] uppercase tracking-tele"
                style={{ color: band, borderColor: `${band}55`, background: `${band}11` }}
              >
                {p.band}
              </span>
              <div className="text-[13px] font-medium text-ink">{p.label}</div>
              <LatLon lat={p.lat} lon={p.lon} />
            </div>
          </div>

          {/* sub-scores */}
          <div className="divide-y divide-grid-soft border-t border-grid-soft sm:border-l sm:border-t-0 sm:pl-6">
            {SUB_SCORES.map((s, i) => (
              <ScoreBar key={s.key} s={s} delay={0.06 * i} />
            ))}
          </div>
        </div>

        {/* footer telemetry */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-grid-line px-5 py-2.5">
          <Telemetry>{p.revisit}</Telemetry>
          <span className="font-mono text-[10px] tracking-tele text-ink-ghost">
            FABRICATED · ILLUSTRATIVE ONLY
          </span>
        </div>
      </div>
    </div>
  );
}
