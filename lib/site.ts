import content from "@/content/content.json";

/*
 * All editable content lives in content/content.json.
 * That file is the local copy; when the Sanity CMS is connected, `npm run build`
 * first refreshes it from Sanity (scripts/fetch-content.mjs), so whatever Sajee
 * publishes in the Studio is what gets built. Structure, layout and the few
 * fixed bits below (nav, process steps) stay in code.
 */

export const SITE_URL = "https://alphabetsms.com"; // confirm the live domain before launch

type Content = typeof content;
const c = content as Content;

// ---- Company details ----
const waText = encodeURIComponent("Hi, I'd like to discuss a branding project.");
export const company = {
  ...c.company,
  phoneHref: `tel:${c.company.phone.replace(/[^+\d]/g, "")}`,
  whatsappBase: `https://wa.me/${c.company.whatsappNumber}`,
  whatsapp: `https://wa.me/${c.company.whatsappNumber}?text=${waText}`,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/services/", label: "Services" },
  { href: "/our-work/", label: "Our Work" },
  { href: "/testimonials/", label: "Testimonials" },
  { href: "/contact/", label: "Contact" },
];

export const stats: { value: number; suffix: string; label: string }[] = c.stats;

// ---- Gallery ----
export type CatKey = string;
export type Photo = { src: string; url: string; urlSm: string; w: number; h: number; cat: CatKey; tag?: string; caption?: string };
export const categories: { key: CatKey; label: string }[] = c.categories.map(({ key, label }) => ({ key, label }));
export const photos: Photo[] = c.photos;
export const catLabel = (k: CatKey) => categories.find((x) => x.key === k)?.label ?? "";
/** Kind of work shown, e.g. "Signages" within Retail Branding. */
export const tagFor = (p: Photo) => p.tag || catLabel(p.cat);
export const captionFor = (p: Photo) => p.caption || tagFor(p);
/** Find a photo by its original file key (e.g. "signages-03"), whether it came from the local file or the CMS import. */
export const photoByKey = (key: string) => photos.find((p) => p.src === key || p.src === `photo-${key}`);
export const chapters: Record<CatKey, { intro: string; lead: string }> = Object.fromEntries(c.categories.map((x) => [x.key, { intro: x.intro, lead: x.lead }]));
/** Photos picked (in order) for the 3D gallery; falls back to the first photo of each category. */
export const featuredPhotos: Photo[] = (() => {
  const f = (c.featured as string[]).map((s) => photos.find((p) => p.src === s)).filter((p): p is Photo => !!p);
  return f.length >= 3 ? f : categories.map((k) => photos.find((p) => p.cat === k.key)).filter((p): p is Photo => !!p);
})();

// Every image the site knows about, by key -> URLs (local files or Sanity CDN)
const imageIndex = new Map<string, { url: string; urlSm: string }>();
for (const p of photos) imageIndex.set(p.src, p);
for (const s of c.services) imageIndex.set(s.photo.src, s.photo);
/** URL for an image key. Unknown keys fall back to the bundled files in /public/work. */
export const img = (src: string, size: "sm" | "lg" = "lg") => {
  const hit = imageIndex.get(src);
  if (hit) return size === "sm" ? hit.urlSm : hit.url;
  return `/work/${src}${size === "sm" ? "-sm" : ""}.webp`;
};

export const clients: { name: string; src: string; url: string; w: number; h: number }[] = c.clients;

// ---- Services ----
export type SubService = { title: string; body: string };
export type Service = { id: string; title: string; line: string; body: string; points?: string[]; photo: string; photoAlt: string; subs: SubService[] };
export const services: Service[] = c.services.map((s) => ({ id: s.id, title: s.title, line: s.line, body: s.body, points: s.points, photo: s.photo.src, photoAlt: s.photo.alt, subs: (s as { subs?: SubService[] }).subs ?? [] }));

// ---- How we work (fixed copy) ----
export const process: { t: string; d: string }[] = [
  { t: "Brief", d: "We understand your brand, the outlets or venues involved, and what the campaign needs to achieve." },
  { t: "Design & artwork", d: "Our in-house design team prepares layouts, 3D renditions and artworks for your approval." },
  { t: "Material & fabrication", d: "We recommend the right materials for look, durability and cost, and fabricate at trusted facilities." },
  { t: "Execution", d: "Installation and painting by our teams, coordinated with your local sales officers, anywhere in India." },
  { t: "Reporting", d: "Geo-tagged photographs and a tracker published every 15 days, so you can see progress outlet by outlet." },
  { t: "Corrections & billing", d: "Corrections wherever required within 7 days, and billing with photographs of 100% of the work." },
];

// ---- FAQ (answers from the company profile) ----
export const faqs: { q: string; a: string }[] = c.faqs;

export type Testimonial = { quote: string; name: string; role: string; company: string; logo: { url: string; w: number; h: number; alt: string } | null; highlights?: string[] };
export const testimonials: Testimonial[] = c.testimonials as Testimonial[];
