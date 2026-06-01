import { Reveal } from "./ui";

export default function SectionHeader({
  index,
  kicker,
  title,
  intro,
  align = "left",
}: {
  index: string;
  kicker: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <div
          className={`mb-4 flex items-center gap-3 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="font-mono text-2xs tracking-tele text-signal">
            {index}
          </span>
          <span className="h-px w-8 bg-grid-bright" />
          <span className="label-tele text-ink-dim">{kicker}</span>
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="text-balance text-3xl font-medium leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-[2.7rem]">
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p
            className={`mt-4 text-pretty text-base leading-relaxed text-ink-dim sm:text-lg ${
              align === "center" ? "mx-auto" : ""
            }`}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
