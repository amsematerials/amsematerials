import Image from "next/image";
import Section from "./Section";

export default function IntroSection({
  title,
  image,
  imageAlt = "",
  align,
  divider = false,
  children,
}: {
  title: string;
  image: string;
  imageAlt?: string;
  align: "left" | "right";
  divider?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Section light align={align} divider={divider}>
      <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="mb-6 text-2xl font-semibold leading-tight break-keep text-balance md:text-4xl">
            {title}
          </h2>
          <p className="text-base text-white/70 leading-relaxed break-keep text-pretty md:text-lg">
           {children}
          </p>
        </div>
        <div className={`relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-white/5 ${align === "right" ? "md:order-first" : ""}`}>
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1152px) 524px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
