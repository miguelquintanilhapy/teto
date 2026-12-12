import type { MetadataRoute } from "next";

/** Endereço público do app (o site de apresentação fica em `site/`, com endereço próprio). */
export const APP_URL = "https://tetobr.vercel.app";

/** Só as telas que explicam o produto; as de dados do usuário ficam de fora (ver `robots.ts`). */
export const TELAS_PUBLICAS = ["/", "/simular", "/regras", "/ia", "/instalar"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return TELAS_PUBLICAS.map((caminho) => ({ url: `${APP_URL}${caminho}`, changeFrequency: "monthly" }));
}
