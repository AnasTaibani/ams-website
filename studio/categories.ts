// The eight portfolio categories. Their documents use fixed IDs (category-<key>)
// so the Studio can show a drag-to-reorder photo list for each one.
export const CATEGORIES = [
  { key: "signages", title: "Signages" },
  { key: "in-store", title: "In-store Branding" },
  { key: "fixtures", title: "Fixtures & Fit-outs" },
  { key: "visual-branding", title: "Visual Branding" },
  { key: "activations", title: "Dealer Meets & Activations" },
  { key: "exhibitions", title: "Exhibitions" },
  { key: "promotional", title: "Promotional Units" },
  { key: "wall-painting", title: "Wall Painting" },
] as const;
