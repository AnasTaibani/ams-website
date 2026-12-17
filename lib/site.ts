import gallery from "./gallery.json";
import clientList from "./clients.json";

// ---- Company details (from the AMS company profile) ----
export const SITE_URL = "https://alphabetsms.com"; // confirm the live domain before launch
export const company = {
  name: "Alphabets Marketing Solutions",
  short: "AMS",
  phone: "+91 98202 32429",
  phoneHref: "tel:+919820232429",
  whatsapp: "https://wa.me/919820232429?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20branding%20project.",
  email: "sajee@alphabetsms.com",
  city: "Mumbai, Maharashtra",
  tagline: "At AMS, we turn retail spaces into brand stories.",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/services/", label: "Services" },
  { href: "/our-work/", label: "Our Work" },
  { href: "/testimonials/", label: "Testimonials" },
  { href: "/contact/", label: "Contact" },
];

// ---- Gallery ----
export type Photo = { src: string; w: number; h: number; cat: CatKey };
export type CatKey = keyof typeof gallery;
export const categories: { key: CatKey; label: string }[] = [
  { key: "signages", label: "Signages" },
  { key: "in-store", label: "In-store Branding" },
  { key: "fixtures", label: "Fixtures & Fit-outs" },
  { key: "visual-branding", label: "Visual Branding" },
  { key: "activations", label: "Dealer Meets & Activations" },
  { key: "exhibitions", label: "Exhibitions" },
  { key: "promotional", label: "Promotional Units" },
  { key: "wall-painting", label: "Wall Painting" },
];
export const photos: Photo[] = categories.flatMap(({ key }) =>
  (gallery[key] as { src: string; w: number; h: number }[]).map((p) => ({ ...p, cat: key }))
);
export const img = (src: string, size: "sm" | "lg" = "lg") => `/work/${src}${size === "sm" ? "-sm" : ""}.webp`;
export const catLabel = (k: CatKey) => categories.find((c) => c.key === k)!.label;

export const clients = clientList as { name: string; src: string; w: number; h: number }[];

