import { useState } from "react";
import { Check, Copy, Map, MapPin } from "lucide-react";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import LaceDivider from "./LaceDivider.jsx";
import { getEventMoment } from "../lib/date.js";

const buttonBase =
  "sheen relative flex min-h-[52px] w-full max-w-[320px] items-center justify-center gap-2.5 overflow-hidden rounded-full border px-[18px] py-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-transform active:scale-[0.98]";
const solidButton =
  "border-white/30 bg-gradient-to-br from-deep to-accent text-white shadow-[0_12px_24px_-12px_rgba(40,20,10,0.6)]";
const lineButton =
  "border-gold bg-[rgba(255,252,248,0.7)] text-deep";

export default function Venue({ data }) {
  const event = getEventMoment(data.date, data.time);
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    const text = `${data.venue.name}, ${data.venue.address}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* clipboard mavjud bo'lmasa jim o'tiladi */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Section>
      <SectionHeading kicker="Manzil">
        Bayram <em className="font-script not-italic text-accent">maskani</em>
      </SectionHeading>

      <Reveal delay={0.05}>
        <figure className="relative aspect-[3/4] w-[min(84vw,340px)] overflow-hidden rounded-[999px_999px_8px_8px] shadow-[0_0_0_8px_#f8f9f7,0_0_0_9px_#b09763,0_30px_60px_-26px_rgba(60,35,20,0.55)]">
          <img
            src={data.venue.photo}
            alt={data.venue.name}
            loading="lazy"
            className="size-full object-cover object-[50%_60%]"
          />
          <figcaption className="absolute inset-x-0 bottom-1.5 px-4 text-white">
            <LaceDivider className="text-white opacity-70" />
          </figcaption>
        </figure>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-2.5 font-script text-[40px] leading-[1.2] text-deep">
          {data.venue.name}
        </p>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="max-w-[320px] font-serif text-[19px] font-medium italic leading-[1.5] text-ink">
          {data.venue.address}
        </p>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="font-display text-xs tracking-[0.2em] text-accent">
          {event.dotted} ·           {event.time} mehmonlani kutib olish
        </p>
      </Reveal>

      <div className="flex w-full max-w-[320px] flex-col items-center gap-2.5">
        <Reveal delay={0.1} className="w-full">
          <a
            href={data.venue.yandex}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} ${solidButton}`}
          >
            <MapPin size={18} aria-hidden="true" />
            Yandex Xaritalar
          </a>
        </Reveal>
        <Reveal delay={0.16} className="w-full">
          <a
            href={data.venue.google}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} ${lineButton}`}
          >
            <Map size={18} aria-hidden="true" />
            Google Xaritalar
          </a>
        </Reveal>
        <Reveal delay={0.22} className="w-full">
          <button
            type="button"
            onClick={copyAddress}
            className={`${buttonBase} ${lineButton}`}
          >
            {copied ? (
              <Check size={18} aria-hidden="true" />
            ) : (
              <Copy size={18} aria-hidden="true" />
            )}
            {copied ? "Nusxa olindi" : "Manzilni nusxalash"}
          </button>
        </Reveal>
      </div>
    </Section>
  );
}
