import { useRef } from "react";
import { RiStarFill } from "@remixicon/react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { TESTIMONIALS, type Testimonial } from "~/data/testimonials";

const LOOP_DURATION_SECONDS = 40;

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="flex w-[300px] shrink-0 flex-col justify-between rounded-xl border border-hairline bg-parchment p-2.5 sm:w-[360px]">
      <div className="flex flex-1 flex-col rounded-lg border border-hairline/80 bg-white p-5 shadow-[0_1px_2px_rgba(14,14,14,0.03)]">
        <div
          className="flex items-center gap-1"
          aria-label={`Rating ${item.rating} dari 5 bintang`}
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <RiStarFill
              key={idx}
              className={`size-3.5 ${
                idx < item.rating ? "text-antique-gold" : "text-stone-border"
              }`}
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="mt-3.5 text-[13.5px] leading-relaxed text-umber-ink">
          {item.quote}
        </p>
      </div>

      <div className="flex items-center gap-3 px-2.5 pt-3 pb-1">
        <div
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-stone-border bg-linen font-serif text-xs tracking-wider text-obsidian"
        >
          {getInitials(item.name)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-obsidian">
            {item.name}
          </p>
          <p className="truncate text-[11px] text-taupe-muted">
            {item.role} &middot; {item.city}
          </p>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: Testimonial[];
  reverse?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();
  const isHoveredRef = useRef(false);
  const progress = useMotionValue(reverse ? -50 : 0);
  const x = useTransform(progress, (v) => `${v}%`);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion || isHoveredRef.current) return;

    const step = (50 / LOOP_DURATION_SECONDS) * (delta / 1000);
    let next = progress.get() + (reverse ? step : -step);

    if (!reverse && next <= -50) {
      next += 50;
    } else if (reverse && next >= 0) {
      next -= 50;
    }

    progress.set(next);
  });

  if (shouldReduceMotion) {
    return (
      <div className="flex flex-wrap justify-center gap-5 px-6">
        {items.map((item) => (
          <TestimonialCard key={item.name} item={item} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        <div className="flex gap-5 pr-5">
          {items.map((item) => (
            <TestimonialCard key={`a-${item.name}`} item={item} />
          ))}
        </div>
        <div className="flex gap-5 pr-5" aria-hidden="true">
          {items.map((item) => (
            <TestimonialCard key={`b-${item.name}`} item={item} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function Testimonials() {
  const topRow = TESTIMONIALS.slice(0, 4);
  const bottomRow = TESTIMONIALS.slice(4, 8);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-hairline bg-alabaster py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-antique-gold">
          TESTIMONI
        </p>
        <h2
          id="testimonials-heading"
          className="mt-4 font-serif text-3xl font-normal leading-tight text-obsidian sm:text-5xl"
        >
          Apa kata mereka tentang wewangian kami
        </h2>
      </div>

      <div
        className="mx-auto mt-12 flex max-w-[1440px] flex-col gap-5"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <MarqueeRow items={topRow} />
        <MarqueeRow items={bottomRow} reverse />
      </div>
    </section>
  );
}
