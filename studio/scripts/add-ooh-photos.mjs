/**
 * Adds three more photos to the OOH Advertising group in Sanity, matching content.json:
 * the street view of the rooftop hoarding (wall-painting-14) and the two water-tank
 * digital wall prints (wall-painting-11 moves here from Rural Marketing; wall-painting-12 is added).
 * Touches nothing else, so edits made in the Studio are kept.
 *
 *   cd studio
 *   npx sanity exec scripts/add-ooh-photos.mjs --with-user-token
 */
import { createReadStream, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { LexoRank } from "lexorank";
import { getCliClient } from "sanity/cli";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const content = JSON.parse(readFileSync(join(root, "content", "content.json"), "utf8"));
const client = getCliClient({ apiVersion: "2025-02-19" });
const SRCS = ["wall-painting-14", "wall-painting-11", "wall-painting-12"];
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
