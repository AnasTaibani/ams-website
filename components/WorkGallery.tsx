import CircularGallery, { type GalleryItem } from "@/components/ui/circular-gallery";
import { captionFor, catLabel, img, photos } from "@/lib/site";

// One or two real AMS projects from every category. Captions come only from the
// company profile; where none exists the category name is used instead.
const picks = [
  "fixtures-01", "signages-05", "exhibitions-03", "wall-painting-13", "in-store-01", "activations-01",
  "fixtures-02", "visual-branding-02", "exhibitions-08", "promotional-01", "signages-03", "wall-painting-03",
];

export const workItems: GalleryItem[] = picks.map((src) => {
  const p = photos.find((x) => x.src === src)!;
  return { image: img(src), imageSm: img(src, "sm"), label: catLabel(p.cat), text: captionFor(p), width: p.w, height: p.h };
});

export default function WorkGallery({ priority = false }: { priority?: boolean }) {
  return <CircularGallery items={workItems} priority={priority} />;
}
