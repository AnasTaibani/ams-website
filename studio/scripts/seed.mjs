/**
 * One-time import of the website's current content into Sanity.
 *
 *   cd studio
 *   npm run seed          (runs: sanity exec scripts/seed.mjs --with-user-token)
 *
 * Uses your own Sanity login, so no API token is needed. Safe to run again:
 * documents have fixed IDs and are replaced, and Sanity skips images it already has.
 * NOTE: running it again overwrites edits made in the Studio with the website's
 * built-in content, so only run it once, before Sajee starts editing.
 */
import { createReadStream, existsSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LexoRank } from "lexorank";
import { getCliClient } from "sanity/cli";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const content = JSON.parse(readFileSync(join(root, "content", "content.json"), "utf8"));
const client = getCliClient({ apiVersion: "2025-02-19" });

// Ranks in the format the drag-and-drop ordering plugin uses
const ranks = (n) => {
  const out = [];
  let r = LexoRank.min();
  for (let i = 0; i < n; i++) { r = r.genNext().genNext(); out.push(r.toString()); }
  return out;
};

const assetCache = new Map();
async function upload(publicPath) {
  if (assetCache.has(publicPath)) return assetCache.get(publicPath);
  const file = join(root, "public", publicPath.replace(/^\//, ""));
  if (!existsSync(file)) throw new Error(`Missing image file: ${file}`);
  const asset = await client.assets.upload("image", createReadStream(file), { filename: basename(file) });
  assetCache.set(publicPath, asset._id);
  return asset._id;
}
const image = (assetId, extra = {}) => ({ _type: "image", asset: { _type: "reference", _ref: assetId }, ...extra });
const ref = (id) => ({ _type: "reference", _ref: id });
const key = (i) => `k${i.toString(36)}${Math.random().toString(36).slice(2, 8)}`;

async function run() {
  console.log(`Seeding project ${client.config().projectId} / ${client.config().dataset}`);

  // 1. Categories (without lead photo yet: photos don't exist)
  const catRanks = ranks(content.categories.length);
  let tx = client.transaction();
  content.categories.forEach((c, i) =>
    tx.createOrReplace({ _id: `category-${c.key}`, _type: "category", title: c.label, slug: { _type: "slug", current: c.key }, intro: c.intro, orderRank: catRanks[i] }),
  );
  await tx.commit();
  console.log(`✓ ${content.categories.length} categories`);

  // 2. Photos (ranked within each category)
  const byCat = {};
  for (const p of content.photos) (byCat[p.cat] ??= []).push(p);
  let done = 0;
  for (const [cat, list] of Object.entries(byCat)) {
    const r = ranks(list.length);
    tx = client.transaction();
    for (const [i, p] of list.entries()) {
      const assetId = await upload(p.url);
      tx.createOrReplace({ _id: `photo-${p.src}`, _type: "photo", image: image(assetId), category: ref(`category-${cat}`), caption: p.caption || undefined, orderRank: r[i] });
      done++;
      process.stdout.write(`\r  uploading photos ${done}/${content.photos.length}`);
    }
    await tx.commit();
  }
  console.log(`\n✓ ${done} photos`);

  // 3. Lead photo for each category
  tx = client.transaction();
  for (const c of content.categories) if (c.lead) tx.patch(`category-${c.key}`, (p) => p.set({ leadPhoto: ref(`photo-${c.lead}`) }));
  await tx.commit();

  // 4. Services
  const svcRanks = ranks(content.services.length);
  tx = client.transaction();
  for (const [i, s] of content.services.entries()) {
    const assetId = await upload(s.photo.url);
    tx.createOrReplace({ _id: `service-${s.id}`, _type: "service", title: s.title, slug: { _type: "slug", current: s.id }, line: s.line, body: s.body, points: s.points, photo: image(assetId, { alt: s.photo.alt }), orderRank: svcRanks[i] });
  }
  await tx.commit();
  console.log(`✓ ${content.services.length} services`);

  // 5. Client logos
  const cliRanks = ranks(content.clients.length);
  tx = client.transaction();
  for (const [i, c] of content.clients.entries()) {
    const assetId = await upload(c.url);
    tx.createOrReplace({ _id: `client-${c.src}`, _type: "client", name: c.name, logo: image(assetId), orderRank: cliRanks[i] });
  }
  await tx.commit();
  console.log(`✓ ${content.clients.length} client logos`);

  // 6. FAQs and testimonials
  const faqRanks = ranks(content.faqs.length);
  tx = client.transaction();
  content.faqs.forEach((f, i) => tx.createOrReplace({ _id: `faq-${i + 1}`, _type: "faq", question: f.q, answer: f.a, orderRank: faqRanks[i] }));
  const tRanks = ranks(content.testimonials.length);
  content.testimonials.forEach(({ logo, ...t }, i) => tx.createOrReplace({ _id: `testimonial-${i + 1}`, _type: "testimonial", ...t, ...(logo?.url?.includes("/clients/") ? { client: ref(`client-${logo.url.split("/").pop().replace(".webp", "")}`) } : {}), orderRank: tRanks[i] }));
  await tx.commit();
  console.log(`✓ ${content.faqs.length} FAQs, ${content.testimonials.length} testimonials`);

  // 7. Company details, home-page numbers and 3D gallery picks
  const co = content.company;
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    companyName: co.name,
    shortName: co.short,
    phone: co.phone,
    whatsappNumber: co.whatsappNumber,
    email: co.email,
    city: co.city,
    tagline: co.tagline,
    stats: content.stats.map((s, i) => ({ _type: "stat", _key: key(i), value: s.value, suffix: s.suffix, label: s.label })),
    featured: content.featured.map((src, i) => ({ ...ref(`photo-${src}`), _key: key(i) })),
  });
  console.log("✓ Company details, home-page numbers and 3D gallery");
  console.log("\nAll done. Open the Studio to check everything is there.");
}

run().catch((err) => {
  console.error("\nSeeding failed:", err.message);
  process.exit(1);
});
