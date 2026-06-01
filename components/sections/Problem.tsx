import SectionHeader from "../SectionHeader";
import { Reveal } from "../ui";

const GAPS = [
  {
    k: "01",
    t: "Assurances, not measurements",
    d: "Buyers and underwriters price on broker promises, disclosure forms and reputation — soft signals with no audit trail.",
  },
  {
    k: "02",
    t: "Sparse instrumentation",
    d: "Ground sensors are expensive, point-wise and rare. Most assets and homes have none; coverage is the exception.",
  },
  {
    k: "03",
    t: "Lagging signal",
    d: "When data does arrive, it's already old — inspections are annual, claims are post-event. Risk has already moved.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative border-t border-grid-line bg-base-850 py-24 sm:py-28">
      <div className="coord-grid pointer-events-none absolute inset-0 opacity-[0.18]" />
      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          index="01 / PROBLEM"
          kicker="The measurement gap"
          title={
            <>
              Risk is priced on{" "}
              <span className="text-ink-dim">trust</span> where it should be{" "}
              <span className="text-signal">measured</span>.
            </>
          }
          intro="Capital decisions about property and high-consequence assets still rest on attestation and the occasional inspection. The physical world changes continuously; the data does not. That gap is where loss hides — and where measurement pays."
        />

        <div className="mt-14 grid gap-px overflow-hidden border border-grid-line bg-grid-line sm:grid-cols-3">
          {GAPS.map((g, i) => (
            <Reveal key={g.k} delay={i * 0.08} className="bg-base-panel/80">
              <div className="group relative h-full p-6 sm:p-7">
                <div className="mb-5 flex items-baseline gap-3">
                  <span className="font-mono text-2xs tracking-tele text-signal">
                    {g.k}
                  </span>
                  <span className="h-px flex-1 bg-grid-soft" />
                </div>
                <h3 className="text-lg font-medium leading-snug text-ink">{g.t}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-dim">{g.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-2xl text-pretty font-mono text-sm leading-relaxed text-ink-faint">
            <span className="text-signal">→</span> SubPixelAI closes it with a
            measured, time-stamped, re-runnable signal — the same physics that
            powers national EO programs, pointed at the decision.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
