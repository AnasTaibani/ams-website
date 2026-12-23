import type { Metadata } from "next";
import ClientLogos from "@/components/ClientLogos";
import TestimonialCard from "@/components/TestimonialCard";
import { Container, CtaBand, Kicker, PageHero } from "@/components/ui/layout";
import { FadeUp, Stagger, StaggerItem } from "@/components/motion";
import { testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "What brands such as Kansai Nerolac and GP Petroleums say about working with Alphabets Marketing Solutions.",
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
        <section className="on-light relative py-16 sm:py-24">
          <Container>
            <FadeUp className="mb-10 max-w-2xl sm:mb-14">
              <Kicker>In their words</Kicker>
              <h2 className="text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[48px]">
                What our clients <span className="text-gradient">say about us.</span>
              </h2>
            </FadeUp>
            <Stagger as="ul" className={`grid items-stretch gap-5 sm:gap-6 ${testimonials.length > 1 ? "lg:grid-cols-2" : "max-w-3xl"}`} gap={0.15}>
              {testimonials.map((t, i) => (
                <StaggerItem as="li" key={t.name + t.company} className="h-full">
                  <TestimonialCard t={t} dark={i % 2 === 1} />
                </StaggerItem>
              ))}
            </Stagger>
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

      <CtaBand />
    </>
  );
}
