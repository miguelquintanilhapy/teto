import type { MetadataRoute } from "next";

/** Endereço público do app (o site de apresentação fica em `site/`, com endereço próprio). */
export const APP_URL = "https://tetobr.vercel.app";

/**
 * Todas as telas do app, para um leitor (pessoa ou IA) achar cada uma. São dados fictícios de demonstração, então
 * nada aqui é privado; só a API (`/api/`) fica fora (ver `robots.ts`).
 */
export const TELAS_PUBLICAS = [
  "/",
  "/simular",
  "/historico",
  "/enviar",
  "/lancar",
  "/extrato",
  "/relatorio",
  "/alertas",
  "/regras",
  "/ia",
  "/perfil",
  "/instalar",
  "/primeiros-passos",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return TELAS_PUBLICAS.map((caminho) => ({ url: `${APP_URL}${caminho}`, changeFrequency: "monthly" }));
}
