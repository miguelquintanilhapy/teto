import { APP_URL, REPO_URL, SITE_PUBLIC_URL } from "@/lib/links";
import { FAQ } from "@/lib/faq";

export const dynamic = "force-static";

/** Resumo do projeto em texto simples para leitores de IA (convenção llms.txt). */
export function GET(): Response {
  const perguntas = FAQ.map(({ pergunta, resposta }) => `### ${pergunta}\n${resposta}`).join("\n\n");
  const corpo = `# Teto

> Teto mostra a quem é MEI quanto falta para o limite anual de faturamento, antes de estourar. A IA só lê a nota; o código decide o limite, o risco e os avisos. Projeto do Hack Brasil 2026, trilha Pagamentos & finanças.

## Links

- [App (demonstração, sem login, dados fictícios)](${APP_URL}): o painel, o simulador "e se eu aceitar uma venda de R$ X?", o histórico e o relatório do ano.
- [Site de apresentação](${SITE_PUBLIC_URL}/): o que o Teto faz, para quem e como usar.
- [Código-fonte (licença MIT)](${REPO_URL}): o app em \`src/\`, o site em \`site/\`.

## Perguntas frequentes

${perguntas}
`;
  return new Response(corpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