// ---- Services ----
export type Service = { id: string; title: string; line: string; body: string; points?: string[]; photo: string; photoAlt: string };
export const services: Service[] = [
  {
    id: "retail-design",
    title: "Retail Design Development",
    line: "Transforming spaces. Elevating experiences.",
    body: "We craft immersive, brand-aligned retail environments that attract foot traffic and convert it into meaningful customer engagement. We study the customer journey and your brand positioning, then design layouts that optimise visibility, product placement and in-store flow.",
    points: [
      "Strategic space planning to improve shopper navigation",
      "Visual merchandising concepts tailored to brand identity",
      "Lighting, colour and material selection for maximum impact",
      "Integration of POS and POP elements",
      "Scalable concepts for flagship stores, kiosks and roll-outs",
    ],
    photo: "fixtures-04",
    photoAlt: "Retail store interior with branded wall shelving and display counter",
  },
  {
    id: "material-fabrication",
    title: "Material Consultation & Fabrication",
    line: "Balancing innovation, durability and cost.",
    body: "Expert material consultation aligned with current market trends and your requirements. We select the right materials for aesthetics, durability and cost, and get them fabricated at state-of-the-art facilities for precision, quality and timely execution.",
    points: [
      "Material curation aligned with current industry trends",
      "Recommendations customised to each project",
      "Sourced from premium vendors and manufacturers",
      "Tested for quality, sustainability and aesthetics",
    ],
    photo: "fixtures-01",
    photoAlt: "Fabricated wood and metal island fixtures displaying sarees",
  },
  {
    id: "signages",
    title: "Signages",
    line: "Your brand, visible from the street.",
    body: "Facade signage in ACP with box letters, backlit signage with printed fabric, and shop signage, built to stay bright and consistent across every outlet.",
    photo: "signages-03",
    photoAlt: "Illuminated facade signage with box letters on a paint store",
  },
  {
    id: "in-store-branding",
    title: "In-store Branding",
    line: "Every counter becomes a touchpoint.",
    body: "Counter branding in sunboard with printed eco-solvent vinyl, counter-top branding on toughened glass, and wall branding that carries your brand right up to the point of purchase.",
    photo: "in-store-01",
    photoAlt: "Branded counter and wall graphics inside a lubricants outlet",
  },
  {
    id: "fixtures",
    title: "Fixtures & Fit-outs",
    line: "From one wall bay to a complete store.",
    body: "Island fixtures, wall fixtures, complete store fixtures and shop-in-shop systems: modular wall bays and free-standing gondolas in powder-coated CRC pipes and laminated wood, built for high-traffic retail.",
    photo: "fixtures-06",
    photoAlt: "Shop-in-shop apparel fixtures with modular wall bays",
  },
  {
    id: "visual-branding",
    title: "Visual Branding",
    line: "Campaigns that come alive in store.",
    body: "Backlit displays, window and wall graphics, pillar wraps and standees that carry your campaign into the store and hold the shopper's eye.",
    photo: "visual-branding-02",
    photoAlt: "Large backlit fashion campaign display in a store",
  },
  {
    id: "activations",
    title: "Dealer Meets & Activations",
    line: "Bringing brands face to face with people.",
    body: "Dealer meets, stage set-ups and on-ground brand activations, planned and managed end to end, including in rural and semi-urban markets.",
    photo: "activations-01",
    photoAlt: "Dealer meet venue with LED stage backdrop and seating",
  },
  {
    id: "exhibitions",
    title: "Exhibitions",
    line: "Design rendition to final build.",
    body: "Exhibition stalls taken from 3D design rendition through fabrication to on-site implementation, so what you approve on screen is what stands on the floor.",
    photo: "exhibitions-06",
    photoAlt: "Branded exhibition stall at a trade show",
  },
  {
    id: "promotional-units",
    title: "Promotional Units",
    line: "Small formats, big recall.",
    body: "Counter display units, branded umbrellas and kiosks, and character cut-outs that keep your brand in front of customers at the point of sale.",
    photo: "promotional-02",
    photoAlt: "Branded promotional umbrella and kiosk",
  },
  {
    id: "wall-painting",
    title: "Wall Painting & Digital Wall Print",
    line: "Where science fuses with art.",
    body: "Our specialisation: wall painting, high-rise wall painting, digital wall print and shutter branding, executed PAN India with accurate artwork reproduction, geo-tagged proof and systematic reporting.",
    points: [
      "35 million sq ft of wall painting executed for various brands",
      "Stencil-based, accurate reproduction of the approved artwork",
      "Geo-tagged photographs and reporting every 15 days",
      "Corrections wherever required within 7 days",
    ],
    photo: "wall-painting-13",
    photoAlt: "High-rise wall painting for a cement brand",
  },
];

// ---- How we work (process) ----
export const process: { t: string; d: string }[] = [
  { t: "Brief", d: "We understand your brand, the outlets or venues involved, and what the campaign needs to achieve." },
  { t: "Design & artwork", d: "Our in-house design team prepares layouts, 3D renditions and artworks for your approval." },
  { t: "Material & fabrication", d: "We recommend the right materials for look, durability and cost, and fabricate at trusted facilities." },
  { t: "Execution", d: "Installation and painting by our teams, coordinated with your local sales officers, anywhere in India." },
  { t: "Reporting", d: "Geo-tagged photographs and a tracker published every 15 days, so you can see progress outlet by outlet." },
  { t: "Corrections & billing", d: "Corrections wherever required within 7 days, and billing with photographs of 100% of the work." },
];

// ---- FAQ (answers from the company profile) ----
export const faqs: { q: string; a: string }[] = [
  { q: "Do you execute projects outside Mumbai?", a: "Yes. We execute PAN India, from a single outlet to national roll-outs, supported by a network of channel partners across major parts of the country." },
  { q: "Do you handle design as well as execution?", a: "Yes. Our in-house design team creates artworks, store layouts and 3D renditions, and the same team takes them through fabrication and installation." },
  { q: "How will I know the work has been done?", a: "Every wall and site is photographed with geo-tags, and we publish a progress tracker every 15 days. Billing comes with photographs of 100% of the painted walls." },
  { q: "What if something is not right on site?", a: "We make corrections wherever required within 7 days." },
  { q: "Can you advise on materials and budgets?", a: "Yes. Our material consultation balances aesthetics, durability and cost, using materials sourced from premium vendors and tested for quality." },
  { q: "How do we get started?", a: "Share your requirement through the enquiry form, WhatsApp or a call. We'll understand the brief and come back with ideas, a plan and a quote." },
];

