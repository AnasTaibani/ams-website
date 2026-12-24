"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { img, services } from "@/lib/site";
import { iconFor } from "@/components/icons";
import { Stagger, StaggerItem, ease } from "@/components/motion";

/** Numbered services index; hovering or focusing a row swaps the preview photo. */
export default function ServiceList() {
  const [active, setActive] = useState(0);
  const s = services[active];
  const Icon = iconFor(s.id);
  return (
    <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr]">
      <Stagger as="ol" className="border-t border-line" gap={0.05}>
        {services.map((sv, i) => {
          const I = iconFor(sv.id);
          const on = active === i;
          return (
            <StaggerItem as="li" key={sv.id} className="border-b border-line">
              <Link href={`/services/#${sv.id}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="group relative flex items-center gap-4 py-5 sm:gap-6 sm:py-6">
                <span className={`absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-violet/15 to-transparent transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? "scale-x-100" : "scale-x-0"}`} aria-hidden="true" />
                <span className={`relative w-7 font-display text-sm font-bold transition-colors ${on ? "text-sun" : "text-mute"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className={`relative hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors sm:inline-flex ${on ? "border-sun/60 text-sun" : "border-line text-mute"}`}><I size={19} strokeWidth={1.8} /></span>
                <span className="relative flex-1">
                  <span className={`block font-display text-[19px] font-bold leading-tight transition-[color,transform] duration-500 sm:text-[26px] ${on ? "translate-x-1 text-ink" : "text-ink/60 group-hover:text-ink"}`}>{sv.title}</span>
                  <span className="mt-1 block text-sm text-mute">{sv.line}</span>
                  {sv.subs.length > 0 && (
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {sv.subs.map((x) => (
                        <span key={x.title} className={`rounded-full border px-2.5 py-1 text-[12px] font-medium transition-colors ${on ? "border-violet/30 bg-soft text-indigo" : "border-line text-mute"}`}>{x.title}</span>
                      ))}
                    </span>
                  )}
                </span>
                <span className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${on ? "border-sun bg-sun text-night" : "border-line text-mute"}`} aria-hidden="true"><ArrowUpRight size={18} /></span>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>

      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[28px] bg-panel">
          <AnimatePresence initial={false}>
            <motion.img
              key={s.id}
              src={img(s.photo)}
              alt={s.photoAlt}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/70 to-transparent p-7 pt-24">
            <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-sun text-night"><Icon size={20} /></span>
            <p className="font-display text-[24px] font-bold">{s.title}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-mute">{s.body}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
