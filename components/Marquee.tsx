import { clients } from "@/lib/site";

/** Infinite scrolling strip of client logos (pauses on hover). */
export function LogoMarquee() {
  const row = [...clients, ...clients];
  return (
    <div className="marquee-wrap fade-edges overflow-hidden" aria-label="Our clients">
      <ul className="marquee gap-4" style={{ ["--speed" as string]: "45s" }}>
        {row.map((c, i) => (
          <li key={i} aria-hidden={i >= clients.length} className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl bg-white px-5 transition-transform duration-500 hover:-translate-y-1 sm:h-24 sm:w-48">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/clients/${c.src}.webp`} alt={i < clients.length ? c.name : ""} width={c.w} height={c.h} className="max-h-[60%] w-auto max-w-[85%] object-contain" loading="lazy" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Scrolling ticker of keywords separated by ✦. */
export function Ticker({ words, reverse = false, className = "" }: { words: string[]; reverse?: boolean; className?: string }) {
  const row = [...words, ...words];
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className={`marquee ${reverse ? "reverse" : ""}`} style={{ ["--speed" as string]: "60s" }}>
        {row.map((w, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6">{w}</span>
            <span className="text-sun">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
