import CircularGallery, { type GalleryItem } from "@/components/ui/circular-gallery";
import { captionFor, catLabel, featuredPhotos, tagFor } from "@/lib/site";

// Photos marked "Show in 3D gallery" in the CMS (or the default picks).
// Captions come only from the content; where none exists the category name is used.
export const workItems: GalleryItem[] = featuredPhotos.slice(0, 16).map((p) => ({
  image: p.url, imageSm: p.urlSm, label: p.caption ? tagFor(p) : catLabel(p.cat), text: captionFor(p), width: p.w, height: p.h,
}));

export default function WorkGallery({ priority = false }: { priority?: boolean }) {
  return <CircularGallery items={workItems} priority={priority} />;
}
