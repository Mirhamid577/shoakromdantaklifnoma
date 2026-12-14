import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { getEventMoment } from "../lib/date.js";

const SPARKLES = [
  { rotate: 0, length: 26, delay: 0 },
  { rotate: 36, length: 20, delay: 0.05 },
  { rotate: 72, length: 28, delay: 0.02 },
  { rotate: 108, length: 22, delay: 0.08 },
  { rotate: 144, length: 27, delay: 0.03 },
  { rotate: 180, length: 19, delay: 0.06 },
  { rotate: 216, length: 29, delay: 0.01 },
  { rotate: 252, length: 23, delay: 0.07 },
  { rotate: 288, length: 27, delay: 0.04 },
  { rotate: 324, length: 21, delay: 0.09 },
];

const firstLetter = (name) => (name || "").trim().charAt(0).toUpperCase();

export default function Cover({ data, onOpen, onFinished }) {
  const reduce = useReducedMotion();
  const [opening, setOpening] = useState(false);
  const event = getEventMoment(data.date, data.time);

  useEffect(() => {
    if (!opening) return undefined;
    const duration = reduce ? 350 : 2900;
    const timer = window.setTimeout(() => onFinished?.(), duration);
    return () => window.clearTimeout(timer);
  }, [opening, onFinished, reduce]);

  const start = () => {
    if (opening) return;
    setOpening(true);
    onOpen?.();
  };

  return (
    <motion.div
      className="fixed inset-0 z-[60] overflow-hidden bg-night"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-110 bg-cover bg-center opacity-40 blur-2xl"
        style={{ backgroundImage: `url(${data.media.coverBg})` }}
      />

      <div className="relative flex h-full w-full items-center justify-center p-3">
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Taklifnomani ochish"
          onClick={start}
          onKeyDown={(event_) => {
            if (event_.key === "Enter" || event_.key === " ") {
              event_.preventDefault();
              start();
            }
          }}
          className="relative aspect-[736/1308] w-[min(92vw,430px,51svh)] cursor-pointer overflow-hidden rounded-[10px] shadow-[0_40px_120px_rgba(0,0,0,0.55)] outline-none [container-type:inline-size]"
          animate={opening ? { scale: 1.12, y: "-3%" } : { scale: 1, y: 0 }}
          transition={{ duration: 2.6, ease: [0.5, 0, 0.2, 1] }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${data.media.coverBg})` }}
          />

          {/* Monogram */}
          <div className="absolute left-1/2 top-[11.6%] flex h-[18.6cqw] w-[12.6cqw] -translate-x-1/2 flex-col items-center justify-center rounded-full border border-[#fff4e8]/75 font-script leading-none text-[#eef2f6]">
            <span className="absolute inset-[0.8cqw] rounded-full border border-[#fff4e8]/35" />
            <b className="text-[6.2cqw] font-normal">{firstLetter(data.groomName)}</b>
            <i className="my-[0.3cqw] block h-px w-[5cqw] bg-[#fff4e8]/70" />
            <b className="text-[6.2cqw] font-normal">{firstLetter(data.brideName)}</b>
          </div>

          {/* Eyebrow */}
          {data.coverEyebrow ? (
            <p className="absolute inset-x-0 top-[24.3%] text-center font-display text-[3.6cqw] font-medium tracking-[0.06em] text-[#eef2f6] [text-shadow:0_0.3cqw_1.2cqw_rgba(0,0,0,0.45)]">
              {data.coverEyebrow}
            </p>
          ) : null}

          {/* Names */}
          <div className="absolute inset-x-[11%] top-[27.6%] flex items-baseline justify-center gap-[2cqw] whitespace-nowrap font-script text-[8cqw] leading-[1.3] text-[#eef2f6] [text-shadow:0_0.4cqw_1.6cqw_rgba(0,0,0,0.5)]">
            <span>{data.groomName}</span>
            <em className="not-italic text-[0.8em]">&amp;</em>
            <span>{data.brideName}</span>
          </div>

          {/* Envelope */}
          <div className="absolute left-[13.043%] top-[38.226%] h-[26.606%] w-[72.283%]">
            <div className="absolute inset-[2.7%_1.7%] rounded-[0.8cqw] bg-gradient-to-b from-[#b9ab9b] via-[#d9cebf] to-[#e9e0d3] shadow-[inset_0_2cqw_3cqw_rgba(60,35,20,0.35)]" />

            <motion.div
              className="absolute inset-x-[8%] bottom-[8%] top-[9%] z-30 flex flex-col items-center justify-center gap-[0.6cqw] rounded-[0.4cqw] bg-paper text-center shadow-[0_1cqw_3cqw_rgba(40,20,10,0.35)]"
              animate={
                opening
                  ? { y: "-78%", scale: 1.12 }
                  : { y: 0, scale: 1 }
              }
              transition={{ duration: 1.5, delay: reduce ? 0 : 1.5, ease: [0.3, 0.1, 0.2, 1] }}
            >
              <span className="pointer-events-none absolute inset-[1.6cqw] border border-gold/70" />
              <span className="pointer-events-none absolute inset-[2.4cqw] border border-gold/40" />
              <span className="font-display text-[2.3cqw] font-semibold tracking-[0.35em] text-accent">
                {data.eventLabel.toUpperCase()}
              </span>
              <span className="flex items-baseline justify-center gap-[1.2cqw] whitespace-nowrap font-script text-[5.6cqw] leading-[1.25] text-deep">
                <span>{data.groomName}</span>
                <em className="not-italic text-[0.7em] text-accent">&amp;</em>
                <span>{data.brideName}</span>
              </span>
              <span className="font-display text-[2.5cqw] tracking-[0.3em] text-ink">
                {event.dots}
              </span>
            </motion.div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${data.media.envelopePocket})` }}
            />

            <motion.div
              aria-hidden="true"
              className="absolute inset-0 z-50 bg-contain bg-center bg-no-repeat [backface-visibility:hidden] [transform-origin:50%_2.4%] [transform-style:preserve-3d] [filter:drop-shadow(0_0.5cqw_0.8cqw_rgba(60,35,20,0.3))]"
              style={{ backgroundImage: `url(${data.media.envelopeFlap})` }}
              animate={opening ? { rotateX: 178 } : { rotateX: 0 }}
              transition={{ duration: 1.3, delay: reduce ? 0 : 1.1, ease: [0.55, 0.05, 0.35, 1] }}
            />

            {/* Wax seal */}
            <div className="absolute left-[37.5%] top-[38%] z-[60] h-[44%] w-[25%]">
              <motion.span
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${data.media.seal})`,
                  backgroundSize: "200% 100%",
                  backgroundPosition: "left center",
                  backgroundRepeat: "no-repeat",
                  clipPath:
                    "polygon(0 0,52% 0,47% 20%,55% 33%,46% 47%,54% 60%,45% 74%,53% 86%,49% 100%,0 100%)",
                }}
                animate={
                  opening
                    ? { x: "-90%", y: "100%", rotate: -48, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 1.1, delay: reduce ? 0 : 0.5, ease: [0.4, 0, 0.8, 0.6] }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${data.media.seal})`,
                  backgroundSize: "200% 100%",
                  backgroundPosition: "right center",
                  backgroundRepeat: "no-repeat",
                  clipPath:
                    "polygon(52% 0,100% 0,100% 100%,49% 100%,53% 86%,45% 74%,54% 60%,46% 47%,55% 33%,47% 20%)",
                }}
                animate={
                  opening
                    ? { x: "90%", y: "110%", rotate: 52, opacity: 0 }
                    : { x: 0, y: 0, rotate: 0, opacity: 1 }
                }
                transition={{ duration: 1.1, delay: reduce ? 0 : 0.5, ease: [0.4, 0, 0.8, 0.6] }}
              />
              <div className="absolute inset-0 z-10 flex items-center justify-center font-script text-[7cqw] leading-none text-[#2f5277]">
                <motion.b
                  className="font-normal"
                  animate={opening ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.2, delay: reduce ? 0 : 0.45 }}
                >
                  {firstLetter(data.groomName)}
                </motion.b>
                <motion.b
                  className="-mt-[3cqw] ml-[-0.6cqw] font-normal"
                  animate={opening ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.2, delay: reduce ? 0 : 0.45 }}
                >
                  {firstLetter(data.brideName)}
                </motion.b>
              </div>

              {SPARKLES.map((spark) => (
                <span
                  key={spark.rotate}
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 block"
                  style={{ transform: `rotate(${spark.rotate}deg)` }}
                >
                  <motion.i
                    className="block size-[1.6cqw] rounded-full bg-[radial-gradient(circle,#fff,#ffe9d6_50%,transparent_70%)]"
                    animate={
                      opening
                        ? {
                            x: `${spark.length}cqw`,
                            opacity: [0, 1, 0],
                            scale: [0.4, 1.2, 1.2],
                          }
                        : { x: 0, opacity: 0, scale: 0.4 }
                    }
                    transition={{
                      duration: 1.2,
                      delay: reduce ? 0 : 0.45 + spark.delay,
                      ease: "easeOut",
                    }}
                  />
                </span>
              ))}
            </div>
          </div>

          {/* Tap hint */}
          <motion.div
            className="absolute inset-x-0 top-[68.6%] flex flex-col items-center gap-[1.6cqw] font-display text-[3.1cqw] tracking-[0.04em] text-[#eef2f6] [text-shadow:0_0.3cqw_1cqw_rgba(0,0,0,0.5)]"
            animate={opening ? { opacity: 0 } : { opacity: [0.75, 1, 0.75] }}
            transition={
              opening
                ? { duration: 0.4 }
                : { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <i className="mt-[2cqw] block size-[3.4cqw] rotate-[-135deg] border-b border-r border-current opacity-80" />
            <span className="text-center">
              TAKLIFNOMANI OCHISH UCHUN BOSING
            </span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
