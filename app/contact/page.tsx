import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { CopyEmail } from "@/components/EmailActions";
import { Container, Kicker } from "@/components/ui/layout";
import { FadeUp, LineReveal, Stagger, StaggerItem } from "@/components/motion";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp or email Alphabets Marketing Solutions, or send an enquiry about your retail branding, BTL activation, exhibition or wall painting project.",
};

const ways = [
  { label: "Call", value: company.phone, href: company.phoneHref, Icon: Phone },
  { label: "WhatsApp", value: "Chat with us", href: company.whatsapp, Icon: MessageCircle },
  { label: "Email", value: company.email, href: `mailto:${company.email}?subject=${encodeURIComponent("Enquiry from the AMS website")}`, Icon: Mail },
];

export default function Contact() {
  return (
    <section className="on-dark aurora relative mx-2 mt-2 overflow-hidden rounded-[28px] bg-night sm:mx-4 sm:mt-3 sm:rounded-[40px]">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid gap-12 py-16 md:grid-cols-[1fr_1.15fr] md:py-24">
        <div>
          <div className="fade-in-up"><Kicker>Contact</Kicker></div>
          <h1 className="text-[44px] font-extrabold leading-[0.96] tracking-[-0.045em] sm:text-[72px]">
            <LineReveal lines={["Let's talk about", <span key="b" className="text-gradient">your brand.</span>]} />
          </h1>
          <p className="fade-in-up mt-6 max-w-md text-[17px] leading-relaxed text-mute" style={{ animationDelay: "0.35s" }}>A store launch, a roll-out across outlets, an exhibition or a wall painting campaign: tell us about it and we'll get back to you.</p>
          <Stagger as="ul" className="mt-10 space-y-3" gap={0.08}>
            {ways.map(({ label, value, href, Icon }) => (
              <StaggerItem as="li" key={label} className="relative">
                <a href={href} {...(label === "WhatsApp" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`group flex items-center gap-4 ${label === "Email" ? "pr-28" : ""} rounded-2xl border border-line bg-panel/60 p-4 backdrop-blur transition-colors duration-300 hover:border-sun`}>
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet to-lavender text-white transition-transform duration-300 group-hover:scale-105"><Icon size={20} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-mute">{label}</span>
                    <span className="block break-all font-semibold">{value}</span>
                  </span>
                  <ArrowUpRight size={20} className={`${label === "Email" ? "hidden" : ""} shrink-0 text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sun`} aria-hidden="true" />
                </a>
                {label === "Email" && <CopyEmail className="absolute right-4 top-1/2 -translate-y-1/2 bg-night/40" />}
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-6 text-[15px] text-mute">Based in {company.city} · Executing PAN India</p>
        </div>
        <FadeUp delay={0.2}><ContactForm /></FadeUp>
      </Container>
    </section>
  );
}
