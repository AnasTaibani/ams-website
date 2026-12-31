import Link from "next/link";
import { Container, CtaBand, Kicker, Section } from "@/components/ui/layout";
import { Counter, FadeUp, Parallax, Stagger, StaggerItem } from "@/components/motion";
import { LogoMarquee, Ticker } from "@/components/Marquee";
import Hero from "@/components/Hero";
import ServiceList from "@/components/ServiceList";
import WorkGallery from "@/components/WorkGallery";
import Faq from "@/components/Faq";
import Button from "@/components/Button";
import { img, process, stats } from "@/lib/site";

const keywords = ["Retail Branding", "In-store Branding", "Visual Merchandising", "Point-of-Sale", "Signages", "OOH Advertising", "High-Rise Wall Painting", "Corporate Events", "Dealer Meets", "Product Launches", "Trade Shows", "Exhibitions", "Rural Marketing", "Pan India Wall Painting", "Digital Wall Prints", "Rural Fairs", "Mobile Van Campaigns"];

// Tells Google the site's name (shown above the link in results) and who it belongs to
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Alphabets Marketing Solutions",
    alternateName: ["AMS", "Alphabets Marketing"],
    url: "https://alphabetsms.com/",
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Alphabets Marketing Solutions",
    url: "https://alphabetsms.com/",
    logo: "https://alphabetsms.com/brand/logo-square.png",
    telephone: "+91-98202-32429",
    email: "sajee@alphabetsms.com",
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />

      {/* Clients */}
      <section className="on-light bg-white py-12">
        <p className="mb-6 text-center text-sm font-medium text-mute">Trusted by brands across oil & lubricants, paints, finance, agri and more</p>
        <LogoMarquee />
      </section>

      {/* Who we are + numbers */}
      <Section tint>
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <FadeUp>
            <Kicker>Who we are</Kicker>
            <h2 className="text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[52px]">Branding doesn't end with a logo. It lives through <span className="text-gradient">every customer touchpoint</span>.</h2>
          </FadeUp>
          <FadeUp delay={0.15}>
            <p className="text-[17px] leading-relaxed text-mute">Founded by seasoned industry veterans with decades of collective experience in brand strategy, retail design, visual merchandising, OOH, events and exhibitions, AMS helps brands reconnect with their customers, with complete transparency and integrity.</p>
            <Link href="/about/" className="group mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-sun">More about us <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span></Link>
          </FadeUp>
        </Container>
        <Container>
          <Stagger className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((s, i) => (
              <StaggerItem key={i} className="rounded-[24px] border border-line bg-white p-6 shadow-[0_20px_40px_-30px_rgba(32,27,70,.35)] sm:p-8">
                <p className="font-display text-[34px] font-extrabold leading-none text-indigo sm:text-[52px]"><Counter to={s.value} />{s.suffix}</p>
                <p className="mt-3 text-sm leading-snug text-mute">{s.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <section className="on-dark my-10 -rotate-1 bg-gradient-to-r from-indigo via-violet to-indigo py-5 text-white font-display text-[22px] font-bold sm:text-[30px]">
        <Ticker words={keywords} />
      </section>

      {/* Services */}
      <Section>
        <Container>
          <FadeUp className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Kicker>What we do</Kicker>
              <h2 className="max-w-2xl text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[52px]">Four core services. One team. Every touchpoint.</h2>
            </div>
            <Button href="/services/" variant="ghost">Explore services</Button>
          </FadeUp>
          <ServiceList />
        </Container>
      </Section>

      {/* Selected work: 3D circular gallery */}
      <Section dark grid className="sm:py-32">
        <div className="aurora pointer-events-none absolute inset-0" aria-hidden="true" />
        <p className="outline-type pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-display text-[16vw] font-extrabold leading-none" aria-hidden="true">PORTFOLIO</p>
        <Container className="relative">
          <FadeUp className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
            <Kicker>Selected work</Kicker>
            <h2 className="text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[56px]">Work that makes brands <span className="text-gradient">impossible to ignore.</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-mute">From retail spaces to large-scale brand activations, explore how we bring brands to life through creative execution.</p>
          </FadeUp>
          <WorkGallery />
          <div className="mt-10 flex justify-center">
            <Button href="/our-work/">View the full portfolio</Button>
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section>
        <Container>
          <FadeUp>
            <Kicker>How we work</Kicker>
            <h2 className="max-w-3xl text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[52px]">From brief to geo-tagged proof, in six steps.</h2>
          </FadeUp>
          <Stagger as="ol" className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p, i) => (
              <StaggerItem as="li" key={p.t} className="group relative overflow-hidden rounded-[24px] border border-line bg-off p-7 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-violet/50 hover:shadow-[0_24px_50px_-30px_rgba(118,88,232,.6)]">
                <span className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-lavender/0 blur-2xl transition-colors duration-500 group-hover:bg-lavender/30" aria-hidden="true" />
                <span className="relative font-display text-[48px] font-extrabold leading-none text-soft sm:text-[60px] transition-colors duration-500 group-hover:text-violet" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="relative mt-5 text-[21px] font-bold">{p.t}</h3>
                <p className="relative mt-2 text-[15px] leading-relaxed text-mute">{p.d}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Wall painting spotlight with parallax background */}
      <section className="on-dark relative mx-2 overflow-hidden rounded-[28px] bg-night sm:mx-4 sm:rounded-[40px]">
        <Parallax className="absolute inset-[-80px_0]" amount={80}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img("wall-painting-13")} alt="" aria-hidden="true" loading="lazy" className="h-full w-full object-cover opacity-40" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/20" aria-hidden="true" />
        <Container className="relative py-20 sm:py-40">
          <FadeUp className="max-w-2xl">
            <Kicker>The wall painting specialist</Kicker>
            <h2 className="text-[clamp(32px,10vw,38px)] font-extrabold leading-[1.02] sm:text-[64px]">When science <span className="text-gradient">fuses with art.</span></h2>
            <p className="mt-6 text-[17px] leading-relaxed text-mute">Stencils for accurate reproduction, strict colour combinations, exact wall sizes, geo-tags and a robust tracker: we brought process to one of India's oldest forms of advertising.</p>
            <div className="mt-8"><Button href="/services/#rural-marketing">Explore rural marketing</Button></div>
          </FadeUp>
        </Container>
      </section>

      {/* FAQ */}
      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <FadeUp>
            <Kicker>FAQ</Kicker>
            <h2 className="text-[clamp(28px,8.6vw,34px)] font-bold leading-[1.04] sm:text-[52px]">Questions brands ask us.</h2>
            <p className="mt-5 text-mute">Something else on your mind? <Link href="/contact/" className="font-semibold text-sun hover:underline">Ask us directly.</Link></p>
          </FadeUp>
          <FadeUp delay={0.1}><Faq /></FadeUp>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
