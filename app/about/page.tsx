import type { Metadata } from "next";
import { Check, ClipboardCheck, ShieldCheck, Users } from "lucide-react";
import { Container, CtaBand, Kicker, PageHero, Section } from "@/components/ui/layout";
import { FadeUp, Parallax, RevealImage, Stagger, StaggerItem } from "@/components/motion";
import { img } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Alphabets Marketing Solutions was founded by seasoned industry veterans to help brands reconnect with customers through retail design, branding, BTL activations and PAN India execution.",
};

const apart = [
  { icon: ClipboardCheck, t: "End-to-end under one roof", d: "Design, material consultation, fabrication and installation are handled by one team, so quality, timelines and brand consistency stay in our control." },
  { icon: Users, t: "In-house specialists", d: "Brand managers, visual merchandisers and architects work on every project, supported by a robust network of channel partners across major parts of the country." },
  { icon: ShieldCheck, t: "Transparency and integrity", d: "Systematic reporting, geo-tagged photographs and billing with 100% proof of work. You always know where your project stands." },
];

const weAre = [
  "Specialised in wall painting, high-rise wall painting, digital wall print, in-store branding and OOH",
  "35 million sq ft of wall painting executed for various brands",
  "Capable of executing any size of PAN India activity",
  "Robust backend team for checks and balances",
  "Systematic reporting tool and in-house design team for artworks",
];

export default function About() {
  return (
    <>
      <PageHero
        kicker="About us"
        title={["Seasoned industry", "veterans, on a", "clear mission."]}
        intro="Alphabets Marketing Solutions (AMS) was founded in the aftermath of the COVID-19 pandemic by a team with decades of collective experience in brand strategy, retail design, visual merchandising, OOH, events and exhibitions."
        photo="activations-01"
        alt="Dealer meet staged by AMS with an LED backdrop"
      />

      <Section>
        <Container className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <FadeUp>
            <Kicker>The Brand Architect</Kicker>
            <h2 className="text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[48px]">Helping brands <span className="text-gradient">reconnect</span> with their customers.</h2>
          </FadeUp>
          <FadeUp delay={0.1} className="space-y-5 text-[18px] leading-relaxed text-mute">
            <p>We set out to help brands reconnect with their customers in a rapidly changing retail landscape. We believe branding doesn't end with a logo: it lives and breathes through every customer touchpoint, from the shop facade and the counter to the wall on the highway.</p>
            <p className="font-display text-[24px] font-semibold leading-snug text-ink">At AMS, we turn retail spaces into brand stories, with complete transparency and integrity.</p>
          </FadeUp>
        </Container>
      </Section>

      <Section dark grid>
        <Container>
          <FadeUp>
            <Kicker>What sets us apart</Kicker>
            <h2 className="max-w-3xl text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[48px]">State-of-the-art execution, from concept to installation.</h2>
          </FadeUp>
          <Stagger className="mt-12 grid gap-4 md:grid-cols-3">
            {apart.map(({ icon: Icon, t, d }) => (
              <StaggerItem key={t} className="group rounded-[24px] border border-line bg-panel/60 p-7 backdrop-blur transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-lavender/60">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet/25 text-sun transition-colors duration-500 group-hover:bg-sun group-hover:text-night" aria-hidden="true"><Icon size={22} /></span>
                <h3 className="mt-6 text-[21px] font-bold">{t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-mute">{d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <RevealImage src={img("wall-painting-13")} alt="High-rise wall painting for a cement brand" className="aspect-[4/3] w-full rounded-[28px]" imgClassName="object-cover" />
            <Parallax amount={30} className="absolute -bottom-10 -right-2 w-[46%] sm:-right-6">
              <RevealImage src={img("wall-painting-12", "sm")} alt="Digital wall print on a water tank" delay={0.2} className="aspect-[3/4] w-full rounded-[22px] ring-8 ring-night" imgClassName="object-cover" />
            </Parallax>
          </div>
          <FadeUp>
            <Kicker>The wall painting specialist</Kicker>
            <h2 className="text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[48px]">When science <span className="text-gradient">fuses with art.</span></h2>
            <p className="mt-5 text-[17px] leading-relaxed text-mute">Wall painting is one of the oldest, most economical and most effective forms of visual communication, with lakhs of square feet painted across India every year. Yet the trade is largely unorganised: unskilled labour, inconsistent artwork and no audit. We brought process to it.</p>
            <Stagger as="ul" className="mt-7 space-y-3 text-[16px]" gap={0.07}>
              {weAre.map((x) => (
                <StaggerItem as="li" key={x} className="flex gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft text-sun" aria-hidden="true"><Check size={14} strokeWidth={2.5} /></span>{x}
                </StaggerItem>
              ))}
            </Stagger>
          </FadeUp>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
