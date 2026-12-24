/**
 * Runs before `next build`. If the Sanity CMS is connected (SANITY_PROJECT_ID is set),
 * it downloads the published content and writes it to content/content.json, which
 * the website is built from. If Sanity isn't set up, or can't be reached, the build
 * carries on with the content already in content/content.json, so the site never breaks.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(root, "content", "content.json");

// Read .env.local / .env for local builds (Vercel passes real env vars)
for (const f of [".env.local", ".env"]) {
  const p = join(root, f);
  if (!existsSync(p)) continue;
  for (const line of readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const projectId = process.env.SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || "production";
const log = (m) => console.log(`[content] ${m}`);

if (!projectId && !process.env.SANITY_MOCK_RESPONSE) {
  log("Sanity not configured (no SANITY_PROJECT_ID). Building with content/content.json as it is.");
  process.exit(0);
}

const img = `{"id": asset->_id, "url": asset->url, "w": asset->metadata.dimensions.width, "h": asset->metadata.dimensions.height}`;
const QUERY = `{
  "settings": *[_id == "siteSettings"][0]{companyName, shortName, phone, whatsappNumber, email, city, tagline, stats[]{value, suffix, label}, "featured": featured[]._ref},
  "services": *[_type == "service" && defined(photo.asset)] | order(orderRank){title, "id": slug.current, line, body, points, subs[]{title, body}, "photo": photo{alt, ...${img}}},
  "faqs": *[_type == "faq"] | order(orderRank){"q": question, "a": answer},
  "categories": *[_type == "category"] | order(orderRank){"key": slug.current, "label": title, intro, "lead": leadPhoto._ref},
  "photos": *[_type == "photo" && defined(image.asset) && defined(category->slug.current)] | order(orderRank){_id, caption, tag, "cat": category->slug.current, "image": image${img}},
  "clients": *[_type == "client" && defined(logo.asset)] | order(orderRank){_id, name, "logo": logo${img}},
  "testimonials": *[_type == "testimonial"] | order(orderRank){quote, name, role, company, highlights, "logo": client->{name, "img": logo${img}}}
}`;

// Sanity image CDN: resized, served as WebP/AVIF where supported
const cdn = (url, w) => `${url}?w=${w}&q=80&fit=max&auto=format`;

async function load() {
  if (process.env.SANITY_MOCK_RESPONSE) return JSON.parse(readFileSync(process.env.SANITY_MOCK_RESPONSE, "utf8")).result;
  const url = `https://${projectId}.api.sanity.io/v2025-02-19/data/query/${dataset}?query=${encodeURIComponent(QUERY)}&perspective=published`;
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`Sanity responded ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()).result;
}

function transform(d) {
  const s = d.settings;
  if (!s) throw new Error('No "Company details" document published yet');
  const photos = d.photos.map((p) => ({ src: p._id, url: cdn(p.image.url, 1600), urlSm: cdn(p.image.url, 720), w: p.image.w, h: p.image.h, cat: p.cat, tag: p.tag || "", caption: p.caption || "" }));
  if (!photos.length) throw new Error("No portfolio photos published yet");
  if (!d.services.length) throw new Error("No services published yet");
  return {
    source: "sanity",
    company: { name: s.companyName, short: s.shortName || "AMS", phone: s.phone, whatsappNumber: s.whatsappNumber, email: s.email, city: s.city || "", tagline: s.tagline || "" },
    stats: (s.stats || []).map((x) => ({ value: x.value ?? 0, suffix: x.suffix || "", label: x.label || "" })),
    services: d.services.map((x) => ({ id: x.id, title: x.title, line: x.line || "", body: x.body || "", points: x.points || [], subs: (x.subs || []).map((u) => ({ title: u.title, body: u.body || "" })), photo: { src: x.photo.id, url: cdn(x.photo.url, 1600), urlSm: cdn(x.photo.url, 720), alt: x.photo.alt || x.title } })),
    faqs: d.faqs,
    categories: d.categories.map((c) => ({ key: c.key, label: c.label, intro: c.intro || "", lead: c.lead || "" })),
    photos,
    clients: d.clients.map((c) => ({ name: c.name, src: c._id, url: cdn(c.logo.url, 400), w: c.logo.w, h: c.logo.h })),
    testimonials: d.testimonials.map((t) => ({ quote: t.quote, name: t.name, role: t.role || "", company: t.company || "", highlights: t.highlights || [], logo: t.logo?.img?.url ? { url: cdn(t.logo.img.url, 240), w: t.logo.img.w, h: t.logo.img.h, alt: t.logo.name || t.company || "" } : null })),
    featured: s.featured || [],
  };
}

try {
  const content = transform(await load());
  writeFileSync(OUT, JSON.stringify(content, null, 2) + "\n");
  log(`Loaded from Sanity (${dataset}): ${content.photos.length} photos, ${content.services.length} services, ${content.clients.length} clients, ${content.testimonials.length} testimonials.`);
} catch (err) {
  // Never fail the build because of the CMS; keep the last good content.
  console.warn(`[content] WARNING: couldn't load from Sanity (${err.message}). Building with the existing content/content.json instead.`);
}
