import type { Metadata } from "next";
import Portfolio from "@/components/Portfolio";
import WorkGallery from "@/components/WorkGallery";
import { Container, CtaBand, Kicker } from "@/components/ui/layout";
import { photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Portfolio of Alphabets Marketing Solutions: signages, in-store branding, fixtures and fit-outs, visual branding, dealer meets and activations, exhibitions, promotional units and PAN India wall painting.",
  openGraph: { siteName: "Alphabets Marketing Solutions", images: [{ url: "/work/fixtures-01.webp" }] },
};

export default function OurWork() {
  return (
    <>
      {/* Dark hero with the 3D circular gallery of selected projects */}
      <section className="on-dark aurora relative mx-2 mt-2 overflow-hidden rounded-[28px] bg-night pb-14 pt-14 sm:mx-4 sm:mt-3 sm:rounded-[40px] sm:pt-20">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <div className="fade-in-up"><Kicker>Selected work</Kicker></div>
            <h1 className="fade-in-up text-[42px] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[68px]" style={{ animationDelay: "0.1s" }}>
              Work that makes brands <span className="text-gradient">impossible to ignore.</span>
            </h1>
            <p className="fade-in-up mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-mute" style={{ animationDelay: "0.25s" }}>
              From retail spaces to large-scale brand activations, explore how we bring brands to life through creative execution.
            </p>
          </div>
          <WorkGallery priority />
        </Container>
      </section>

      <Container className="pt-16 sm:pt-20">
        <div className="max-w-2xl">
          <Kicker>Full portfolio</Kicker>
          <h2 className="text-[32px] font-bold leading-[1.04] sm:text-[48px]">From shop counters to <span className="text-gradient">high-rise walls.</span></h2>
          <p className="mt-5 text-[17px] leading-relaxed text-mute">{photos.length} photographs across eight kinds of work. Pick a category, or open any photograph to browse full screen.</p>
        </div>
      </Container>
      <Container className="mt-8">
        <Portfolio />
      </Container>
      <CtaBand title="Like what you see?" text="Tell us about your outlets, launch or campaign, and we'll plan it with you." />
    </>
  );
}
