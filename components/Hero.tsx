"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Button from "@/components/Button";
import { LineReveal, RotatingWord } from "@/components/motion";
import NetworkCanvas from "@/components/NetworkCanvas";
import { captionFor, img, photoByKey } from "@/lib/site";

const showcase = [
  { src: "signages-03", fallback: "Facade signage – ACP with box letters", h: "h-[300px] sm:h-[360px] lg:h-[460px]", speed: 40, cls: "lg:mt-24" },
  { src: "exhibitions-08", fallback: "Exhibitions", h: "h-[300px] sm:h-[420px] lg:h-[560px]", speed: -50, cls: "" },
  { src: "wall-painting-13", fallback: "High-rise wall painting", h: "h-[300px] sm:h-[340px] lg:h-[420px]", speed: 70, cls: "lg:mt-40" },
];

function ShowcaseCard({ src, fallback, h, speed, cls, i }: (typeof showcase)[number] & { i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [speed, -speed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.12, 1, 1.06]);
  const p = photoByKey(src);
  const label = p ? captionFor(p) : fallback;
  return (
    <motion.figure
      ref={ref}
      style={{ y, animationDelay: `${0.25 + i * 0.12}s`, animationDuration: "0.9s" }}
      className={`clip-in group relative shrink-0 snap-center overflow-hidden rounded-[28px] bg-panel ring-1 ring-white/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)] ${h} ${cls} w-[78vw] sm:w-[46vw] lg:w-auto`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <motion.img style={{ scale }} src={img(src)} srcSet={`${img(src, "sm")} 720w, ${img(src)} 1600w`} sizes="(min-width:1024px) 40vw, 80vw" width={1600} height={1200} alt={label} className="h-full w-full object-cover" loading={i === 1 ? "eager" : "lazy"} fetchPriority={i === 1 ? "high" : "auto"} />
      <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-navy/75 px-4 py-3 text-sm text-white backdrop-blur-md">
        {label}
      </figcaption>
    </motion.figure>
  );
}

export default function Hero() {
  return (
    <section className="on-dark aurora relative mx-2 mt-2 overflow-hidden rounded-[28px] bg-night pb-12 sm:mx-4 sm:mt-3 sm:rounded-[40px] sm:pb-16">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <NetworkCanvas />
      {/* Oversized outline type, purely decorative */}
      <p className="outline-type pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[18vw] font-extrabold leading-none tracking-tight lg:-bottom-10" aria-hidden="true">ALPHABETS</p>
      <div className="relative mx-auto max-w-[1240px] px-5 pt-8 sm:px-6 sm:pt-16">
        <p
          className="fade-in-up inline-flex items-center gap-2.5 rounded-2xl border border-line bg-panel/60 px-3.5 py-1.5 text-[12.5px] leading-snug text-mute backdrop-blur sm:rounded-full sm:px-4 sm:text-sm"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sun opacity-60" /><span className="relative h-2 w-2 rounded-full bg-sun" /></span>
          <span><strong className="font-semibold text-ink">The Brand Architect</strong> · Retail · OOH · Activations · Rural</span>
        </p>

        <div className="mt-6 grid gap-8 sm:mt-7 sm:gap-10 lg:grid-cols-[1fr_340px] lg:items-end">
          <h1 className="font-display text-[clamp(38px,12.2vw,58px)] font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-[clamp(58px,8vw,112px)] sm:leading-[0.93]">
            <LineReveal
              lines={[
                <>We turn</>,
                <RotatingWord key="w" wordClassName="text-gradient pb-[0.08em]" words={["shop fronts", "store aisles", "exhibitions", "highway walls", "dealer meets"]} />,
                <>into brand</>,
                <><span className="text-gradient">stories.</span></>,
              ]}
            />
          </h1>
          <div className="fade-in-up lg:pb-4" style={{ animationDelay: "0.6s" }}>
            <p className="text-[16px] leading-relaxed text-mute sm:text-[17px]">
              Retail design, signages, in-store branding, fixtures, exhibitions and wall painting, designed, fabricated and executed by one team, anywhere in India.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/contact/" className="justify-center">Start a project</Button>
              <Button href="/our-work/" variant="ghost" className="justify-center">See our work</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Layered project imagery with scroll parallax; swipeable row on mobile */}
      <div className="relative mx-auto mt-10 max-w-[1400px] px-4 sm:mt-14 sm:px-6">
        <div className="no-bar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-[1fr_1.25fr_1fr] lg:items-start lg:gap-6 lg:overflow-visible lg:px-0">
          {showcase.map((s, i) => <ShowcaseCard key={s.src} {...s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
