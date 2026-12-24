"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useCallback, useId, useRef, useState } from "react";
import type { Testimonial } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Render the quote exactly as written, colouring the given phrases (styling only, wording untouched). */
function Highlighted({ text, phrases = [] }: { text: string; phrases?: string[] }) {
  const found = phrases.filter((p) => p && text.includes(p));
  if (!found.length) return <>{text}</>;
  const re = new RegExp(`(${found.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return (
    <>
      {text.split(re).map((part, i) =>
        found.includes(part) ? (
          <mark key={i} className="text-gradient bg-transparent font-semibold">{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function ClientLogo({ t, size = "lg" }: { t: Testimonial; size?: "lg" | "sm" }) {
  if (!t.logo) return null;
  const wide = t.logo.w > t.logo.h * 1.6;
  // Shown no larger than the file's own pixel size, so it never looks soft.
  const box = size === "lg" ? (wide ? "h-[76px] px-5" : "h-[96px] w-[96px] p-2") : wide ? "h-12 px-3" : "h-12 w-12 p-1";
  return (
    <span className={`inline-flex items-center justify-center rounded-2xl bg-white shadow-[0_14px_30px_-16px_rgba(0,0,0,.6)] ring-1 ring-black/5 ${box}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={t.logo.url}
        alt={t.logo.alt || t.company}
        width={t.logo.w || undefined}
        height={t.logo.h || undefined}
        loading="lazy"
        className="max-h-full w-auto object-contain"
        style={{ maxWidth: t.logo.w ? Math.min(t.logo.w, size === "lg" ? 170 : 110) : undefined }}
      />
    </span>
  );
}

/**
 * Spotlight carousel: one testimonial at a time in large editorial type, with the client's
 * logo, name, role and company. Every testimonial is always in the page (stacked in one grid
 * cell, so the panel keeps the height of the longest and nothing jumps); only the active one
 * is visible. Arrows, the company tabs and the keyboard switch between them. No autoplay,
 * because the quotes are long and people need time to read them.
 */
export default function TestimonialSpotlight({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const reduce = useReducedMotion();
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = items.length;
  const go = useCallback((next: number, d: number) => { setDir(d); setI(((next % n) + n) % n); }, [n]);
  if (!n) return null;
  const t = items[i];

  const onTabKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = e.key === "ArrowRight" ? (i + 1) % n : (i - 1 + n) % n;
    go(next, e.key === "ArrowRight" ? 1 : -1);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-roledescription="carousel" aria-label="Client testimonials" className="on-dark relative overflow-hidden rounded-[28px] bg-night sm:rounded-[36px]">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violet/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-[28rem] w-[28rem] rounded-full bg-lavender/15 blur-3xl" aria-hidden="true" />

      <div className="relative grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Who said it */}
        <div className="flex flex-col border-b border-white/10 p-6 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
          <div className="grid">
            {items.map((x, k) => (
              <motion.div
                key={x.name}
                aria-hidden={k !== i}
                initial={false}
                animate={{ opacity: k === i ? 1 : 0, y: k === i || reduce ? 0 : 10 }}
                transition={{ duration: reduce ? 0 : 0.45, ease: EASE, delay: k === i && !reduce ? 0.08 : 0 }}
                className={`col-start-1 row-start-1 ${k === i ? "" : "pointer-events-none invisible"}`}
                style={{ visibility: k === i ? "visible" : "hidden" }}
              >
                <ClientLogo t={x} />
                <p className="mt-8 text-[13px] font-semibold uppercase tracking-[0.16em] text-lavender">{x.company}</p>
                <p className="mt-3 text-[26px] font-bold leading-tight tracking-[-0.02em] text-white sm:text-[30px]">{x.name}</p>
                {x.role && <p className="mt-1.5 text-[15px] text-mute">{x.role}</p>}
              </motion.div>
            ))}
          </div>

          {/* Controls */}
          <div className="mt-10 lg:mt-auto lg:pt-12">
            <div role="tablist" aria-label="Choose a testimonial" className="flex flex-wrap gap-2" onKeyDown={onTabKey}>
              {items.map((x, k) => (
                <button
                  key={x.name}
                  ref={(el) => { tabs.current[k] = el; }}
                  role="tab"
                  id={`${uid}-tab-${k}`}
                  aria-selected={k === i}
                  aria-controls={`${uid}-panel`}
                  tabIndex={k === i ? 0 : -1}
                  onClick={() => go(k, k > i ? 1 : -1)}
                  className={`relative min-h-11 rounded-full border px-4 text-[13.5px] font-semibold transition-colors ${k === i ? "border-transparent text-navy" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"}`}
                >
                  {k === i && <motion.span layoutId={`${uid}-pill`} className="absolute inset-0 rounded-full bg-lavender" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{x.company}</span>
                </button>
              ))}
            </div>
            {n > 1 && (
              <div className="mt-6 flex items-center gap-3">
                <button type="button" onClick={() => go(i - 1, -1)} aria-label="Previous testimonial" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-lavender hover:bg-white/5">
                  <ArrowLeft size={19} />
                </button>
                <button type="button" onClick={() => go(i + 1, 1)} aria-label="Next testimonial" className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-violet to-[#9a68ee] text-white shadow-[0_12px_28px_-12px_rgba(118,88,232,.9)] transition hover:brightness-110">
                  <ArrowRight size={19} />
                </button>
                <p className="ml-2 font-display text-sm font-semibold tabular-nums text-mute" aria-live="polite">
                  <span className="text-white">{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
                  <span className="sr-only">: {t.name}, {t.company}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* What they said */}
        <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${i}`} className="relative p-6 sm:p-10 lg:p-14">
          <svg viewBox="0 0 48 36" aria-hidden="true" className="h-10 w-14 sm:h-12 sm:w-16">
            <defs><linearGradient id={`${uid}-qg`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D28AF5" /><stop offset="1" stopColor="#7658E8" /></linearGradient></defs>
            <path fill={`url(#${uid}-qg)`} d="M0 36V21.6C0 9.9 6.3 2.7 18.2 0l2 4.9C13.4 7 10.3 11 9.9 16.6H19V36H0Zm27 0V21.6C27 9.9 33.3 2.7 45.2 0l2 4.9C40.4 7 37.3 11 36.9 16.6H46V36H27Z" />
          </svg>
          <div className="mt-6 grid sm:mt-8">
            {items.map((x, k) => (
              <motion.blockquote
                key={x.name}
                aria-hidden={k !== i}
                initial={false}
                animate={{ opacity: k === i ? 1 : 0, x: k === i || reduce ? 0 : dir * -24 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                className="col-start-1 row-start-1"
                style={{ visibility: k === i ? "visible" : "hidden" }}
              >
                <p className="text-[18px] font-medium leading-[1.7] tracking-[-0.01em] text-white/90 sm:text-[21px] lg:text-[22.5px]">
                  <Highlighted text={x.quote} phrases={x.highlights} />
                </p>
                <footer className="mt-8 flex items-center gap-3 text-[15px] text-mute">
                  <span className="h-px w-10 bg-gradient-to-r from-lavender to-violet" aria-hidden="true" />
                  <cite className="not-italic">
                    <span className="font-semibold text-white">{x.name}</span>, {x.role ? `${x.role}, ` : ""}{x.company}
                  </cite>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
