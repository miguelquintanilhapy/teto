import type { MetadataRoute } from "next";
import { APP_URL } from "./sitemap";

/** As telas ficam abertas a rastreadores e agentes de IA (dados fictícios); a API devolve JSON e não é para indexar. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${APP_URL}/sitemap.xml`,
    host: APP_URL,
  };
}
