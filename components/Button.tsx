import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = { href: string; children: React.ReactNode; variant?: "primary" | "ghost" | "light"; className?: string; external?: boolean };

/** Pill button: colour sweeps in from the left on hover, arrow nudges up-right. */
export default function Button({ href, children, variant = "primary", className = "", external }: Props) {
  const base = "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 font-semibold transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sun/40";
  const styles = {
    primary: "bg-gradient-to-r from-violet to-[#9a68ee] text-white shadow-[0_12px_28px_-12px_rgba(118,88,232,.85)]",
    ghost: "border border-line bg-night/0 text-ink hover:border-violet",
    light: "border border-white/40 text-white hover:border-white",
  }[variant];
  const sweep = variant === "primary" ? "bg-indigo" : variant === "ghost" ? "bg-soft/60" : "bg-white/10";
  const inner = (
    <>
      <span className={`absolute inset-0 -translate-x-[101%] ${sweep} transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-0`} aria-hidden="true" />
      <span className="relative">{children}</span>
      <ArrowUpRight size={18} strokeWidth={2.2} className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </>
  );
  return external ? (
    <a href={href} className={`${base} ${styles} ${className}`}>{inner}</a>
  ) : (
    <Link href={href} className={`${base} ${styles} ${className}`}>{inner}</Link>
  );
}
