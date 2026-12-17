"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { company } from "@/lib/site";

/** Small "Copy" button for the email address: a fallback for visitors whose computer has no mail app set up for mailto links. */
export function CopyEmail({ className = "" }: { className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try { await navigator.clipboard.writeText(company.email); setDone(true); setTimeout(() => setDone(false), 2200); } catch {}
      }}
      aria-label={done ? "Email address copied" : `Copy email address ${company.email}`}
      className={`inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 text-xs font-semibold text-mute transition hover:border-sun hover:text-sun ${className}`}
    >
      {done ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-live="polite">{done ? "Copied" : "Copy"}</span>
    </button>
  );
}
