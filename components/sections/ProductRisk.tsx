import SectionHeader from "../SectionHeader";
import InstrumentCard from "../InstrumentCard";
import RiskScoreCard from "../RiskScoreCard";
import { Reveal, RampLegend } from "../ui";
import { PRODUCT1_INSTRUMENTS } from "@/lib/demoData";

const SCORES = [
  "Chronic flood / water-logging",
  "Urban heat load",
  "Infrastructure quality",
  "Construction reliability",
  "Building stability",
];

export default function ProductRisk() {
  return (
    <section
      id="property-risk"
      className="relative border-t border-grid-line bg-base-900 py-24 sm:py-28"
    >
      <div className="coord-grid pointer-events-none absolute inset-0 opacity-[0.12]" />
      {/* thermal accent wash */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[480px] opacity-[0.10]"
        style={{
          background:
            "radial-gradient(closest-side, rgba(181,54,122,0.5), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-content px-5 sm:px-8">
        <SectionHeader
          index="02 / PRODUCT"
          kicker="Property Risk Intelligence · consumer / real estate"
          title={
            <>
              An objective pre-purchase risk score for{" "}
              <span className="text-thermal-400">any home</span> in India &
              Singapore.
            </>
          }
          intro="Built from satellites and street-level imagery instead of broker assurances. One auditable index, decomposed into the exposures that actually move value."
        />

        {/* score chips */}
        <Reveal delay={0.1}>
          <div className="mt-7 flex flex-wrap gap-2">
            {SCORES.map((s) => (
              <span
                key={s}
                className="border border-grid-line bg-base-panel/60 px-3 py-1.5 font-mono text-[11px] tracking-wide text-ink-dim"
              >
                {s}
              </span>
            ))}
          </div>
        </Reveal>

        {/* card + legend */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <RiskScoreCard />
          </Reveal>

          <div className="lg:pt-6">
            <Reveal>
              <h3 className="text-xl font-medium text-ink">
                Each sub-score is a measurement, not an opinion.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-dim">
                Gauges render on the same colormaps the underlying instruments
                use — thermal for heat, a diverging scale for water and
                settlement, NDVI greens for canopy. The readout is the product.
              </p>
            </Reveal>

            <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5">
              <Reveal delay={0.05}>
                <RampLegend ramp="thermal" left="COOL" right="HOT" />
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-tele text-ink-faint">
                  LST · urban heat
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <RampLegend ramp="defo" left="DRY/STABLE" right="FLOOD/SETTLE" />
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-tele text-ink-faint">
                  Diverging · water & motion
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <RampLegend ramp="ndvi" left="BARE" right="GREEN" />
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-tele text-ink-faint">
                  NDVI · green cover
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <RampLegend ramp="phase" left="−π" right="+π" />
                <p className="mt-1.5 font-mono text-[10px] uppercase tracking-tele text-ink-faint">
                  InSAR · wrapped phase
                </p>
              </Reveal>
            </div>
          </div>
        </div>

        {/* sensing stack */}
        <div className="mt-20">
          <Reveal>
            <div className="mb-6 flex items-center gap-3">
              <span className="label-tele text-ink-dim">Sensing stack</span>
              <span className="h-px flex-1 bg-grid-line" />
              <span className="font-mono text-2xs tracking-tele text-ink-ghost">
                05 INSTRUMENTS
              </span>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCT1_INSTRUMENTS.map((inst, i) => (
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
