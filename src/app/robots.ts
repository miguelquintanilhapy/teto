import type { MetadataRoute } from "next";
import { APP_URL } from "./sitemap";

/** Robôs de IA que liberamos com nome, para a política ficar explícita (a regra geral já libera todos). */
const ROBOS_DE_IA = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Google-Extended", "PerplexityBot", "CCBot"];

/** As telas ficam abertas a rastreadores e agentes de IA (dados fictícios); a API devolve JSON e não é para indexar. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: ROBOS_DE_IA, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${APP_URL}/sitemap.xml`,
  };
}
