import Link from "next/link";
import { company } from "@/lib/site";

/**
 * Official AMS logo, used identically in the header and footer.
 * The wordmark is the original artwork with its violet field separated out into
 * an exact transparent PNG (recomposing it on #4322b4 reproduces the supplied file).
 * The field itself is drawn in CSS in the logo's own violet, so it stays crisp at
 * any size and its padding is tight and even. No filters or recolouring.
 */
export default function Logo({ compact = false, className = "", animate = false }: { compact?: boolean; className?: string; animate?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${company.name}, home`}
      className={`logo-plate group relative isolate inline-flex overflow-hidden shrink-0 items-center justify-center rounded-[14px] bg-[#4322b4] transition-[height,padding,box-shadow,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-px ${compact ? "h-12 px-4" : "h-14 px-5 sm:h-16 sm:px-6"} ${animate ? "logo-in" : ""} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/wordmark-white.png"
        alt={company.name}
        width={381}
        height={72}
        draggable={false}
        className={`relative z-10 w-auto select-none transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${compact ? "h-[28px]" : "h-[32px] sm:h-[38px]"}`}
      />
    </Link>
  );
}
