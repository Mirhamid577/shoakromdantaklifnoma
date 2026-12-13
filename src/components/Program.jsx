import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Program({ data }) {
  const listRef = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.8", "end 0.65"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section>
      <SectionHeading kicker="Dastur">
        To‘y <em className="font-script not-italic text-accent">tartibi</em>
      </SectionHeading>

      <ol
        ref={listRef}
        className="relative mt-2.5 flex w-full max-w-[340px] flex-col gap-[34px] pl-16 text-left"
      >
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-6 top-2 w-0.5 rounded bg-gold/25"
        >
          <motion.i
            className="absolute inset-0 origin-top rounded bg-gradient-to-b from-accent to-gold"
            style={{ scaleY: reduce ? 1 : scaleY }}
          />
        </span>

        {data.program.map((entry) => (
          <li key={entry.time} className="relative flex flex-col gap-0.5">
            <i
              aria-hidden="true"
              className="absolute -left-[52px] top-0.5 size-[26px] rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.5),transparent_45%),#2f5277] shadow-[0_0_0_3px_#e6ecea,0_0_0_4px_#b09763]"
            />
            <time className="font-serif text-[30px] font-semibold leading-none text-accent">
              {entry.time}
            </time>
            <b className="mt-1 font-display text-[13px] font-semibold uppercase leading-normal tracking-[0.1em] text-deep">
              {entry.title}
            </b>
            <small className="font-serif text-[18.5px] italic text-muted">
              {entry.note}
            </small>
          </li>
        ))}
      </ol>
    </Section>
  );
}
