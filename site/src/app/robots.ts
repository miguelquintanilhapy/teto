import type { MetadataRoute } from "next";
import { SITE_PUBLIC_URL } from "@/lib/links";

/** Robôs de IA que liberamos com nome, para a política ficar explícita (a regra geral já libera todos). */
const ROBOS_DE_IA = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Google-Extended", "PerplexityBot", "CCBot"];

/** Tudo é público: rastreadores comuns e de IA podem ler o site inteiro. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }, { userAgent: ROBOS_DE_IA, allow: "/" }],
    sitemap: `${SITE_PUBLIC_URL}/sitemap.xml`,
  };
}
