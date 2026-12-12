import type { MetadataRoute } from "next";
import { SITE_PUBLIC_URL } from "@/lib/links";

/** Tudo é público: rastreadores comuns e de IA podem ler o site inteiro. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_PUBLIC_URL}/sitemap.xml`,
    host: SITE_PUBLIC_URL,
  };
}
