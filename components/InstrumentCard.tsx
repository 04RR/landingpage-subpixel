"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { CornerBrackets } from "./ui";
import type { Instrument } from "@/lib/demoData";

const ACCENT: Record<
  Instrument["accent"],
  { bar: string; text: string; glow: string }
> = {
  signal: { bar: "bg-signal", text: "text-signal", glow: "rgba(61,214,232,0.4)" },
  thermal: { bar: "bg-thermal-400", text: "text-thermal-400", glow: "rgba(247,127,78,0.4)" },
  ndvi: { bar: "bg-ndvi-400", text: "text-ndvi-400", glow: "rgba(95,168,110,0.4)" },
  defo: { bar: "bg-defo-subside2", text: "text-defo-subside2", glow: "rgba(90,169,240,0.4)" },
  phase: { bar: "bg-phase-c", text: "text-phase-c", glow: "rgba(76,201,240,0.4)" },
};

export default function InstrumentCard({ inst }: { inst: Instrument }) {
  const [hover, setHover] = useState(false);
  const reduce = useReducedMotion();
  const a = ACCENT[inst.accent];

  return (
    <div
      className="group relative flex flex-col overflow-hidden border border-grid-line bg-base-panel/60 p-5 transition-colors duration-300 hover:border-grid-bright"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      tabIndex={0}
    >
      <CornerBrackets className="opacity-40 transition-opacity group-hover:opacity-100" />
      {/* accent edge */}
      <span className={`absolute left-0 top-0 h-full w-[2px] ${a.bar} opacity-60`} />

      <div className="mb-3 flex items-center justify-between">
        <span className={`font-mono text-[10px] uppercase tracking-tele ${a.text}`}>
          {inst.tier}
        </span>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: a.glow }} />
      </div>

      <h4 className="text-[15px] font-medium leading-snug text-ink">{inst.name}</h4>
      <p className="mt-1 font-mono text-xs text-ink-faint">{inst.sensor}</p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {inst.specs.map((s, i) => (
          <div key={i} className="border-t border-grid-soft pt-1.5">
            <div className="font-mono text-[9px] uppercase tracking-tele text-ink-ghost">
              {s.k}
            </div>
            <div className="font-mono text-[11px] text-ink-dim tnum">{s.v}</div>
          </div>
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{
          height: hover && !reduce ? "auto" : 0,
          opacity: hover ? 1 : 0,
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden"
      >
        <p className="mt-4 border-t border-grid-soft pt-3 text-[13px] leading-relaxed text-ink-dim">
          {inst.detail}
        </p>
      </motion.div>

      {/* On reduced-motion / no-hover (touch), always show a hint to expand via tap focus */}
      <noscript />
    </div>
  );
}
