import { motion, useReducedMotion } from "framer-motion";
import Ornament from "./Ornament.jsx";
import { getEventMoment } from "../lib/date.js";

const EASE = [0.2, 0.7, 0.2, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } },
};

export default function Hero({ data, active }) {
  const reduce = useReducedMotion();
  const event = getEventMoment(data.date, data.time);

  return (
    <header className="relative flex min-h-[100svh] w-full items-start justify-center overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 hidden md:block">
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-50 blur-3xl"
          style={{ backgroundImage: `url(${data.media.heroBg})` }}
        />
        <div className="absolute inset-0 bg-bg/45" />
      </div>

      <div aria-hidden="true" className="absolute inset-0 flex justify-center">
        <motion.div
          className="relative h-full w-full max-w-[560px] bg-cover bg-bottom shadow-[0_0_80px_rgba(29,43,58,0.18)]"
          style={{ backgroundImage: `url(${data.media.heroBg})` }}
          animate={{ scale: active || reduce ? 1 : 1.06 }}
          transition={{ duration: 6, ease: "easeOut" }}
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent via-40% to-white/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background:radial-gradient(ellipse_62%_48%_at_50%_42%,rgba(248,250,249,0.6),rgba(248,250,249,0.16)_58%,transparent_100%)]"
      />

      <motion.div
        className="relative z-10 flex w-full max-w-[520px] flex-col items-center gap-1.5 px-5 pb-24 pt-[max(16svh,40px)] text-center"
        variants={container}
        initial="hidden"
        animate={active ? "show" : "hidden"}
      >
        <motion.span
          variants={item}
          className="relative mb-1.5 flex h-20 w-14 flex-col items-center justify-center rounded-full border border-gold font-script leading-none text-accent"
        >
          <b className="text-[26px] font-normal">{data.groomName.charAt(0)}</b>
          <i className="my-0.5 block h-px w-5 bg-gold" />
          <b className="text-[26px] font-normal">{data.brideName.charAt(0)}</b>
        </motion.span>

        <motion.p
          variants={item}
          className="flex items-center gap-3 pl-[0.42em] font-display text-xs font-semibold uppercase tracking-[0.42em] text-accent [text-shadow:0_1px_3px_rgba(255,255,255,0.85)]"
        >
          <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
          {data.eventLabel}
          <span aria-hidden="true" className="h-px w-6 bg-current opacity-60" />
        </motion.p>

        <motion.h1
          variants={item}
          className="my-0.5 flex flex-col items-center font-script text-[clamp(50px,15vw,76px)] font-normal leading-[1.08] text-deep [text-shadow:0_1px_1px_rgba(255,255,255,0.65),0_2px_22px_rgba(255,255,255,0.9)]"
        >
          <span className="whitespace-nowrap">{data.groomName}</span>
          <em className="text-[0.85em] not-italic leading-none text-accent">
            &amp;
          </em>
          <span className="whitespace-nowrap">{data.brideName}</span>
        </motion.h1>

        <motion.div variants={item}>
          <Ornament />
        </motion.div>

        <motion.p
          variants={item}
          className="max-w-[290px] font-serif text-[20px] font-medium italic leading-[1.4] text-deep [text-shadow:0_1px_1px_rgba(255,255,255,0.7),0_1px_12px_rgba(255,255,255,0.9)]"
        >
          {data.heroMessage}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-2 flex flex-col items-center gap-1 rounded-[20px] border border-white/60 bg-white/60 px-3.5 py-3 shadow-[0_12px_38px_rgba(255,255,255,0.35)] backdrop-blur-[3px]"
        >
          <div className="flex items-center justify-center gap-3 font-display text-[11.5px] font-semibold uppercase tracking-[0.2em] text-deep">
            <span className="min-w-[84px] border-y border-gold py-1.5">
              {event.weekday}
            </span>
            <b className="font-serif text-[54px] font-medium leading-none tracking-normal text-accent">
              {event.dayPadded}
            </b>
            <span className="min-w-[84px] border-y border-gold py-1.5">
              {event.monthName}
            </span>
          </div>
          <p className="font-display text-[11px] tracking-[0.22em] text-ink">
            {event.time} mehmonlani kutib olish
          </p>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-[max(3svh,18px)] left-[22px] z-10 flex flex-col items-center gap-1.5 font-display text-[9.5px] tracking-[0.3em] text-deep [writing-mode:vertical-rl]"
        initial={{ opacity: 0 }}
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 1, delay: active ? 1.2 : 0 }}
      >
        <i className="block h-[34px] w-px origin-top animate-[hint-line_1.8s_ease-in-out_infinite] bg-gradient-to-b from-deep to-transparent" />
        <span>PASTGA SURING</span>
      </motion.div>
    </header>
  );
}
