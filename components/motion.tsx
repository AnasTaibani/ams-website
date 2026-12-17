"use client";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionProps } from "motion/react";
import { useEffect, useRef, useState } from "react";

export const ease = [0.22, 1, 0.36, 1] as const; // smooth "expo-out" used site-wide

/** Fade + rise when scrolled into view. */
export function FadeUp({ children, className = "", delay = 0, y = 28, as = "div" }: { children: React.ReactNode; className?: string; delay?: number; y?: number; as?: "div" | "li" | "section" | "p" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -60px 0px" }} transition={{ duration: 0.8, ease, delay }}>
      {children}
    </M>
  );
}

/** Children animate in one after another. Wrap items in <StaggerItem>. */
export function Stagger({ children, className = "", gap = 0.08, as = "div" }: { children: React.ReactNode; className?: string; gap?: number; as?: "div" | "ul" | "ol" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -60px 0px" }} variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}>
      {children}
    </M>
  );
}
export function StaggerItem({ children, className = "", as = "div", ...rest }: { children: React.ReactNode; className?: string; as?: "div" | "li" } & MotionProps) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }} {...rest}>
      {children}
    </M>
  );
}

/** Headline whose lines slide up from behind a mask, one after another. */
export function LineReveal({ lines, className = "", delay = 0.1 }: { lines: React.ReactNode[]; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          {/* CSS animation: visible at first paint, no wait for hydration */}
          <span className="line-rise" style={{ animationDelay: `${delay + i * 0.12}s` }}>{l}</span>
        </span>
      ))}
    </span>
  );
}

/** Image that unveils with a clip-path wipe and settles from a slight zoom. */
export function RevealImage({ src, alt, className = "", imgClassName = "", width, height, delay = 0, eager = false }: { src: string; alt: string; className?: string; imgClassName?: string; width?: number; height?: number; delay?: number; eager?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { if (ref.current?.complete) setLoaded(true); }, []);
  return (
    <motion.div
      className={`relative overflow-hidden bg-panel ${className}`}
      initial={{ clipPath: "inset(12% 12% 12% 12% round 24px)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] ${loaded ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"} ${imgClassName}`}
      />
    </motion.div>
  );
}

/** Moves its child vertically as the page scrolls past (subtle parallax). */
export function Parallax({ children, className = "", amount = 60 }: { children: React.ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [amount, -amount]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full">{children}</motion.div>
    </div>
  );
}

/** Animated number that counts up once visible. */
export function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setV(to); return; }
    const c = animate(mv, to, { duration: 1.8, ease, onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to, reduce, mv]);
  return <span ref={ref} className="tabular-nums">{prefix}{v.toLocaleString("en-IN")}{suffix}</span>;
}

/** Cycling word with a soft slide-and-blur swap. */
export function RotatingWord({ words, interval = 2400, className = "", wordClassName = "" }: { words: string[]; interval?: number; className?: string; wordClassName?: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval, reduce]);
  return (
    <span className={`relative inline-grid whitespace-nowrap ${className}`} aria-live="polite">
      {/* reserve width of the longest word so the line doesn't jump */}
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">{words.reduce((a, b) => (b.length > a.length ? b : a))}</span>
      <motion.span
        key={i}
        className={`col-start-1 row-start-1 ${wordClassName}`}
        initial={{ y: "45%", opacity: 0, filter: "blur(8px)" }}
        animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6, ease }}
      >
        {words[i]}
      </motion.span>
    </span>
  );
}
