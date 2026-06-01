"use client";

import {
  Area,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DEFO_SERIES, DEFO_META } from "@/lib/demoData";
import { defoColor } from "@/lib/colormaps";
import { CornerBrackets, CountUp, LatLon, ScanLine, Telemetry } from "./ui";

function CustomDot(props: any) {
  const { cx, cy, payload } = props;
  if (cx == null || cy == null) return null;
  const color = defoColor(payload.disp, 24);
  return (
    <g>
      <circle cx={cx} cy={cy} r={3.2} fill={color} stroke="#05060A" strokeWidth={1} />
    </g>
  );
}

function TooltipBox({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  return (
    <div className="border border-grid-bright bg-base-900/95 px-3 py-2 font-mono text-[11px] shadow-glow backdrop-blur">
      <div className="tracking-tele text-ink-faint">{p.t}</div>
      <div className="mt-0.5 text-ink tnum" style={{ color: defoColor(p.disp, 24) }}>
        {p.disp > 0 ? "+" : ""}
        {p.disp.toFixed(2)} mm
      </div>
      <div className="text-ink-ghost tnum">
        CI ±{((p.hi - p.lo) / 2).toFixed(2)} mm
      </div>
    </div>
  );
}

export default function DeformationChart() {
  const m = DEFO_META;
  const last = DEFO_SERIES[DEFO_SERIES.length - 1];

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(45,111,214,0.14), transparent)" }}
      />
      <div className="relative overflow-hidden border border-grid-bright bg-base-panel/85 shadow-panel backdrop-blur-sm">
        <CornerBrackets color="rgba(90,169,240,0.5)" />
        <ScanLine />

        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-grid-line px-5 py-3">
          <Telemetry dot>INSAR TIME-SERIES · v0 DEMO</Telemetry>
          <span className="font-mono text-[10px] tracking-tele text-ink-faint tnum">
            {m.assetId}
          </span>
        </div>

        {/* readouts */}
        <div className="grid grid-cols-3 divide-x divide-grid-line border-b border-grid-line">
          <div className="px-5 py-3">
            <div className="font-mono text-[9px] uppercase tracking-tele text-ink-ghost">
              Velocity
            </div>
            <div className="font-mono text-lg text-defo-subside2 tnum">
              <CountUp to={m.velocity} decimals={1} duration={1.2} /> <span className="text-[11px] text-ink-faint">mm/yr</span>
            </div>
          </div>
          <div className="px-5 py-3">
            <div className="font-mono text-[9px] uppercase tracking-tele text-ink-ghost">
              Cumulative
            </div>
            <div className="font-mono text-lg text-ink tnum">
              <CountUp to={last.disp} decimals={1} duration={1.2} /> <span className="text-[11px] text-ink-faint">mm</span>
            </div>
          </div>
          <div className="px-5 py-3">
            <div className="font-mono text-[9px] uppercase tracking-tele text-ink-ghost">
              Warn threshold
            </div>
            <div className="font-mono text-lg text-warn tnum">
              {m.threshold} <span className="text-[11px] text-ink-faint">mm</span>
            </div>
          </div>
        </div>

        {/* chart */}
        <div className="h-[260px] w-full px-2 pb-2 pt-4 sm:h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={DEFO_SERIES} margin={{ top: 6, right: 18, bottom: 4, left: -8 }}>
              <defs>
                <linearGradient id="ciFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5AA9F0" stopOpacity={0.16} />
                  <stop offset="100%" stopColor="#5AA9F0" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="t"
                tick={{ fill: "#5A6880", fontSize: 9, fontFamily: "var(--font-mono)" }}
                tickFormatter={(v: string) => v.slice(2)}
                interval={3}
                axisLine={{ stroke: "#222D42" }}
                tickLine={{ stroke: "#222D42" }}
              />
              <YAxis
                tick={{ fill: "#5A6880", fontSize: 9, fontFamily: "var(--font-mono)" }}
                axisLine={{ stroke: "#222D42" }}
                tickLine={{ stroke: "#222D42" }}
                width={42}
                label={{
                  value: "mm",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#5A6880",
                  fontSize: 9,
                  fontFamily: "var(--font-mono)",
                }}
              />
              <Tooltip content={<TooltipBox />} cursor={{ stroke: "#2E3C57", strokeDasharray: "3 3" }} />

              {/* confidence band */}
              <Area type="monotone" dataKey="hi" stroke="none" fill="url(#ciFill)" isAnimationActive={false} />
              <Area type="monotone" dataKey="lo" stroke="none" fill="#05060A" isAnimationActive={false} />

              {/* early-warning threshold */}
              <ReferenceLine
                y={m.threshold}
                stroke="#FFB020"
                strokeDasharray="5 4"
                strokeWidth={1}
                label={{
                  value: "EARLY-WARNING",
                  position: "insideTopRight",
                  fill: "#FFB020",
                  fontSize: 8,
                  fontFamily: "var(--font-mono)",
                }}
              />
              <ReferenceLine y={0} stroke="#222D42" strokeWidth={1} />

              <Line
                type="monotone"
                dataKey="disp"
                stroke="#7FA8D8"
                strokeWidth={1.2}
                dot={<CustomDot />}
                activeDot={{ r: 5, fill: "#5FE3F2", stroke: "#05060A" }}
                isAnimationActive={true}
                animationDuration={1100}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-grid-line px-5 py-2.5">
          <div className="flex items-center gap-3">
            <Telemetry>{m.stack}</Telemetry>
            <LatLon lat={m.lat} lon={m.lon} />
          </div>
          <span className="font-mono text-[10px] tracking-tele text-ink-ghost">
            FABRICATED · ILLUSTRATIVE ONLY
          </span>
        </div>
      </div>
    </div>
  );
}
