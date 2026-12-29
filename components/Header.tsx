"use client";
import Link from "next/link";
import Logo from "@/components/Logo";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { company, nav } from "@/lib/site";
import { ease } from "@/components/motion";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const current = nav.find((n) => active(n.href))?.href ?? null;

  useEffect(() => {
    // Ignore scroll changes while the menu has the page locked, so the header height doesn't jump.
    const on = () => { if (document.body.style.position !== "fixed") setScrolled(window.scrollY > 24); };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  // Lock page scroll while the menu is open (position:fixed also works on iOS Safari), restore position on close.
  useEffect(() => {
    if (!open) return;
    const y = window.scrollY;
    const b = document.body.style;
    const prev = { position: b.position, top: b.top, width: b.width, overflow: b.overflow };
    Object.assign(b, { position: "fixed", top: `-${y}px`, width: "100%", overflow: "hidden" });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      Object.assign(b, prev);
      window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    // No transform/backdrop-filter while the menu is open: either would trap the fixed overlay inside the header.
    <header
      className={`on-light header-in sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${open ? "border-b border-line bg-white" : scrolled ? "border-b border-line/80 bg-white/90 shadow-[0_8px_30px_-12px_rgba(13,16,35,.18)] backdrop-blur-xl" : "border-b border-line/60 bg-white"}`}
    >
      <div className={`mx-auto flex max-w-[1240px] items-center gap-6 px-4 transition-[height] duration-500 sm:px-6 ${scrolled ? "h-16" : "h-20 sm:h-24"}`}>
        <Logo compact={scrolled} animate className="relative z-10" />

        <nav aria-label="Main" className="ml-auto hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
          {nav.map((n) => {
            const on = (hover ?? current) === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                onMouseEnter={() => setHover(n.href)}
                aria-current={active(n.href) ? "page" : undefined}
                className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-semibold xl:px-4 tracking-[-0.01em] transition-colors ${active(n.href) ? "text-sun" : on ? "text-ink" : "text-ink/75"}`}
              >
                {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-soft" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                {active(n.href) && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-violet" />}
                <span className="relative">{n.label}</span>
              </Link>
            );
          })}
        </nav>

        <a href={company.phoneHref} className="ml-auto hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink/80 transition hover:border-violet hover:text-violet sm:inline-flex lg:ml-2 lg:hidden xl:inline-flex" aria-label={`Call ${company.phone}`}>
          <Phone size={17} />
        </a>
        <Link href="/contact/" className="group hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-violet to-[#9b6cf0] px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(118,88,232,.8)] transition hover:shadow-[0_14px_30px_-10px_rgba(118,88,232,.9)] sm:inline-flex">
          Get a quote <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>

        <button
          type="button"
          className={`relative z-10 ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-300 sm:ml-0 lg:hidden ${open ? "bg-soft text-indigo" : "border border-line text-ink"}`}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={open ? "x" : "m"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25, ease } }}
            transition={{ duration: 0.35, ease }}
            className="fixed inset-x-0 top-0 -z-0 flex h-[100dvh] flex-col overflow-y-auto overscroll-contain bg-white lg:hidden"
          >
            {/* soft lavender wash so the panel isn't flat white */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-soft/70 to-transparent" aria-hidden="true" />
            <div className="relative flex min-h-full flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[84px] sm:px-6">
              <motion.ul
                initial="h"
                animate="s"
                exit="h"
                variants={{ h: { transition: { staggerChildren: 0.03, staggerDirection: -1 } }, s: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } } }}
                className="mt-2"
              >
                {nav.map((n) => {
                  const on = active(n.href);
                  return (
                    <motion.li key={n.href} variants={{ h: { opacity: 0, y: 14 }, s: { opacity: 1, y: 0, transition: { duration: 0.45, ease } } }} className="border-b border-line/70 last:border-b-0">
                      <Link
                        href={n.href}
                        onClick={() => setOpen(false)}
                        aria-current={on ? "page" : undefined}
                        className={`group flex min-h-[54px] items-center justify-between gap-4 py-2 text-[21px] font-semibold leading-none tracking-[-0.02em] transition-colors ${on ? "text-violet" : "text-ink active:text-violet"}`}
                      >
                        <span className="flex items-center gap-3">
                          {n.label}
                          {on && <span className="h-1.5 w-1.5 rounded-full bg-violet" aria-hidden="true" />}
                        </span>
                        <ArrowUpRight size={17} strokeWidth={2} className={`shrink-0 transition-all duration-300 ${on ? "text-violet" : "text-mute/60 group-hover:text-violet"}`} aria-hidden="true" />
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.3, duration: 0.45, ease } }} exit={{ opacity: 0 }} className="mt-auto space-y-3 pt-10">
                <Link href="/contact/" onClick={() => setOpen(false)} className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-[#9a68ee] text-[15px] font-semibold text-white shadow-[0_14px_30px_-14px_rgba(118,88,232,.9)]">Get a quote <ArrowUpRight size={18} /></Link>
                <a href={company.phoneHref} className="flex h-[52px] w-full items-center justify-center gap-2 rounded-full border border-line bg-white text-[15px] font-semibold text-ink"><Phone size={17} /> {company.phone}</a>
                <p className="pt-2 text-center text-[13px] text-mute">{company.email}</p>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
