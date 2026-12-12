import type { MetadataRoute } from "next";
import { APP_URL } from "./sitemap";

/** Telas de dados e rotas da API ficam fora dos buscadores; as telas que explicam o produto ficam abertas. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/historico", "/extrato", "/relatorio", "/perfil", "/alertas", "/enviar", "/lancar"],
      },
    ],
    sitemap: `${APP_URL}/sitemap.xml`,
    host: APP_URL,
  };
}
