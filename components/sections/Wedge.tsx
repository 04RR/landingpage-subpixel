import SectionHeader from "../SectionHeader";
import { Reveal } from "../ui";

const LAYERS = [
  {
    n: "L0",
    t: "Locality baseline",
    sub: "flood · heat · green cover",
    d: "Built from free, proven satellite data — Sentinel-1, Landsat, ECOSTRESS. Broad coverage on day one, zero data-acquisition cost.",
    moat: "Coverage",
    accent: "text-thermal-400",
    bar: "bg-thermal-ramp",
  },
  {
    n: "L1",
    t: "Street-level signals",
    sub: "VLM over Maps / Street View",
    d: "A vision-language layer reads drains, garbage and road condition — ground truth that satellites can't resolve, at no field cost.",
    moat: "Resolution",
    accent: "text-ndvi-400",
    bar: "bg-ndvi-ramp",
  },
  {
    n: "L2",
    t: "Per-building deformation",
    sub: "differential InSAR · PSI",
    d: "mm-scale settlement and tilt per structure — the hard, defensible signal competitors can't cheaply replicate. The layer that compounds.",
    moat: "Defensibility",
    accent: "text-defo-subside2",
    bar: "bg-defo-ramp",
  },
];

export default function Wedge() {
  return (
    <section
      id="wedge"
      className="relative border-t border-grid-line bg-base-900 py-24 sm:py-28"
    >
      <div className="coord-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          index="04 / WEDGE"
          kicker="The layered moat"
          title={
            <>
              Start with free physics. End with a signal{" "}
              <span className="text-signal">nobody else has</span>.
            </>
          }
          intro="Each layer ships value on its own and deepens the one above it — coverage funds resolution, resolution funds the defensible deformation layer."
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {LAYERS.map((l, i) => (
            <Reveal key={l.n} delay={i * 0.08}>
              <div className="group relative flex h-full flex-col overflow-hidden border border-grid-line bg-base-panel/70 p-6 transition-colors hover:border-grid-bright">
                <div className={`h-1 w-full rounded-full ${l.bar} opacity-70`} />
                <div className="mt-5 flex items-center justify-between">
                  <span className={`font-mono text-2xs tracking-tele ${l.accent}`}>
                    {l.n} · {l.moat.toUpperCase()}
                  </span>
                  <span className="font-mono text-2xs tracking-tele text-ink-ghost">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-medium text-ink">{l.t}</h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-tele text-ink-faint">
                  {l.sub}
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-dim">{l.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-6 flex items-center justify-center gap-3 font-mono text-2xs uppercase tracking-tele text-ink-ghost">
            <span className="text-thermal-400">L0 coverage</span>
            <span className="text-grid-bright">→</span>
            <span className="text-ndvi-400">L1 resolution</span>
            <span className="text-grid-bright">→</span>
            <span className="text-defo-subside2">L2 defensibility</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
