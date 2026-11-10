import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDE_INTERVAL_MS, type HeroSlide } from "@/data/homepage-gallery";

type Props = { slides: HeroSlide[]; interval?: number; children?: ReactNode };

export function HeroSlideshow({ slides, interval = HERO_SLIDE_INTERVAL_MS, children }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setTimeout(() => go(index + 1), interval);
    return () => clearTimeout(t);
  }, [index, paused, count, interval, go]);

  if (!count) return null;

  return (
    <section
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-primary"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
      aria-roledescription="carousel"
      aria-label="Featured Thailand properties"
    >
      {slides.map((s, i) => (
        <img
          key={s.id}
          src={s.src}
          alt={s.alt}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
          aria-hidden={i !== index}
          style={{ objectPosition: s.position ?? "center" }}
          className={`hero-slide absolute inset-0 h-full w-full object-cover ${i === index ? "is-active" : ""}`}
        />
      ))}
      <div className="hero-overlay absolute inset-0" />

      <div className="relative z-10 flex h-full items-center">{children}</div>

      <button
        onClick={() => go(index - 1)}
        aria-label="Previous photo"
        className="hero-arrow left-4 md:left-8"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Next photo"
        className="hero-arrow right-4 md:right-8"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
        <span className="hidden text-xs uppercase tracking-[0.25em] text-hero-foreground/80 sm:block">
          {slides[index]?.caption}
        </span>
        <div className="flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              onClick={() => go(i)}
              aria-label={`Show photo ${i + 1}: ${s.caption}`}
              aria-current={i === index}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === index ? "w-8 bg-gold" : "w-3 bg-hero-foreground/50 hover:bg-hero-foreground"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
