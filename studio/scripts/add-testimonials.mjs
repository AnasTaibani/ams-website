/**
 * Adds the two verified client testimonials to Sanity (wording exactly as approved).
 *
 *   cd studio
 *   npx sanity exec scripts/add-testimonials.mjs --with-user-token
 *
 * Safe to run more than once: the two testimonials have fixed IDs and are simply replaced.
 * Any other testimonials (e.g. a sample added during the demo) are left alone; delete those in the Studio.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LexoRank } from "lexorank";
import { getCliClient } from "sanity/cli";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const content = JSON.parse(readFileSync(join(root, "content", "content.json"), "utf8"));
const client = getCliClient({ apiVersion: "2025-02-19" });

const ids = { "Satish Konar": "testimonial-satish-konar", "Mayur Pisat": "testimonial-mayur-pisat" };
let rank = LexoRank.min();
const tx = client.transaction();
for (const t of content.testimonials) {
  const _id = ids[t.name];
  if (!_id) continue;
  rank = rank.genNext().genNext();
  const doc = { _id, _type: "testimonial", quote: t.quote, name: t.name, role: t.role, company: t.company, orderRank: rank.toString() };
  if (t.logo?.url?.includes("/clients/")) {
    const clientId = `client-${t.logo.url.split("/").pop().replace(".webp", "")}`;
    if (await client.getDocument(clientId)) doc.client = { _type: "reference", _ref: clientId };
  }
  tx.createOrReplace(doc);
  console.log(`✓ ${t.name} (${t.company})${doc.client ? " with logo" : ""}`);
}
await tx.commit();
console.log("Done. Open the Studio → Testimonials to check, then press Publish website.");
