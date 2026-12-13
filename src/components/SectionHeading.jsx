import Reveal from "./Reveal.jsx";
import Ornament from "./Ornament.jsx";

export default function SectionHeading({ kicker, children }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <Reveal>
        <span className="pl-[0.36em] font-display text-[11.5px] font-semibold uppercase tracking-[0.36em] text-accent">
          {kicker}
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-serif text-[40px] font-medium leading-[1.05] text-deep [&_em]:font-script [&_em]:not-italic [&_em]:text-[1.25em] [&_em]:text-accent">
          {children}
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <Ornament />
      </Reveal>
    </div>
  );
}
