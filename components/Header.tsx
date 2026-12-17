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
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    // No transform/backdrop-filter while the menu is open: either would trap the fixed overlay inside the header.
    <header
      className={`on-light header-in sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${open ? "border-b border-line bg-white" : scrolled ? "border-b border-line/80 bg-white/90 shadow-[0_8px_30px_-12px_rgba(13,16,35,.18)] backdrop-blur-xl" : "border-b border-line/60 bg-white"}`}
    >
      <div className={`mx-auto flex max-w-[1240px] items-center gap-6 px-4 transition-[height] duration-500 sm:px-6 ${scrolled ? "h-16" : "h-20"}`}>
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
                className={`relative rounded-full px-4 py-2 text-[15px] font-semibold tracking-[-0.01em] transition-colors ${active(n.href) ? "text-sun" : on ? "text-ink" : "text-ink/75"}`}
              >
                {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-soft" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                {active(n.href) && <motion.span layoutId="nav-dot" className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-violet" />}
                <span className="relative">{n.label}</span>
              </Link>
            );
          })}
        </nav>

        <a href={company.phoneHref} className="ml-auto hidden h-10 w-10 items-center justify-center rounded-full border border-line text-ink/80 transition hover:border-violet hover:text-violet sm:inline-flex lg:ml-2" aria-label={`Call ${company.phone}`}>
          <Phone size={17} />
        </a>
        <Link href="/contact/" className="group hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-violet to-[#9b6cf0] px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(118,88,232,.8)] transition hover:shadow-[0_14px_30px_-10px_rgba(118,88,232,.9)] sm:inline-flex">
          Get a quote <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>

        <button
          type="button"
          className="relative z-10 ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-line sm:ml-0 lg:hidden"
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
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease }}
            className="fixed inset-x-0 bottom-0 top-0 -z-0 flex flex-col bg-white px-6 pb-10 pt-28 lg:hidden"
          >
            <motion.ul initial="h" animate="s" variants={{ h: {}, s: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }} className="space-y-1">
              {nav.map((n, i) => (
                <motion.li key={n.href} variants={{ h: { opacity: 0, y: 24 }, s: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}>
                  <Link href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined} className={`flex items-baseline gap-4 py-2.5 font-display text-[34px] font-bold ${active(n.href) ? "text-violet" : "text-ink"}`}>
                    <span className="text-sm font-semibold text-mute">0{i + 1}</span>
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} className="mt-auto space-y-3">
              <Link href="/contact/" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-violet py-4 font-semibold text-white">Get a quote <ArrowUpRight size={18} /></Link>
              <a href={company.phoneHref} className="flex items-center justify-center gap-2 rounded-full border border-line py-4 font-semibold"><Phone size={17} /> {company.phone}</a>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
