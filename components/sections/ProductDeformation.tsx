import SectionHeader from "../SectionHeader";
import InstrumentCard from "../InstrumentCard";
import DeformationChart from "../DeformationChart";
import { Reveal, CountUp } from "../ui";
import { PRODUCT2_INSTRUMENTS } from "@/lib/demoData";

const EXTENSIBLE = [
  "Tailings dams",
  "Subsidence over infrastructure",
  "Mines & open pits",
  "Reclaimed land",
  "Large structures",
];

const VALUE = [
  {
    t: "Remote",
    d: "No site access, no field crew. Coverage from orbit reaches assets ground instrumentation never will.",
  },
  {
    t: "Auditable",
    d: "Every velocity figure traces back to scenes, corrections and diagnostics — re-runnable and defensible.",
  },
  {
    t: "Time-series",
    d: "Continuous displacement history, not a one-off survey. Trends and acceleration surface before failure.",
  },
];

export default function ProductDeformation() {
  return (
    <section
      id="deformation"
      className="relative border-t border-grid-line bg-base-850 py-24 sm:py-28"
    >
      <div className="coord-grid pointer-events-none absolute inset-0 opacity-[0.14]" />
      <div
        className="pointer-events-none absolute left-0 top-10 h-[420px] w-[480px] opacity-[0.12]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(45,111,214,0.5), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          index="03 / PRODUCT"
          kicker="Ground Deformation Monitoring · enterprise / insurance"
          title={
            <>
              Continuous{" "}
              <span className="text-defo-subside2">mm-scale InSAR</span>{" "}
              monitoring of high-consequence assets.
            </>
          }
          intro="Priced for insurance underwriting and operator early-warning. Lead vertical: tailings dams — where a remote, auditable deformation signal is the difference between a managed risk and a catastrophic one."
        />

        {/* extensible chips */}
        <Reveal delay={0.1}>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-tele text-ink-ghost">
              Extensible to →
            </span>
            {EXTENSIBLE.map((s) => (
              <span
                key={s}
                className="border border-grid-line bg-base-panel/60 px-3 py-1.5 font-mono text-[11px] tracking-wide text-ink-dim"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        {/* chart + value */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <DeformationChart />
          </Reveal>

          <div className="lg:pt-4">
            <Reveal>
              <h3 className="text-xl font-medium text-ink">
                A pricing input and an early-warning line in one signal.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-dim">
                Accelerating subsidence crosses the warning threshold weeks
                before it becomes visible on the ground. Underwriters get a
                quantified, time-stamped exposure; operators get lead time.
              </p>
            </Reveal>

            <div className="mt-7 grid grid-cols-3 gap-px overflow-hidden border border-grid-line bg-grid-line">
              <Reveal className="bg-base-panel/80">
                <div className="p-4 text-center">
                  <div className="font-mono text-2xl text-defo-subside2 tnum">
                    <CountUp to={6} duration={1} suffix="d" />
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-tele text-ink-faint">
                    revisit
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.06} className="bg-base-panel/80">
                <div className="p-4 text-center">
                  <div className="font-mono text-2xl text-ink tnum">
                    <CountUp to={1} duration={1} prefix="±" suffix="mm" />
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-tele text-ink-faint">
                    precision
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.12} className="bg-base-panel/80">
                <div className="p-4 text-center">
                  <div className="font-mono text-2xl text-warn tnum">
                    <CountUp to={24} duration={1} suffix="/7" />
                  </div>
                  <div className="mt-1 font-mono text-[9px] uppercase tracking-tele text-ink-faint">
                    monitoring
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="mt-7 space-y-4">
              {VALUE.map((v, i) => (
                <Reveal key={v.t} delay={0.05 * i}>
                  <div className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-defo-subside2 shadow-[0_0_8px_rgba(90,169,240,0.7)]" />
                    <p className="text-[14px] leading-relaxed text-ink-dim">
                      <span className="font-medium text-ink">{v.t}.</span> {v.d}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mt-6 border-l-2 border-warn/50 bg-warn/[0.04] py-2 pl-4 font-mono text-[12px] leading-relaxed text-ink-faint">
                vs sparse, lagging ground instrumentation — point sensors that
                cover a fraction of the structure and report after the fact.
              </p>
            </Reveal>
          </div>
        </div>

        {/* sensing stack */}
        <div className="mt-20">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="label-tele text-ink-dim">Processing chain</span>
              <span className="h-px flex-1 bg-grid-line" />
              <span className="font-mono text-2xs tracking-tele text-ink-ghost">
                04 STAGES
              </span>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT2_INSTRUMENTS.map((inst, i) => (
              <Reveal key={inst.name} delay={i * 0.05}>
                <InstrumentCard inst={inst} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
