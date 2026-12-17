"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import { ease } from "@/components/motion";

/** Accordion with animated height; one answer open at a time. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-line">
      {faqs.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className="border-b border-line">
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`faq-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left font-sans text-[18px] font-semibold tracking-normal transition-colors hover:text-sun">
                {f.q}
                <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.35, ease }} className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${on ? "border-sun bg-sun text-night" : "border-line text-sun"}`} aria-hidden="true">
                  <Plus size={18} />
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-q-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-mute">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
