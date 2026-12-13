import { motion, useReducedMotion } from "framer-motion";
import Ornament from "./Ornament.jsx";
import RoseBackdrop from "./RoseBackdrop.jsx";

export default function Letter({ data }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden">
      <RoseBackdrop image={data.media.roseBg} />

      <div className="relative z-10 mx-auto flex w-full max-w-[520px] flex-col items-center px-[22px] py-[74px]">
        <motion.div
          className="relative w-full max-w-[360px]"
          initial={reduce ? false : { opacity: 0, y: 60 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.3, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <motion.span
            aria-hidden="true"
            className="absolute -top-0.5 inset-x-[-1px] z-20 aspect-[532/348] bg-contain bg-center bg-no-repeat [backface-visibility:hidden] [filter:drop-shadow(0_4px_6px_rgba(60,35,20,0.25))]"
            style={{
              backgroundImage: `url(${data.media.envelopeFlap})`,
              transformOrigin: "50% 0",
            }}
            initial={reduce ? false : { rotateX: 70 }}
            whileInView={reduce ? undefined : { rotateX: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.6, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
          />

          <div className="relative flex flex-col items-center gap-3 bg-paper px-[26px] pb-11 pt-[60%] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.6)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-[2px] border border-gold/50"
            />

            <span className="mt-3 font-display text-[11px] font-semibold uppercase tracking-[0.4em] text-accent">
              Taklifnoma
            </span>
            <p className="font-script text-[36px] leading-[1.2] text-deep">
              {data.invitationTitle}
            </p>
            <p className="font-serif text-[20px] italic leading-[1.6] text-ink">
              {data.invitationText}
            </p>
            <Ornament />
            <p className="font-serif text-[17px] text-muted">
              {data.invitationSignoff}
            </p>
            <p className="font-script text-[36px] leading-[1.1] text-deep">
              {data.groomName}{" "}
              <em className="text-[0.8em] not-italic text-accent">&amp;</em>{" "}
              {data.brideName}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="absolute -bottom-[84px] -right-[44px] z-30 aspect-[700/701] w-[124px] rotate-[-8deg] bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${data.media.flowerOne})` }}
          />
        </motion.div>
      </div>
    </section>
  );
}