// ---- Portfolio storytelling ----
// Captions come only from the AMS company profile (verified). Photos without a profile caption show their category.
export const captions: Record<string, string> = {
  "signages-01": "Facade signage – ACP with box letters",
  "signages-02": "Facade signage – ACP with box letters",
  "signages-03": "Facade signage – ACP with box letters",
  "signages-04": "Facade signage – ACP with box letters",
  "signages-05": "Backlit signage with printed fabric – Century Mattress",
  "signages-06": "Backlit signage with printed fabric – Century Mattress",
  "signages-07": "Shop signage",
  "signages-08": "Shop branding with digital print on shutter",
  "in-store-01": "Counter branding – sunboard with printed eco-solvent vinyl – HPCL",
  "in-store-02": "Counter-top branding – toughened glass with vinyl – HPCL",
  "in-store-03": "Sunboard with printed eco-solvent vinyl – Century Mattress",
  "in-store-04": "Sunboard with printed eco-solvent vinyl – Century Mattress",
  "fixtures-01": "Island fixtures for Navyasa by Liva – wood and metal display for contemporary sarees",
  "fixtures-02": "Display wall for ColourPlus at a multi-brand large-format store",
  "fixtures-03": "Display wall for ColourPlus at a multi-brand large-format store",
  "fixtures-04": "Complete store fixtures",
  "fixtures-05": "Complete store fixtures",
  "fixtures-06": "Shop-in-shop fixtures – modular wall bays and gondolas",
  "fixtures-07": "Shop-in-shop fixtures – modular wall bays and gondolas",
  "fixtures-08": "Shop-in-shop fixtures – modular wall bays and gondolas",
  "activations-01": "Dealer meet",
  "activations-02": "Dealer meet",
  "exhibitions-01": "Design rendition – exhibition stall",
  "exhibitions-02": "Design rendition – exhibition stall",
  "exhibitions-03": "Design rendition & implementation – exhibition stall",
  "exhibitions-04": "Design rendition & implementation – exhibition stall",
  "exhibitions-05": "Exhibition branding",
  "wall-painting-02": "Wall painting – artwork reproduction",
  "wall-painting-03": "Wall painting – artwork reproduction",
  "wall-painting-04": "Wall painting – artwork reproduction",
  "wall-painting-05": "Wall painting – artwork reproduction",
  "wall-painting-06": "Wall painting – artwork reproduction",
  "wall-painting-07": "Wall painting – artwork reproduction",
  "wall-painting-08": "Wall painting – artwork reproduction",
  "wall-painting-09": "Digital wall print",
  "wall-painting-10": "Digital wall print",
  "wall-painting-11": "Digital wall print",
  "wall-painting-12": "Digital wall print",
  "wall-painting-13": "High-rise wall painting",
};
export const captionFor = (p: Photo) => captions[p.src] ?? catLabel(p.cat);

export const chapters: Record<CatKey, { intro: string; lead: string }> = {
  signages: { intro: "Facade signage in ACP with box letters, backlit fabric signage and shutter branding that make outlets visible from the street.", lead: "signages-03" },
  "in-store": { intro: "Counter and counter-top branding, sunboard and vinyl graphics that carry the brand to the point of purchase.", lead: "in-store-01" },
  fixtures: { intro: "Island fixtures, display walls, complete store fixtures and shop-in-shop systems built for high-traffic retail.", lead: "fixtures-01" },
  "visual-branding": { intro: "Backlit displays, window and wall graphics and standees that bring campaigns into the store.", lead: "visual-branding-02" },
  activations: { intro: "Dealer meets and on-ground activations, including in rural and semi-urban markets.", lead: "activations-01" },
  exhibitions: { intro: "Exhibition stalls taken from 3D design rendition through fabrication to on-site build.", lead: "exhibitions-08" },
  promotional: { intro: "Counter display units, branded umbrellas, kiosks and character cut-outs.", lead: "promotional-02" },
  "wall-painting": { intro: "Wall painting, high-rise walls and digital wall print, reproduced accurately from the approved artwork, PAN India.", lead: "wall-painting-13" },
};
