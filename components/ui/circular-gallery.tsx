"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = {
  /** Full-size image (desktop ring) */
  image: string;
  /** Smaller image used for srcset and the mobile row */
  imageSm?: string;
  /** Category or short label shown above the caption */
  label: string;
  /** Caption; also used as alt text */
  text: string;
  width?: number;
  height?: number;
};

type Props = {
  items: GalleryItem[];
  /** Degrees per second while auto-rotating */
  autoRotateSpeed?: number;
  /** How many degrees one pixel of page scroll turns the ring */
  scrollFactor?: number;
  className?: string;
  /** Load the first images eagerly (use when the gallery is above the fold) */
  priority?: boolean;
};

/**
 * 3D circular gallery.
 * Cards sit on a ring rendered with CSS 3D transforms. Rotation runs in a single
 * requestAnimationFrame loop that writes transforms straight to the DOM (no React
 * state per frame). The ring auto-rotates, follows page scroll, can be dragged
 * with momentum, and steps with the arrow buttons or keyboard. It pauses when
 * off-screen, on hover or focus, and when the tab is hidden. Visitors who prefer
 * reduced motion get a still ring that only moves when they press the buttons.
 * Below the md breakpoint a swipeable horizontal row is shown instead.
 */
export default function CircularGallery({ items, autoRotateSpeed = 7, scrollFactor = 0.08, className = "", priority = false }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const n = items.length;
  const step = 360 / n;

  // Mutable animation state kept outside React
  const s = useRef({ angle: 0, target: null as number | null, vel: 0, paused: false, visible: false, dragging: false, reduce: false, radius: 520, lastActive: -1 });

  const layout = useCallback(() => {
    const el = stage.current;
    if (!el) return;
    const w = el.clientWidth;
    const cardW = Math.max(220, Math.min(300, w * 0.22));
    // radius that keeps neighbouring cards from overlapping, capped to the stage
    const r = Math.min(Math.max((cardW * 1.08) / (2 * Math.tan(Math.PI / n)), 360), Math.max(380, w * 0.6));
    s.current.radius = r;
    el.style.setProperty("--card-w", `${cardW}px`);
    el.style.setProperty("--card-h", `${cardW * 1.3}px`);
  }, [n]);

  const paint = useCallback(() => {
    const st = s.current;
    if (ring.current) ring.current.style.transform = `rotateX(-4deg) translateZ(${-st.radius}px) rotateY(${st.angle}deg)`;
    let best = 0, bestCos = -2;
    cards.current.forEach((c, i) => {
      if (!c) return;
      const a = ((i * step + st.angle) % 360 + 540) % 360 - 180; // -180..180, 0 = front
      const cos = Math.cos((a * Math.PI) / 180);
      if (cos > bestCos) { bestCos = cos; best = i; }
      c.style.transform = `rotateY(${i * step}deg) translateZ(${st.radius}px)`;
      c.style.opacity = String(0.18 + 0.82 * Math.max(0, cos) ** 1.4);
      c.style.filter = cos > 0.92 ? "none" : `saturate(${0.6 + 0.4 * Math.max(0, cos)}) brightness(${0.7 + 0.3 * Math.max(0, cos)})`;
      c.setAttribute("aria-hidden", cos > 0.92 ? "false" : "true");
    });
    if (best !== st.lastActive) { st.lastActive = best; setActive(best); }
  }, [step]);

  useEffect(() => {
    const st = s.current;
    st.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    layout();
    paint();

    let raf = 0, last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (st.target !== null) {
        const d = st.target - st.angle;
        st.angle += d * Math.min(1, dt * 8);
        if (Math.abs(d) < 0.05) { st.angle = st.target; st.target = null; }
      } else if (!st.dragging) {
        if (Math.abs(st.vel) > 0.01) { st.angle += st.vel; st.vel *= 0.94; }
        else if (!st.paused && !st.reduce) st.angle -= autoRotateSpeed * dt;
      }
      paint();
      raf = st.visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (!raf && st.visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const io = new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; start(); }, { rootMargin: "100px" });
    if (stage.current) io.observe(stage.current);
    const ro = new ResizeObserver(() => { layout(); paint(); });
    if (stage.current) ro.observe(stage.current);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);

    // Page scroll turns the ring while it is on screen
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (st.visible && !st.reduce && !st.dragging) st.angle -= (y - lastY) * scrollFactor;
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
    };
  }, [layout, paint, autoRotateSpeed, scrollFactor]);

  // Snap so card i faces the front, taking the shortest way round
  const goTo = (i: number) => {
    const st = s.current;
    const want = -i * step;
    const base = st.target ?? st.angle;
    const diff = ((want - base) % 360 + 540) % 360 - 180;
    st.vel = 0;
    if (st.reduce) { st.angle = base + diff; st.target = null; paint(); }
    else st.target = base + diff;
  };
  // Index the ring is heading to (pending snap) or currently showing
  const current = () => {
    const t = s.current.target;
    return t === null ? s.current.lastActive : ((Math.round(-t / step) % n) + n) % n;
  };
  const next = () => goTo((current() + 1) % n);
  const prev = () => goTo((current() - 1 + n) % n);

  // Drag with momentum
  const drag = useRef({ x: 0, lastX: 0, moved: false });
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const st = s.current;
    st.dragging = true; st.target = null; st.vel = 0;
    drag.current = { x: e.clientX, lastX: e.clientX, moved: false };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const st = s.current;
    if (!st.dragging) return;
    const dx = e.clientX - drag.current.lastX;
    drag.current.lastX = e.clientX;
    if (Math.abs(e.clientX - drag.current.x) > 4) drag.current.moved = true;
    st.angle += dx * 0.22;
    st.vel = dx * 0.22;
    if (st.reduce) paint();
  };
  const onPointerUp = () => {
    const st = s.current;
    st.dragging = false;
    if (st.reduce) st.vel = 0;
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  };

  const pause = (v: boolean) => { s.current.paused = v; };

  return (
    <div className={className}>
      {/* Desktop / tablet: 3D ring */}
      <div
        ref={stage}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected work, rotating gallery. Use the left and right arrow keys to browse."
        tabIndex={0}
        onKeyDown={onKey}
        onMouseEnter={() => pause(true)}
        onMouseLeave={() => { pause(false); onPointerUp(); }}
        onFocus={() => pause(true)}
        onBlur={() => pause(false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative hidden h-[calc(var(--card-h,390px)+70px)] cursor-grab touch-pan-y select-none rounded-[28px] outline-offset-4 active:cursor-grabbing md:block"
        style={{ perspective: "1800px", perspectiveOrigin: "50% 45%" }}
      >
        <div ref={ring} className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: "preserve-3d" }}>
          {items.map((it, i) => (
            <figure
              key={it.image}
              ref={(el) => { cards.current[i] = el; }}
              className="absolute overflow-hidden rounded-[22px] bg-indigo shadow-[0_30px_60px_-25px_rgba(0,0,0,.8)] ring-1 ring-white/10 [backface-visibility:hidden]"
              style={{ width: "var(--card-w,280px)", height: "var(--card-h,364px)", left: "calc(var(--card-w,280px) / -2)", top: "calc(var(--card-h,364px) / -2)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={it.imageSm ?? it.image} srcSet={it.imageSm ? `${it.imageSm} 720w, ${it.image} 1600w` : undefined} sizes="300px" alt={it.text} width={it.width} height={it.height} loading={priority && (i < 2 || i > n - 2) ? "eager" : "lazy"} draggable={false} className="h-full w-full object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/80 to-transparent px-5 pb-5 pt-14">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lavender">{it.label}</p>
                <p className="mt-1 line-clamp-2 text-[14px] font-medium leading-snug text-white">{it.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Floor glow */}
        <div className="pointer-events-none absolute inset-x-[15%] bottom-2 h-16 rounded-[50%] bg-violet/25 blur-3xl" aria-hidden="true" />
      </div>

      {/* Controls + live caption for screen readers */}
      <div className="mt-6 hidden items-center justify-center gap-4 md:flex">
        <button type="button" onClick={prev} aria-label="Previous project" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition hover:border-lavender hover:bg-white/5"><ChevronLeft size={20} /></button>
        <p className="min-w-[8ch] text-center font-display text-sm font-semibold tabular-nums text-mute" aria-live="polite">
          <span className="text-ink">{String(active + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
          <span className="sr-only">: {items[active]?.text}</span>
        </p>
        <button type="button" onClick={next} aria-label="Next project" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition hover:border-lavender hover:bg-white/5"><ChevronRight size={20} /></button>
      </div>

      {/* Mobile: swipeable row */}
      <ul className="no-bar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:hidden" aria-label="Selected work">
        {items.map((it, i) => (
          <li key={it.image} className="relative h-[400px] w-[76vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-[22px] bg-indigo ring-1 ring-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.imageSm ?? it.image} alt={it.text} width={it.width} height={it.height} loading={priority && i === 0 ? "eager" : "lazy"} fetchPriority={priority && i === 0 ? "high" : "auto"} className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy via-navy/80 to-transparent px-5 pb-5 pt-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lavender">{it.label}</p>
              <p className="mt-1 text-[14px] font-medium leading-snug text-white">{it.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-center text-xs text-mute md:hidden">Swipe to see more →</p>
    </div>
  );
}
