"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { captionFor, categories, chapters, catLabel, img, photos, type CatKey, type Photo } from "@/lib/site";
import { ease } from "@/components/motion";

type Cat = CatKey | "all";

/** Photos of one category, lead image first. */
function chapterPhotos(k: CatKey) {
  const list = photos.filter((p) => p.cat === k);
  const lead = list.find((p) => p.src === chapters[k].lead) ?? list[0];
  return [lead, ...list.filter((p) => p !== lead)];
}

/** One portfolio tile: shown at its natural proportions (never cropped), wipes in on scroll. */
function Tile({ p, onOpen, size = "sm", priority = false }: { p: Photo; onOpen: () => void; size?: "sm" | "lg"; priority?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { if (ref.current?.complete) setLoaded(true); }, []);
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      aria-label={`Open: ${captionFor(p)}`}
      initial={priority ? false : { clipPath: "inset(14% 0% 0% 0% round 22px)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 22px)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 1, ease }}
      className="group relative block w-full overflow-hidden rounded-[22px] bg-off text-left ring-1 ring-line"
      style={{ aspectRatio: `${p.w} / ${p.h}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={img(p.src, size)}
        srcSet={size === "lg" ? `${img(p.src, "sm")} 720w, ${img(p.src)} 1600w` : undefined}
        sizes={size === "lg" ? "(min-width:1024px) 60vw, 92vw" : undefined}
        fetchPriority={priority ? "high" : "auto"}
        alt={captionFor(p)}
        width={p.w}
        height={p.h}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-contain transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.045] ${loaded ? "opacity-100" : "opacity-0"}`}
      />
      {!loaded && <span className="absolute inset-0 animate-pulse bg-panel-2" aria-hidden="true" />}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-indigo/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-lavender">{catLabel(p.cat)}</span>
          <span className="mt-1 block text-sm font-medium leading-snug text-white">{captionFor(p)}</span>
        </span>
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lavender text-navy"><Maximize2 size={15} /></span>
      </span>
    </motion.button>
  );
}

function Chapter({ k, n, flip, onOpen }: { k: CatKey; n: number; flip: boolean; onOpen: (p: Photo) => void }) {
  const [lead, ...rest] = chapterPhotos(k);
  return (
    <section id={k} aria-labelledby={`h-${k}`} className="border-t border-line py-16 first:border-t-0 sm:py-24">
      <div className={`grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)] lg:gap-14 ${flip ? "lg:[&>*:first-child]:order-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,0.85fr)]" : ""}`}>
        <motion.header initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }} className="lg:sticky lg:top-40 lg:self-start">
          <p className="text-gradient font-display text-[64px] font-extrabold leading-none sm:text-[88px]" aria-hidden="true">{String(n).padStart(2, "0")}</p>
          <h2 id={`h-${k}`} className="mt-3 text-[30px] font-bold leading-[1.05] sm:text-[40px]">{catLabel(k)}</h2>
          <p className="mt-4 text-[16px] leading-relaxed text-mute">{chapters[k].intro}</p>
          <p className="mt-5 inline-flex rounded-full bg-soft px-3 py-1 text-sm font-medium text-indigo">{rest.length + 1} photographs</p>
        </motion.header>
        <div>
          <Tile p={lead} onOpen={() => onOpen(lead)} size="lg" priority={n === 1} />
          {rest.length > 0 && (
            <div className="mt-4 columns-2 gap-4 [&>*]:mb-4 md:columns-3">
              {rest.map((p) => <div key={p.src} className="break-inside-avoid"><Tile p={p} onOpen={() => onOpen(p)} /></div>)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Lightbox({ list, index, setIndex, onClose }: { list: Photo[]; index: number; setIndex: (i: number) => void; onClose: () => void }) {
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbs = useRef<HTMLDivElement>(null);
  const p = list[index];
  const go = useCallback((d: number) => { setDir(d); setIndex((index + d + list.length) % list.length); }, [index, list.length, setIndex]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [go, onClose]);
  useEffect(() => {
    thumbs.current?.querySelector<HTMLElement>(`[data-i="${index}"]`)?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    [1, -1].forEach((d) => { const n = list[(index + d + list.length) % list.length]; const im = new Image(); im.src = img(n.src); });
  }, [index, list]);

  const onDragEnd = (_: unknown, info: PanInfo) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1); };

  return (
    <motion.div role="dialog" aria-modal="true" aria-label="Project photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="on-dark fixed inset-0 z-[80] flex flex-col bg-night/95 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <p className="text-sm text-mute"><span className="font-semibold text-ink">{String(index + 1).padStart(2, "0")}</span> / {String(list.length).padStart(2, "0")}</p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close viewer" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:border-sun hover:text-sun"><X size={20} /></button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={onClose}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={p.src}
            src={img(p.src)}
            alt={captionFor(p)}
            custom={dir}
            variants={{ enter: (d: number) => ({ x: d * 80, opacity: 0, scale: 0.98 }), center: { x: 0, opacity: 1, scale: 1 }, exit: (d: number) => ({ x: d * -80, opacity: 0, scale: 0.98 }) }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={onDragEnd}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full cursor-grab touch-pan-y select-none rounded-xl object-contain shadow-2xl shadow-black/60 active:cursor-grabbing"
            draggable={false}
          />
        </AnimatePresence>
        {list.length > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }} className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-night/60 text-ink transition hover:border-sun hover:text-sun sm:inline-flex"><ChevronLeft size={22} /></button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }} className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-night/60 text-ink transition hover:border-sun hover:text-sun sm:inline-flex"><ChevronRight size={22} /></button>
          </>
        )}
      </div>

      <div className="px-4 pb-4 pt-4 sm:px-8">
        <AnimatePresence mode="wait">
          <motion.div key={p.src} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sun">{catLabel(p.cat)}</p>
            <p className="mt-1 text-[15px] text-ink sm:text-base">{captionFor(p)}</p>
          </motion.div>
        </AnimatePresence>
        <div ref={thumbs} className="no-bar mx-auto mt-4 flex max-w-5xl gap-2 overflow-x-auto pb-1">
          {list.map((t, i) => (
            <button key={t.src} data-i={i} type="button" onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }} aria-label={`Show photo ${i + 1}`} aria-current={i === index} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-all duration-300 ${i === index ? "ring-2 ring-sun" : "opacity-45 hover:opacity-100"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(t.src, "sm")} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [cat, setCat] = useState<Cat>("all");
  const [open, setOpen] = useState<number | null>(null);
  const shown = useMemo(() => (cat === "all" ? categories.map((c) => c.key) : [cat]), [cat]);
  const list = useMemo(() => shown.flatMap(chapterPhotos), [shown]); // lightbox order matches the page
  const openPhoto = (p: Photo) => setOpen(list.findIndex((x) => x.src === p.src));

  const pick = (c: Cat) => {
    setCat(c);
    document.getElementById("portfolio-top")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const chips: { key: Cat; label: string; n: number }[] = [
    { key: "all", label: "All work", n: photos.length },
    ...categories.map((c) => ({ key: c.key, label: c.label, n: photos.filter((p) => p.cat === c.key).length })),
  ];

  return (
    <>
      <div id="portfolio-top" className="on-light sticky top-16 z-30 -mx-4 border-b border-line bg-white/90 px-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
        <LayoutGroup>
          <div role="group" aria-label="Filter by category" className="no-bar mx-auto flex max-w-[1240px] gap-1 overflow-x-auto py-3">
            {chips.map((c) => {
              const on = cat === c.key;
              return (
                <button key={c.key} type="button" aria-pressed={on} onClick={() => pick(c.key)} className={`relative shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${on ? "text-white" : "text-mute hover:text-ink"}`}>
                  {on && <motion.span layoutId="chip" className="absolute inset-0 rounded-full bg-gradient-to-r from-violet to-[#9a68ee]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                  <span className="relative">{c.label} <span className={on ? "text-white/80" : "text-mute"}>{c.n}</span></span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cat} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.5, ease }}>
          {shown.map((k, i) => (
            <Chapter key={k} k={k} n={categories.findIndex((c) => c.key === k) + 1} flip={i % 2 === 1} onOpen={openPhoto} />
          ))}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {open !== null && <Lightbox list={list} index={open} setIndex={(i) => setOpen(i)} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </>
  );
}
