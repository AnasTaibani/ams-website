import { company, img } from "@/lib/site";
import Button from "@/components/Button";
import { FadeUp, LineReveal } from "@/components/motion";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1240px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Kicker({ children }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-sun">
      <span className="h-1.5 w-1.5 rounded-full bg-sun" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Rounded section shell. Dark sections flip the semantic colour tokens via .on-dark. */
export function Section({ children, dark = false, tint = false, className = "", id, grid = false }: { children: React.ReactNode; dark?: boolean; tint?: boolean; className?: string; id?: string; grid?: boolean }) {
  return (
    <section id={id} className={`${dark ? "on-dark mx-2 rounded-[28px] bg-night sm:mx-4 sm:rounded-[40px]" : tint ? "on-light mx-2 rounded-[28px] bg-off sm:mx-4 sm:rounded-[40px]" : "on-light bg-white"} relative overflow-hidden py-16 sm:py-28 ${className}`}>
      {grid && <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />}
      <div className="relative">{children}</div>
    </section>
  );
}

/** Inner-page hero: rounded navy panel with grid, masked line reveal on the title, image wipe on the photo. */
export function PageHero({ kicker, title, intro, photo, alt }: { kicker: string; title: string | string[]; intro: string; photo?: string; alt?: string }) {
  const lines = Array.isArray(title) ? title : [title];
  return (
    <section className="on-dark aurora relative mx-2 mt-2 overflow-hidden rounded-[28px] bg-night sm:mx-4 sm:mt-3 sm:rounded-[40px]">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className={`relative grid items-center gap-10 py-12 sm:gap-12 sm:py-24 ${photo ? "md:grid-cols-[1.15fr_1fr]" : ""}`}>
        <div>
          <div className="fade-in-up"><Kicker>{kicker}</Kicker></div>
          <h1 className="max-w-4xl text-[clamp(34px,10.5vw,44px)] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[60px] lg:text-[76px]">
            <LineReveal lines={lines.map((l, i) => (i === lines.length - 1 && lines.length > 1 ? <span key={i} className="text-gradient">{l}</span> : l))} />
          </h1>
          <p className="fade-in-up mt-7 max-w-xl text-[17px] leading-relaxed text-mute" style={{ animationDelay: "0.4s" }}>{intro}</p>
        </div>
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img(photo)} srcSet={`${img(photo, "sm")} 720w, ${img(photo)} 1600w`} sizes="(min-width:768px) 45vw, 92vw" alt={alt ?? ""} width={1600} height={1200} fetchPriority="high" style={{ animationDelay: "0.2s" }} className="clip-in aspect-[4/3] w-full rounded-[28px] object-cover shadow-2xl shadow-black/50" />
        )}
      </Container>
    </section>
  );
}

export function CtaBand({ title = "Have a store, a launch or a campaign coming up?", text = "Tell us what you need. We'll come back with ideas, a plan and a quote." }: { title?: string; text?: string }) {
  return (
    <section className="px-2 pb-16 sm:px-6 sm:pb-24">
      <FadeUp className="on-dark relative mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo via-[#2b2163] to-navy px-5 py-12 sm:rounded-[32px] sm:px-14 sm:py-20">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-lavender/25 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-violet/50 blur-3xl" aria-hidden="true" />
        <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="max-w-2xl text-[28px] font-extrabold leading-[1.05] sm:text-[48px]">{title}</h2>
            <p className="mt-4 text-[17px] text-white/80">{text}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <Button href="/contact/" className="justify-center">Start a project</Button>
            <Button href={company.whatsappBase} variant="light" external className="justify-center">WhatsApp us</Button>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
