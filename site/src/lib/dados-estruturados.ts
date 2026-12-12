import { FAQ } from "./faq";
import { APP_URL, SITE_DESCRIPTION, SITE_PUBLIC_URL } from "./links";

/** Dados estruturados da página inicial: o produto (`SoftwareApplication`) e as perguntas frequentes (`FAQPage`). */
export function dadosEstruturados(): object[] {
  return [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Teto",
      description: SITE_DESCRIPTION,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web (navegador, no celular e no computador)",
      inLanguage: "pt-BR",
      url: APP_URL,
      sameAs: [SITE_PUBLIC_URL],
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map(({ pergunta, resposta }) => ({
        "@type": "Question",
        name: pergunta,
        acceptedAnswer: { "@type": "Answer", text: resposta },
      })),
    },
  ];
}

/** Serializa para dentro de um `<script>`: o `<` vira `<` para o texto nunca fechar a tag. */
export function serializarJsonLd(dados: object[]): string {
  return JSON.stringify(dados).replace(/</g, "\\u003c");
}
