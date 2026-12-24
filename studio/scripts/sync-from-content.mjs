/**
 * Makes Sanity match the website's content/content.json (Dec 2026 restructure):
 * 4 main services with sub-services, 4 portfolio groups, the curated 41 photos,
 * GP Petroleums logo, testimonials with highlights, updated 3D gallery picks.
 *
 *   cd studio
 *   npx sanity exec scripts/sync-from-content.mjs --with-user-token
 *
 * It REPLACES the Studio content with content.json: anything edited in the Studio
 * since the last import (captions, company details, test testimonials, extra photos)
 * is overwritten or removed. Images Sanity already has are not uploaded again.
 */
import { createReadStream, existsSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LexoRank } from "lexorank";
import { getCliClient } from "sanity/cli";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const content = JSON.parse(readFileSync(join(root, "content", "content.json"), "utf8"));
const client = getCliClient({ apiVersion: "2025-02-19" });

const ranks = (n) => { const out = []; let r = LexoRank.min(); for (let i = 0; i < n; i++) { r = r.genNext().genNext(); out.push(r.toString()); } return out; };
const ref = (id) => ({ _type: "reference", _ref: id });
const key = (i) => `k${i.toString(36)}${Math.random().toString(36).slice(2, 8)}`;
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const cache = new Map();
async function upload(publicPath) {
  const clean = publicPath.split("?")[0];
  if (cache.has(clean)) return cache.get(clean);
  const file = join(root, "public", clean.replace(/^\//, ""));
  if (!existsSync(file)) throw new Error(`Missing image file: ${file}`);
  const asset = await client.assets.upload("image", createReadStream(file), { filename: basename(file) });
  cache.set(clean, asset._id);
  return asset._id;
}
const image = (assetId, extra = {}) => ({ _type: "image", asset: ref(assetId), ...extra });

/** Delete every document of `type` whose ID (or draft ID) isn't in `keep`. */
async function prune(type, keep) {
  const ids = await client.fetch(`*[_type == $type]._id`, { type });
  const stale = ids.filter((id) => !keep.has(id.replace(/^drafts\./, "")) || id.startsWith("drafts."));
  if (!stale.length) return 0;
  const tx = client.transaction();
  for (const id of stale) tx.delete(id);
  await tx.commit();
  return stale.filter((id) => !id.startsWith("drafts.")).length;
}

async function run() {
  console.log(`Syncing project ${client.config().projectId} / ${client.config().dataset} with content.json\n`);

  // 1. The four portfolio groups (lead photos are added once photos exist)
  const catRanks = ranks(content.categories.length);
  let tx = client.transaction();
  content.categories.forEach((c, i) =>
    tx.createOrReplace({ _id: `category-${c.key}`, _type: "category", title: c.label, slug: { _type: "slug", current: c.key }, intro: c.intro, orderRank: catRanks[i] }),
  );
  await tx.commit();
  console.log(`✓ ${content.categories.length} portfolio groups`);

  // 2. Photos, ranked within each group
  const byCat = {};
  for (const p of content.photos) (byCat[p.cat] ??= []).push(p);
  let done = 0;
  for (const [cat, list] of Object.entries(byCat)) {
    const r = ranks(list.length);
    tx = client.transaction();
    for (const [i, p] of list.entries()) {
      tx.createOrReplace({ _id: `photo-${p.src}`, _type: "photo", image: image(await upload(p.url)), category: ref(`category-${cat}`), tag: p.tag || undefined, caption: p.caption || undefined, orderRank: r[i] });
      process.stdout.write(`\r  photos ${++done}/${content.photos.length}`);
    }
    await tx.commit();
  }
  console.log(`\n✓ ${done} photos`);

  // 3. Company details, home numbers and 3D gallery (stops pointing at removed photos)
  const co = content.company;
  await client.createOrReplace({
    _id: "siteSettings", _type: "siteSettings",
    companyName: co.name, shortName: co.short, phone: co.phone, whatsappNumber: co.whatsappNumber, email: co.email, city: co.city, tagline: co.tagline,
    stats: content.stats.map((s, i) => ({ _type: "stat", _key: key(i), value: s.value, suffix: s.suffix, label: s.label })),
    featured: content.featured.map((src, i) => ({ ...ref(`photo-${src}`), _key: key(i) })),
  });
  console.log("✓ Company details and 3D gallery");

  // 4. Remove old/duplicate photos, then the old groups.
  //    Old groups point at their lead photo and photos point at their group, so break that link first.
  const keepCats = new Set(content.categories.map((c) => `category-${c.key}`));
  const oldCats = (await client.fetch(`*[_type == "category" && defined(leadPhoto)]._id`)).filter((id) => !keepCats.has(id) || id.startsWith("drafts."));
  if (oldCats.length) { tx = client.transaction(); for (const id of oldCats) tx.patch(id, (p) => p.unset(["leadPhoto"])); await tx.commit(); }
  const removedPhotos = await prune("photo", new Set(content.photos.map((p) => `photo-${p.src}`)));
  const removedCats = await prune("category", keepCats);
  console.log(`✓ Removed ${removedCats} old categories and ${removedPhotos} photos`);

  // 5. Lead photo per group
  tx = client.transaction();
  for (const c of content.categories) if (c.lead) tx.patch(`category-${c.key}`, (p) => p.set({ leadPhoto: ref(`photo-${c.lead}`) }));
  await tx.commit();

  // 6. Services: four main ones with sub-services
  const svcRanks = ranks(content.services.length);
  tx = client.transaction();
  for (const [i, s] of content.services.entries()) {
    tx.createOrReplace({
      _id: `service-${s.id}`, _type: "service", title: s.title, slug: { _type: "slug", current: s.id }, line: s.line, body: s.body, points: s.points,
      subs: (s.subs || []).map((u, k) => ({ _type: "subService", _key: key(k), title: u.title, body: u.body || undefined })),
      photo: image(await upload(s.photo.url), { alt: s.photo.alt }), orderRank: svcRanks[i],
    });
  }
  await tx.commit();
  const removedSvc = await prune("service", new Set(content.services.map((s) => `service-${s.id}`)));
  console.log(`✓ ${content.services.length} services (removed ${removedSvc} old ones)`);

  // 7. Client logos (adds GP Petroleums)
  const cliRanks = ranks(content.clients.length);
  tx = client.transaction();
  for (const [i, c] of content.clients.entries()) tx.createOrReplace({ _id: `client-${c.src}`, _type: "client", name: c.name, logo: image(await upload(c.url)), orderRank: cliRanks[i] });
  await tx.commit();
  console.log(`✓ ${content.clients.length} client logos`);

  // 8. Testimonials (only the verified ones) and FAQs
  const tRanks = ranks(content.testimonials.length);
  const tIds = new Set();
  tx = client.transaction();
  for (const [i, t] of content.testimonials.entries()) {
    const _id = `testimonial-${slugify(t.name)}`;
    tIds.add(_id);
    const logoClient = t.logo?.url ? content.clients.find((c) => c.url === t.logo.url) : null;
    tx.createOrReplace({ _id, _type: "testimonial", quote: t.quote, name: t.name, role: t.role, company: t.company, highlights: t.highlights || [], ...(logoClient ? { client: ref(`client-${logoClient.src}`) } : {}), orderRank: tRanks[i] });
  }
  const fRanks = ranks(content.faqs.length);
  content.faqs.forEach((f, i) => tx.createOrReplace({ _id: `faq-${i + 1}`, _type: "faq", question: f.q, answer: f.a, orderRank: fRanks[i] }));
  await tx.commit();
  const removedT = await prune("testimonial", tIds);
  console.log(`✓ ${content.testimonials.length} testimonials (removed ${removedT} others), ${content.faqs.length} FAQs`);

  console.log("\nAll done. Deploy the Studio (npx sanity deploy), then press Publish website.");
}

run().catch((err) => {
  console.error("\nSync failed:", err.message);
  process.exit(1);
});
