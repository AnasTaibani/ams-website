// The four portfolio groups (one per main service). Their documents use fixed IDs
// (category-<key>) so the Studio can show a drag-to-reorder photo list for each one.
export const CATEGORIES = [
  { key: "retail-branding", title: "Retail Branding" },
  { key: "ooh-advertising", title: "OOH Advertising" },
  { key: "activation-events-exhibitions", title: "Activation, Events & Exhibitions" },
  { key: "rural-marketing", title: "Rural Marketing" },
] as const;
