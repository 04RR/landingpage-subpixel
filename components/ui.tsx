"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ----------------------------- Reveal on scroll ---------------------------- */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/* ------------------------------ Count-up number ---------------------------- */
export function CountUp({
  to,
  duration = 1.1,
  decimals = 0,
  prefix = "",
  suffix = "",
  className = "",
}: {
  to: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setVal(to);
      return;
    }
    let raf = 0;
    let start = 0;
    const from = 0;
    const dur = duration * 1000;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / dur);
      // easeOutExpo
      const e = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setVal(from + (to - from) * e);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduce]);

  return (
    <span ref={ref} className={`tnum ${className}`}>
      {prefix}
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ------------------------------ Corner brackets ---------------------------- */
export function CornerBrackets({
  className = "",
  color = "rgba(46,60,87,0.9)",
  size = 10,
}: {
  className?: string;
  color?: string;
  size?: number;
}) {
  const s = `${size}px`;
  const common = "absolute h-[10px] w-[10px] pointer-events-none";
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <span
        className={`${common} left-0 top-0 border-l border-t`}
        style={{ width: s, height: s, borderColor: color }}
      />
      <span
        className={`${common} right-0 top-0 border-r border-t`}
        style={{ width: s, height: s, borderColor: color }}
      />
      <span
        className={`${common} bottom-0 left-0 border-b border-l`}
        style={{ width: s, height: s, borderColor: color }}
      />
      <span
        className={`${common} bottom-0 right-0 border-b border-r`}
        style={{ width: s, height: s, borderColor: color }}
      />
    </div>
  );
}

/* ------------------------- Telemetry caption (mono) ------------------------ */
export function Telemetry({
  children,
  className = "",
  dot = false,
}: {
  children: ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-2xs uppercase tracking-tele text-ink-faint ${className}`}
    >
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
        </span>
      )}
      {children}
    </span>
  );
}

/* ----------------------------- Lat/Lon readout ----------------------------- */
export function LatLon({ lat, lon }: { lat: number; lon: number }) {
  const fmt = (v: number, pos: string, neg: string) =>
    `${Math.abs(v).toFixed(4)}°${v >= 0 ? pos : neg}`;
  return (
    <span className="font-mono text-2xs tracking-tele text-ink-dim tnum">
      {fmt(lat, "N", "S")} · {fmt(lon, "E", "W")}
    </span>
  );
}

/* --------------------------- Colormap ramp legend -------------------------- */
export function RampLegend({
  ramp,
  left,
  right,
  className = "",
}: {
  ramp: "thermal" | "ndvi" | "defo" | "phase";
  left: string;
  right: string;
  className?: string;
}) {
  const bg = {
    thermal: "bg-thermal-ramp",
    ndvi: "bg-ndvi-ramp",
    defo: "bg-defo-ramp",
    phase: "bg-phase-wrap",
  }[ramp];
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <div className={`h-1.5 w-full rounded-full ${bg}`} />
      <div className="flex justify-between font-mono text-[9px] uppercase tracking-tele text-ink-faint">
        <span>{left}</span>
        <span>{right}</span>
      </div>
    </div>
  );
}

/* --------------------------------- Scanline -------------------------------- */
export function ScanLine() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-x-0 h-px animate-scanline bg-gradient-to-r from-transparent via-signal/30 to-transparent" />
    </div>
  );
}

/* --------------------------- Animated radial gauge ------------------------- */
export function RadialGauge({
  value,
  size = 116,
  stroke = 7,
  color,
  trackColor = "rgba(34,45,66,0.9)",
  label,
}: {
  value: number; // 0-100
  size?: number;
  stroke?: number;
  color: string;
  trackColor?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 70, damping: 18 });
  const [dash, setDash] = useState(c);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDash(c - (value / 100) * c * 0.75);
      return;
    }
    mv.set(value);
    const unsub = spring.on("change", (v) => {
      // arc spans 270deg (0.75 of circle)
      setDash(c - (v / 100) * c * 0.75);
    });
    return () => unsub();
  }, [inView, value, c, mv, spring, reduce]);

  return (
    <div ref={ref} className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-[135deg]">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
          strokeDasharray={`${c * 0.75} ${c}`}
          strokeLinecap="round"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={dash}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="font-mono text-2xl font-medium tracking-tight text-ink tnum">
          <CountUp to={value} duration={1.2} />
        </span>
        {label && (
          <span className="font-mono text-[9px] uppercase tracking-tele text-ink-faint">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
