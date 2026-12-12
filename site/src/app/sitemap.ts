import type { MetadataRoute } from "next";
import { SITE_PUBLIC_URL } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_PUBLIC_URL}/`, changeFrequency: "monthly", priority: 1 }];
}
