import type { MetadataRoute } from "next";
import { SITE_URL, nav } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map((n) => ({ url: `${SITE_URL}${n.href}`, changeFrequency: "monthly", priority: n.href === "/" ? 1 : 0.7 }));
}
