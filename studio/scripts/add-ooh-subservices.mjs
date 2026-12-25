/**
 * Adds "Hoardings & Billboards" and "Bus Shelter Branding" as sub-services under
 * OOH Advertising in Sanity. Keeps the sub-services already there (and any edits made
 * in the Studio) and skips a name that is already listed, so it is safe to run twice.
 *
 *   cd studio
 *   npx sanity exec scripts/add-ooh-subservices.mjs --with-user-token
 */
import { randomUUID } from "node:crypto";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });
const ID = "service-ooh-advertising";
const NEW = ["Hoardings & Billboards", "Bus Shelter Branding"];

const doc = await client.getDocument(ID);
if (!doc) throw new Error(`${ID} not found. Is the Studio pointing at the right project?`);
const draft = await client.getDocument(`drafts.${ID}`);
const have = new Set((doc.subs || []).map((u) => u.title));
const add = NEW.filter((t) => !have.has(t)).map((title) => ({ _type: "subService", _key: randomUUID().slice(0, 12), title }));
if (!add.length) { console.log("Both sub-services are already there. Nothing to do."); process.exit(0); }

const tx = client.transaction().patch(ID, (p) => p.setIfMissing({ subs: [] }).append("subs", add));
// An unpublished edit open in the Studio would otherwise hide these when it is published
if (draft) tx.patch(`drafts.${ID}`, (p) => p.setIfMissing({ subs: [] }).append("subs", add.filter((a) => !(draft.subs || []).some((u) => u.title === a.title))));
await tx.commit();
add.forEach((a) => console.log(`✓ ${a.title} → OOH Advertising`));
console.log("Done. Press Publish website in the Studio to update the live site.");
