import type { Metadata } from "next";
import ClientLogos from "@/components/ClientLogos";
import { Counter, FadeUp, Stagger, StaggerItem } from "@/components/motion";
import TestimonialSpotlight from "@/components/ui/testimonial-spotlight";
import { Container, CtaBand, Kicker, PageHero } from "@/components/ui/layout";
import { stats, testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What Kansai Nerolac and GP Petroleums say about working with Alphabets Marketing Solutions, The Brand Architect.",
};

export default function Testimonials() {
  return (
    <>
      <PageHero
        kicker="Clients & testimonials"
        title={["The people behind", "our partnerships."]}
        intro="Trusted relationships, meaningful collaborations and experiences built on ownership, commitment and execution."
      />

      {testimonials.length > 0 && (
        <section className="on-light py-16 sm:py-24">
          <Container>
            <FadeUp className="mb-10 flex flex-col gap-4 sm:mb-14 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <Kicker>In their words</Kicker>
                <h2 className="text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[48px]">
                  Brands that trust <span className="text-gradient">the Brand Architect.</span>
                </h2>
              </div>
              <p className="max-w-sm text-[16px] leading-relaxed text-mute">Straight from the marketing and purchase teams we work alongside.</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <TestimonialSpotlight items={testimonials} />
            </FadeUp>

            {stats.length > 0 && (
              <Stagger className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {stats.map((s) => (
                  <StaggerItem key={s.label} className="rounded-[22px] border border-line bg-off p-5 sm:p-6">
                    <p className="font-display text-[30px] font-extrabold leading-none text-indigo sm:text-[40px]"><Counter to={s.value} />{s.suffix}</p>
                    <p className="mt-2 text-[14px] leading-snug text-mute">{s.label}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            )}
          </Container>
        </section>
      )}

      <section className="on-light mx-2 rounded-[28px] bg-off py-16 sm:mx-4 sm:rounded-[40px] sm:py-24">
        <Container>
          <FadeUp className="mb-10">
            <Kicker>Our clients</Kicker>
            <h2 className="text-[30px] font-bold leading-[1.04] sm:text-[44px]">Trusted across categories.</h2>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-mute sm:text-[17px]">From oil and lubricants to paints, finance and agriculture, these are some of the brands we have worked with.</p>
          </FadeUp>
          <ClientLogos />
        </Container>
      </section>

      <CtaBand title="Your brand could be our next story." text="Tell us about your outlets, launch or campaign, and we'll plan it with you." />
    </>
  );
}
