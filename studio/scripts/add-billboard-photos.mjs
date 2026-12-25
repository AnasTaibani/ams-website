/**
 * Adds the four billboard and bus-shelter photos (ooh-01 to ooh-04) to the OOH Advertising
 * group in Sanity, after the photos already there. Touches nothing else, so edits made in
 * the Studio are kept. Safe to run again: it replaces the same four photos.
 *
 *   cd studio
 *   npx sanity exec scripts/add-billboard-photos.mjs --with-user-token
 */
import { createReadStream, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LexoRank } from "lexorank";
import { getCliClient } from "sanity/cli";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const content = JSON.parse(readFileSync(join(root, "content", "content.json"), "utf8"));
const client = getCliClient({ apiVersion: "2025-02-19" });
const SRCS = ["ooh-01", "ooh-02", "ooh-03", "ooh-04"];
const CAT = "category-ooh-advertising";

const ranks = await client.fetch(`*[_type == "photo" && category._ref == $cat && !(_id in path("drafts.**"))] | order(orderRank desc)[0].orderRank`, { cat: CAT });
let rank = ranks ? LexoRank.parse(ranks) : LexoRank.min();
const tx = client.transaction();
for (const src of SRCS) {
  const p = content.photos.find((x) => x.src === src);
  if (!p) throw new Error(`${src} missing from content.json`);
  const file = join(root, "public", p.url.replace(/^\//, ""));
  const asset = await client.assets.upload("image", createReadStream(file), { filename: basename(file) });
  rank = rank.genNext().genNext();
  tx.createOrReplace({ _id: `photo-${src}`, _type: "photo", image: { _type: "image", asset: { _type: "reference", _ref: asset._id } }, category: { _type: "reference", _ref: CAT }, tag: p.tag, caption: p.caption || undefined, orderRank: rank.toString() });
  console.log(`✓ ${src} → OOH Advertising`);
}
await tx.commit();
console.log("Done. Press Publish website in the Studio to update the live site.");
