import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import Section from "./Section.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

export default function Gallery({ data }) {
  const images = data.galleryImages ?? [];
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: images.length > 1,
    align: "center",
    containScroll: false,
  });
  const [selected, setSelected] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  useEffect(() => {
    if (!emblaApi) return undefined;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (!images.length) return null;

  return (
    <Section>
      <SectionHeading kicker="Galereya">
        Bizning <em>lahzalar</em>
      </SectionHeading>

      <Reveal delay={0.05}>
        <p className="-mt-1 max-w-[320px] font-serif text-[19px] italic leading-[1.5] text-ink">
          Eng qadrli xotiralar
        </p>
      </Reveal>

      <Reveal delay={0.1} y={28} className="w-full">
        <div
          className="-mx-[22px] w-[calc(100%+44px)] overflow-hidden"
          ref={emblaRef}
        >
          <div className="flex touch-pan-y">
            {images.map((src, index) => {
              const isActive = index === selected;
              return (
                <div key={src} className="min-w-0 flex-[0_0_76%] px-2">
                  <button
                    type="button"
                    aria-label={`Galereya ${index + 1}`}
                    onClick={() => setLightboxIndex(index)}
                    className={`block w-full cursor-zoom-in overflow-hidden rounded-[999px_999px_20px_20px] border-[5px] border-paper shadow-[0_18px_40px_-18px_rgba(28,45,58,0.55),0_0_0_1px_rgba(176,151,99,0.55)] transition-all duration-500 focus:outline-none ${
                      isActive ? "scale-100 opacity-100" : "scale-[0.87] opacity-55"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      loading="lazy"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.18} className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Oldingi"
          onClick={scrollPrev}
          className="flex size-10 items-center justify-center rounded-full border border-gold/60 bg-paper/80 text-accent transition-colors hover:bg-paper"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1.5">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Galereya ${index + 1}`}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-1.5 rounded-full transition-all ${
                index === selected ? "w-5 bg-accent" : "w-1.5 bg-ink/20"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Keyingi"
          onClick={scrollNext}
          className="flex size-10 items-center justify-center rounded-full border border-gold/60 bg-paper/80 text-accent transition-colors hover:bg-paper"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </Reveal>

      <Lightbox
        open={lightboxIndex >= 0}
        index={lightboxIndex}
        close={() => setLightboxIndex(-1)}
        slides={images.map((src) => ({ src }))}
      />
    </Section>
  );
}
