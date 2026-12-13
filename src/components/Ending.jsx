import { Instagram, Phone, Send } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { getEventMoment } from "../lib/date.js";

const firstLetter = (name) => (name || "").trim().charAt(0).toUpperCase();

const contactBase =
  "flex items-center justify-center gap-2 rounded-xl border border-gold/30 bg-white/[0.06] text-gold backdrop-blur-md transition-colors hover:bg-white/10";

export default function Ending({ data }) {
  const event = getEventMoment(data.date, data.time);

  return (
    <footer className="relative flex w-full flex-col items-center overflow-hidden px-5 pb-28 pt-12 text-center text-[#eef2f6] md:pt-14">
      <div aria-hidden="true" className="absolute inset-0 bg-night" />
      <div aria-hidden="true" className="absolute inset-0">
        <div
          className="absolute inset-0 scale-110 bg-cover bg-center opacity-35 blur-2xl"
          style={{ backgroundImage: `url(${data.media.roseBg})` }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#1b2633_0%,rgba(27,38,51,0.55)_45%,#1b2633_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(176,151,99,0.14),rgba(27,38,51,0)_62%)]" />
      </div>

      <div className="relative z-10 flex w-full max-w-[540px] flex-col items-center gap-2">
        <Reveal>
          <p className="font-script text-[34px] leading-[1.15] [text-shadow:0_2px_10px_rgba(0,0,0,0.5)] md:text-[40px]">
            {data.ending.lead}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative my-1.5 aspect-[133/154] w-[96px]">
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-contain bg-center bg-no-repeat [filter:drop-shadow(0_8px_12px_rgba(0,0,0,0.5))]"
              style={{ backgroundImage: `url(${data.media.seal})` }}
            />
            <span className="absolute inset-0 flex items-center justify-center font-script text-[36px] leading-none text-[#2f5277] [text-shadow:-1px_-1px_0_rgba(0,0,0,0.35),1px_1px_0_rgba(255,255,255,0.3)]">
              <b className="font-normal">{firstLetter(data.groomName)}</b>
              <b className="-ml-0.5 mt-[14px] font-normal">
                {firstLetter(data.brideName)}
              </b>
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="font-script text-[clamp(34px,10vw,48px)] leading-[1.15] [text-shadow:0_2px_12px_rgba(0,0,0,0.55)]">
            <span className="whitespace-nowrap">{data.groomName}</span>
            <em className="mx-1.5 text-[0.65em] not-italic opacity-80">&amp;</em>
            <span className="whitespace-nowrap">{data.brideName}</span>
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="pl-[0.32em] font-display text-[13px] font-semibold tracking-[0.32em]">
            {event.dots}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="max-w-[320px] font-serif text-[21px] italic leading-[1.4] opacity-90">
            {data.ending.message}
          </p>
        </Reveal>

        <Reveal delay={0.28}>
          <span
            aria-hidden="true"
            className="mt-1.5 block h-px w-[150px] bg-gradient-to-r from-transparent via-gold/60 to-transparent"
          />
        </Reveal>

        <Reveal delay={0.32}>
          <p className="max-w-[320px] font-display text-[12px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-gold">
            {data.ending.vendorTitle}
          </p>
        </Reveal>

        <Reveal delay={0.36} className="w-full">
          <div className="mx-auto mt-1 flex w-full max-w-[330px] flex-col gap-2">
            <a
              href={data.contacts.phoneHref}
              className={`${contactBase} px-4 py-1.5`}
            >
              <Phone size={16} aria-hidden="true" className="shrink-0" />
              <span className="font-serif text-[19px] italic">
                {data.contacts.phone}
              </span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <a
                href={data.contacts.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactBase} min-w-0 gap-1.5 px-2 py-1.5 min-[360px]:gap-2 min-[360px]:px-2.5`}
              >
                <Send size={14} aria-hidden="true" className="shrink-0" />
                <span className="truncate font-serif text-[14px] italic min-[360px]:text-[16px]">
                  {data.contacts.telegram}
                </span>
              </a>
              <a
                href={data.contacts.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactBase} min-w-0 gap-1.5 px-2 py-1.5 min-[360px]:gap-2 min-[360px]:px-2.5`}
              >
                <Instagram size={14} aria-hidden="true" className="shrink-0" />
                <span className="truncate font-serif text-[14px] italic min-[360px]:text-[16px]">
                  {data.contacts.instagram}
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
