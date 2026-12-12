/** Endereço público do app. O site só aponta para ele; não importa nada do código do app. */
export const APP_URL = "https://tetobr.vercel.app/";

/** Endereço público deste site de apresentação (sitemap, robots e dados estruturados). */
export const SITE_PUBLIC_URL = "https://teto-site-miguel-4144.vercel.app";

export const SITE_DESCRIPTION =
  "O Teto soma o que o MEI fatura, mostra quanto ainda cabe no limite anual e avisa antes de passar dele. Projeto do Hack Brasil 2026.";

/** Repositório público do projeto (licença MIT). */
export const REPO_URL = "https://github.com/miguelquintanilhapy/teto";

/** Seções da página, na ordem: atalhos do cabeçalho e do rodapé. */
export const SECTIONS = [
  { id: "recursos", label: "Demonstração" },
  { id: "problema", label: "O problema" },
  { id: "ia", label: "IA" },
  { id: "como-usar", label: "Como usar" },
  { id: "para-quem", label: "Para quem" },
  { id: "quem-somos", label: "Quem somos" },
] as const;
