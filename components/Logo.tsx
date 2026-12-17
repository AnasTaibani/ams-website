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
      className={`logo-plate group inline-flex shrink-0 items-center justify-center rounded-[11px] bg-[#4322b4] transition-[height,padding,box-shadow,transform] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-px ${compact ? "h-10 px-3.5" : "h-11 px-4 sm:h-12 sm:px-[18px]"} ${animate ? "logo-in" : ""} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/wordmark-white.png"
        alt={company.name}
        width={381}
        height={72}
        draggable={false}
        className={`w-auto select-none transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${compact ? "h-[22px]" : "h-[24px] sm:h-[26px]"}`}
      />
    </Link>
  );
}
