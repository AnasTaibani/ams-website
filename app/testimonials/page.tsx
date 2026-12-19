import type { Metadata } from "next";
import { Quote } from "lucide-react";
import ClientLogos from "@/components/ClientLogos";
import { Container, CtaBand, Kicker, PageHero } from "@/components/ui/layout";
import { FadeUp, Stagger, StaggerItem } from "@/components/motion";
import Button from "@/components/Button";
import { testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Brands that work with Alphabets Marketing Solutions, and what they say about us.",
};

// Add approved reviews here; the page shows them as cards. Leave empty until reviews are approved.
// Example: { quote: "…", name: "Full name", role: "Designation", company: "Company" }

export default function Testimonials() {
  return (
    <>
      <PageHero kicker="Clients & testimonials" title={["The brands", "behind our work."]} intro="From oil and lubricants to paints, finance and agriculture, these are some of the brands we have worked with." />

      <section className="on-light py-20 sm:py-28">
        <Container>
          <FadeUp className="mb-10">
            <Kicker>Our clients</Kicker>
            <h2 className="text-[30px] font-bold leading-[1.04] sm:text-[44px]">Trusted across categories.</h2>
          </FadeUp>
          <ClientLogos />

          {testimonials.length > 0 ? (
            <Stagger as="ul" className="mt-20 grid gap-4 md:grid-cols-2">
              {testimonials.map((t) => (
                <StaggerItem as="li" key={t.name + t.quote.slice(0, 20)} className="flex flex-col rounded-[24px] border border-line bg-off p-8">
                  <Quote size={32} className="text-sun" aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 text-[19px] leading-relaxed">{t.quote}</blockquote>
                  <p className="mt-6 font-semibold">{t.name}</p>
                  <p className="text-sm text-mute">{[t.role, t.company].filter(Boolean).join(", ")}</p>
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <FadeUp className="mt-20 grid items-center gap-8 rounded-[28px] border border-line bg-off p-8 sm:p-12 md:grid-cols-[auto_1fr_auto]">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-lavender text-white" aria-hidden="true"><Quote size={28} /></span>
              <div>
                <h2 className="text-[24px] font-bold sm:text-[28px]">Client stories are on their way.</h2>
                <p className="mt-2 text-[16px] text-mute">We're collecting reviews from the brands we work with. Meanwhile, the work speaks for itself.</p>
              </div>
              <Button href="/our-work/">See our work</Button>
            </FadeUp>
          )}
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
