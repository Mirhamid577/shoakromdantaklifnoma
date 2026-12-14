import { useEffect, useState } from "react";
import { CalendarPlus } from "lucide-react";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";
import LaceDivider from "./LaceDivider.jsx";
import {
  CALENDAR_WEEKDAYS,
  buildMonthGrid,
  getCountdown,
  getEventMoment,
  googleCalendarUrl,
} from "../lib/date.js";

const pad = (value) => String(value).padStart(2, "0");

const UNITS = [
  { key: "days", label: "kun" },
  { key: "hours", label: "soat" },
  { key: "minutes", label: "daqiqa" },
  { key: "seconds", label: "soniya" },
];

export default function DateSection({ data }) {
  const event = getEventMoment(data.date, data.time);
  const target = event.startUTC.getTime();
  const [left, setLeft] = useState(() => getCountdown(new Date(target)));

  useEffect(() => {
    const id = window.setInterval(
      () => setLeft(getCountdown(new Date(target))),
      1000
    );
    return () => window.clearInterval(id);
  }, [target]);

  const cells = buildMonthGrid(event.year, event.month);

  const calendarUrl = googleCalendarUrl({
    title: `${data.groomName} va ${data.brideName} — ${data.eventLabel}`,
    startUTC: event.startUTC,
    endUTC: new Date(event.startUTC.getTime() + 5 * 3600e3),
    location: `${data.venue.name}, ${data.venue.address}`,
  });

  return (
    <Section>
      <SectionHeading kicker="Sana">
        Baxtli <em className="font-script not-italic text-accent">kunimiz</em>
      </SectionHeading>

      <Reveal delay={0.1} className="mt-5 w-full max-w-[350px]">
        <div className="relative w-full rounded-[180px_180px_10px_10px] bg-paper px-[22px] pb-[22px] pt-[34px] shadow-[0_26px_50px_-28px_rgba(60,35,20,0.5),0_0_0_1px_rgba(184,135,90,0.35)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[9px] rounded-[172px_172px_4px_4px] border border-gold/45"
          />
          <span
            aria-hidden="true"
            className="absolute -left-10 -top-10 z-10 aspect-[700/705] w-[130px] rotate-[-14deg] bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${data.media.flowerTwo})` }}
          />

          <div className="relative mt-[26px] flex items-center justify-center gap-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
            <span className="min-w-[84px] text-right">{event.weekday}</span>
            <b className="font-serif text-[64px] font-medium leading-none tracking-normal text-accent">
              {event.dayPadded}
            </b>
            <span className="min-w-[84px] text-left">{event.monthName}</span>
          </div>
          <p className="mt-1 font-display text-[11.5px] tracking-[0.24em] text-muted">
            {event.time} mehmonlani kutib olish
          </p>

          <div className="my-3">
            <LaceDivider />
          </div>

          <p className="mb-1.5 mt-2.5 font-script text-[32px] text-deep">
            {event.monthYear}
          </p>

          <div className="grid grid-cols-7 gap-x-0.5 gap-y-1 font-serif text-[17px] text-ink">
            {CALENDAR_WEEKDAYS.map((day) => (
              <b
                key={day}
                className="pb-1.5 font-display text-[10px] font-semibold text-gold"
              >
                {day}
              </b>
            ))}
            {cells.map((day, index) => {
              if (!day) return <span key={`empty-${index}`} className="h-[34px]" />;
              const isDay = day === event.day;
              return (
                <span
                  key={day}
                  className={`relative flex h-[34px] items-center justify-center ${
                    isDay ? "font-semibold text-white" : ""
                  }`}
                >
                  {isDay && (
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="absolute size-[38px] animate-[heartbeat_1.6s_ease-in-out_infinite] fill-accent [filter:drop-shadow(0_4px_6px_rgba(60,30,20,0.35))]"
                    >
                      <path d="M12 21.2 3.9 13.4A5.2 5.2 0 0 1 12 6.6a5.2 5.2 0 0 1 8.1 6.8Z" />
                    </svg>
                  )}
                  <i className="relative not-italic">{day}</i>
                </span>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="mt-2 font-display text-[11px] font-semibold tracking-[0.3em] text-accent">
          {left.finished ? "Tadbir bo‘lib o‘tdi" : "To‘yimizgacha qoldi"}
        </p>
      </Reveal>

      <Reveal delay={0.2} className="w-full max-w-[350px]">
        <div className="grid grid-cols-4 gap-2">
          {UNITS.map((unit) => (
            <div
              key={unit.key}
              className="flex flex-col items-center rounded-[999px_999px_8px_8px] bg-paper px-0 pb-2.5 pt-3.5 shadow-[0_10px_20px_-12px_rgba(60,35,20,0.4),inset_0_0_0_1px_rgba(184,135,90,0.45)]"
            >
              <b className="font-serif text-[30px] font-semibold tabular-nums text-deep">
                {unit.key === "days" ? left.days : pad(left[unit.key])}
              </b>
              <small className="font-display text-[9px] tracking-[0.14em] text-muted">
                {unit.label}
              </small>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.25}>
        <a
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sheen relative flex min-h-[52px] w-full max-w-[320px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-gold bg-[rgba(255,252,248,0.7)] px-[18px] py-2.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-deep transition-transform active:scale-[0.98]"
        >
          <CalendarPlus size={18} aria-hidden="true" />
          Kalendarga saqlash
        </a>
      </Reveal>
    </Section>
  );
}
