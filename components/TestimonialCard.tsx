import type { Testimonial } from "@/lib/site";

/** Large editorial quote mark, drawn as SVG so it stays crisp at any size. */
function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="qm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D28AF5" />
          <stop offset="1" stopColor="#7658E8" />
        </linearGradient>
      </defs>
      <path fill="url(#qm)" d="M0 36V21.6C0 9.9 6.3 2.7 18.2 0l2 4.9C13.4 7 10.3 11 9.9 16.6H19V36H0Zm27 0V21.6C27 9.9 33.3 2.7 45.2 0l2 4.9C40.4 7 37.3 11 36.9 16.6H46V36H27Z" />
    </svg>
  );
}

/**
 * One client testimonial, shown in full (never truncated).
 * `dark` gives the second card a deep-indigo treatment so the two read as distinct.
 */
export default function TestimonialCard({ t, dark = false, active = false }: { t: Testimonial; dark?: boolean; active?: boolean }) {
  return (
    <figure
      className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5 sm:p-10 ${
        dark
          ? "on-dark border-[3px] border-indigo bg-gradient-to-b from-indigo via-[#231d52] to-navy shadow-[0_30px_70px_-35px_rgba(13,16,35,.9)] hover:shadow-[0_40px_80px_-35px_rgba(118,88,232,.65)]"
          : "on-light border-[3px] border-white bg-gradient-to-b from-[#f7f3fe] via-[#f1ebfc] to-soft shadow-[0_30px_70px_-40px_rgba(32,27,70,.45)] hover:shadow-[0_40px_80px_-38px_rgba(118,88,232,.55)]"
      } ${active ? (dark ? "-translate-y-1.5 ring-2 ring-lavender/60" : "-translate-y-1.5 ring-2 ring-violet/40") : ""}`}
    >
      {/* fine woven grid texture, as in the reference */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${dark ? "rgba(210,138,245,.07)" : "rgba(118,88,232,.08)"} 1px, transparent 1px), linear-gradient(to bottom, ${dark ? "rgba(210,138,245,.07)" : "rgba(118,88,232,.08)"} 1px, transparent 1px)`,
          backgroundSize: "6px 6px",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,.9) 0%, rgba(0,0,0,.25) 45%, transparent 75%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,.9) 0%, rgba(0,0,0,.25) 45%, transparent 75%)",
        }}
      />
      {/* soft lavender glow, brightens on hover */}
      <span className={`pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl transition-opacity duration-700 ${dark ? "bg-violet/35 opacity-70 group-hover:opacity-100" : "bg-lavender/25 opacity-60 group-hover:opacity-100"}`} aria-hidden="true" />

      <div className="relative flex min-h-16 items-start justify-between gap-4 sm:min-h-[72px]">
        <QuoteMark className="h-9 w-12 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-11 sm:w-[60px]" />
        {t.logo && (
          <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5 shadow-[0_8px_20px_-12px_rgba(13,16,35,.5)] ring-1 ring-black/5 sm:h-[72px] sm:w-[72px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={t.logo.url} alt={t.logo.alt || t.company} width={t.logo.w || undefined} height={t.logo.h || undefined} loading="lazy" className="max-h-full max-w-full object-contain" />
          </span>
        )}
      </div>

      <blockquote className="relative mt-7 flex-1">
        <p className={`text-[16.5px] leading-[1.8] sm:text-[17.5px] ${dark ? "text-white/90" : "text-ink/85"}`}>{t.quote}</p>
      </blockquote>

      <figcaption className={`relative mt-9 flex items-center gap-4 border-t pt-6 ${dark ? "border-white/10" : "border-violet/15"}`}>
        <span className="h-10 w-1 shrink-0 rounded-full bg-gradient-to-b from-lavender to-violet" aria-hidden="true" />
        <span>
          <span className="block text-[17px] font-bold tracking-[-0.01em] text-ink">{t.name}</span>
          {t.role && <span className="mt-0.5 block text-[14px] text-mute">{t.role}</span>}
          <span className="mt-0.5 block text-[14px] font-semibold text-sun">{t.company}</span>
        </span>
      </figcaption>
    </figure>
  );
}
