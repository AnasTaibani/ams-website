import Link from "next/link";
import Logo from "@/components/Logo";
import { CopyEmail } from "@/components/EmailActions";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { company, nav, services } from "@/lib/site";

const tap = "inline-flex min-h-10 items-center"; // 40px+ touch targets
const ul = "relative after:absolute after:bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-sun after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100";

export default function Footer() {
  return (
    <footer className="on-dark relative mx-2 mb-2 mt-6 overflow-hidden rounded-[28px] bg-night sm:mx-4 sm:mb-3 sm:rounded-[40px]">
      <div className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 text-[15px] text-mute sm:py-12 md:grid-cols-[1.5fr_1fr_1.3fr_1.4fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed">{company.tagline} Retail branding, OOH, activations, events, exhibitions and rural marketing, executed PAN India.</p>
          </div>
          <div>
            <h2 className="font-display text-sm font-semibold text-ink">Explore</h2>
            <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-1">
              {nav.map((n) => <li key={n.href}><Link href={n.href} className={`${tap} ${ul}`}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-sm font-semibold text-ink">Services</h2>
            <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-1">
              {services.slice(0, 6).map((s) => <li key={s.id}><Link href={`/services/#${s.id}`} className={`${tap} ${ul}`}>{s.title}</Link></li>)}
              <li><Link href="/services/" className={`${tap} text-sun hover:underline`}>All services →</Link></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h2 className="font-display text-sm font-semibold text-ink">Say hello</h2>
            <ul className="mt-3 space-y-1 sm:mt-4">
              <li><a href={company.phoneHref} className={`${tap} gap-2.5 whitespace-nowrap hover:text-ink`}><Phone size={16} className="text-sun" />{company.phone}</a></li>
              <li className="flex flex-wrap items-center gap-2"><a href={`mailto:${company.email}?subject=${encodeURIComponent("Enquiry from the AMS website")}`} className={`${tap} gap-2.5 break-all hover:text-ink`}><Mail size={16} className="shrink-0 text-sun" />{company.email}</a><CopyEmail /></li>
              <li><a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={`${tap} gap-2.5 hover:text-ink`}><MessageCircle size={16} className="text-sun" />Chat on WhatsApp</a></li>
              <li className="inline-flex min-h-10 items-center gap-2.5"><MapPin size={16} className="text-sun" />{company.city}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-4 py-6 text-sm text-mute/80 sm:flex-row sm:justify-between sm:px-6">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <p>PAN India execution · Based in Mumbai</p>
        </div>
      </div>
    </footer>
  );
}
