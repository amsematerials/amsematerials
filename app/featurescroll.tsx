"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { researchAreas, type ResearchArea } from "@/data/researchAreas";

type Locale = "ko" | "en";

function Scene({
  area,
  locale,
  index,
  progress,
}: {
  area: ResearchArea;
  locale: Locale;
  index: number;
  progress: MotionValue<number>;
}) {
  const count = researchAreas.length;
  const start = index / count;
  const end = (index + 1) / count;
  const fade = 0.15 / count;
  const first = index === 0;
  const last = index === count - 1;
  const times = [first ? 0 : start - fade, start + fade, end - fade, last ? 1 : end + fade];
  const opacity = useTransform(progress, times, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, times, [first ? 0 : 12, 0, 0, last ? 0 : -12]);
  const scale = useTransform(progress, [times[0], times[3]], [1.04, 1]);
  const { title, qualifier, desc } = area[locale];

  return (
    <>
      <motion.div aria-hidden="true" className="absolute inset-0" style={{ opacity, scale }}>
        <div
          className="absolute inset-0 bg-cover bg-[position:22%_center] md:bg-center"
          style={{ backgroundImage: `url("${area.image}")` }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/65 via-black/25 to-black/10" />
        <div className="absolute inset-0 bg-black/10" />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-10 flex items-center">
        <div className="mx-auto flex w-full max-w-6xl justify-end px-6">
          <motion.div className={qualifier ? "w-full max-w-3xl text-right" : "w-full max-w-xl text-right"} style={{ opacity, y }}>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/70">
              {locale === "ko" ? "연구 중점 분야" : "Research focus"}
            </p>
            <h3 className="break-keep text-[clamp(1.5rem,5vw,1.875rem)] font-semibold leading-tight md:text-[clamp(2.625rem,4.7vw,3rem)]">
              {title}
              {qualifier && <>{" "}<span className="inline-block max-w-full">{qualifier}</span></>}
            </h3>
            <p className="ml-auto mt-4 max-w-xl break-keep text-sm text-white/80 md:text-base">{desc}</p>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default function FeatureScroll({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // Keep the original per-topic scroll distance (260vh across three topics).
  const height = `${100 + (260 / 3) * researchAreas.length}svh`;

  return (
    <section
      ref={ref}
      aria-label={locale === "ko" ? "연구 중점 분야" : "Research focus"}
      className="relative bg-black"
      style={{ height }}
    >
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {researchAreas.map((area, index) => (
          <Scene key={area.image} area={area} locale={locale} index={index} progress={scrollYProgress} />
        ))}

        <div aria-hidden="true" className="absolute inset-x-0 bottom-10 z-20 px-8">
          <div className="h-px w-full bg-white/15">
            <motion.div className="h-px bg-white/45" style={{ width }} />
          </div>
        </div>
      </div>
    </section>
  );
}
