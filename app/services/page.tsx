import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container, CtaBand, PageHero } from "@/components/ui/layout";
import { FadeUp, RevealImage, Stagger, StaggerItem } from "@/components/motion";
import { iconFor } from "@/components/icons";
import Button from "@/components/Button";
import { img, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Retail Branding, OOH Advertising, Activation, Events & Exhibitions, and Rural Marketing, from Alphabets Marketing Solutions, The Brand Architect.",
};

export default function Services() {
  return (
    <>
      <PageHero
        kicker="Services · The Brand Architect"
        title={["Four ways we", "build your brand."]}
        intro="From strategy and design to fabrication, installation and PAN India roll-out, we handle each step in-house, so every touchpoint looks the way your brand intended."
        photo="exhibitions-11"
        alt="Exhibition stall designed and built by AMS"
      />

      <nav aria-label="Services" className="on-light sticky top-16 z-30 mt-3 border-b border-line bg-white/90 backdrop-blur-xl">
        <Container className="no-bar flex gap-2 overflow-x-auto py-3 [mask-image:linear-gradient(to_right,#000_85%,transparent)] lg:[mask-image:none]">
          {services.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-line px-4 text-sm font-medium text-mute transition hover:border-violet hover:bg-soft hover:text-violet">
              {s.title}
            </a>
          ))}
        </Container>
      </nav>

      <div className="space-y-3 py-6">
        {services.map((s, i) => {
          const Icon = iconFor(s.id);
          const flip = i % 2 === 1;
          return (
            <section key={s.id} id={s.id} aria-labelledby={`t-${s.id}`} className={`scroll-mt-32 py-14 sm:py-20 ${flip ? "mx-2 rounded-[28px] bg-off sm:mx-4 sm:rounded-[40px]" : ""}`}>
              <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                <div className={`group relative ${flip ? "md:order-2" : ""}`}>
                  <RevealImage src={img(s.photo)} alt={s.photoAlt} className="aspect-[4/3] w-full rounded-[28px]" imgClassName="object-cover transition-transform duration-[1400ms] group-hover:scale-[1.05]" />
                  <span className={`absolute -top-5 ${flip ? "-left-3 md:-left-5" : "-right-3 md:-right-5"} inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-lavender text-white shadow-[0_18px_36px_-14px_rgba(118,88,232,.8)]`} aria-hidden="true">
                    <Icon size={28} strokeWidth={1.8} />
                  </span>
                </div>
                <FadeUp>
                  <p className="text-gradient font-display text-[56px] font-extrabold leading-none" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
                  <h2 id={`t-${s.id}`} className="mt-3 text-[30px] font-bold leading-[1.05] sm:text-[42px]">{s.title}</h2>
                  <p className="mt-3 text-[17px] font-medium text-sun">{s.line}</p>
                  <p className="mt-5 text-[17px] leading-relaxed text-mute">{s.body}</p>
                  {s.points && s.points.length > 0 && (
                    <Stagger as="ul" className="mt-6 space-y-3 text-[16px]" gap={0.07}>
                      {s.points.map((p) => (
                        <StaggerItem as="li" key={p} className="flex gap-3">
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft text-sun" aria-hidden="true"><Check size={14} strokeWidth={2.5} /></span>
                          {p}
                        </StaggerItem>
                      ))}
                    </Stagger>
                  )}
                  <div className="mt-8"><Button href="/contact/" variant="ghost">Discuss your project</Button></div>
                </FadeUp>
              </Container>
              {s.subs.length > 0 && (
                <Container className="mt-12 sm:mt-16">
                  <p className="mb-5 text-[13px] font-semibold uppercase tracking-[0.16em] text-mute">What&apos;s included in {s.title}</p>
                  <Stagger as="ul" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" gap={0.05}>
                    {s.subs.map((sub) => (
                      <StaggerItem
                        as="li"
                        key={sub.title}
                        className={`group rounded-[20px] border border-line p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-violet/40 hover:shadow-[0_18px_36px_-24px_rgba(118,88,232,.6)] sm:p-6 ${flip ? "bg-white" : "bg-off"} ${sub.body ? "" : "flex items-center"}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-violet to-lavender" aria-hidden="true" />
                          <div>
                            <h3 id={sub.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")} className="scroll-mt-32 text-[17px] font-bold leading-snug">{sub.title}</h3>
                            {sub.body && <p className="mt-2 text-[15px] leading-relaxed text-mute">{sub.body}</p>}
                          </div>
                        </div>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </Container>
              )}
            </section>
          );
        })}
      </div>

      <CtaBand />
    </>
  );
}
