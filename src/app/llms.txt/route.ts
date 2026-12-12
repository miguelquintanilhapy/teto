import { APP_URL } from "../sitemap";

const SITE = "https://teto-site-miguel-4144.vercel.app/";
const REPO = "https://github.com/miguelquintanilhapy/teto";

/** Mapa do app em texto simples para agentes de IA (convenção llms.txt): o que é cada tela e o que dá para fazer. */
export function GET(): Response {
  const corpo = `# Teto (app)

> Teto mostra a quem é MEI quanto falta para o limite anual de faturamento, antes de estourar. Esta é a demonstração: abre direto, sem login, com um MEI fictício ("Doces da Marta MEI") e dados fictícios. A IA só lê as notas; o código decide limite, risco e avisos.

## Telas

- [Painel](${APP_URL}/): faturamento do ano, faixa de risco, quanto ainda cabe, previsão de quando o limite será ultrapassado e o vencimento do DAS.
- [Simular](${APP_URL}/simular): digite o valor de uma venda e veja quanto ainda cabe, ou quanto a venda passa do limite, com o custo estimado.
- [Histórico](${APP_URL}/historico): lançamentos mês a mês, com busca e filtro; cada lançamento pode ser corrigido ou cancelado.
- [Enviar nota](${APP_URL}/enviar): foto ou PDF de nota, recibo ou comprovante de Pix; a IA lê e você confere antes de confirmar.
- [Lançar sem nota](${APP_URL}/lancar): registra à mão uma venda em dinheiro ou Pix.
- [Extrato](${APP_URL}/extrato): cruza o CSV do banco (Inter, Nubank ou PicPay), lido no navegador, com as receitas.
- [Relatório](${APP_URL}/relatorio): receita do ano mês a mês, em CSV ou PDF.
- [Avisos](${APP_URL}/alertas): e-mail ao cruzar 80%, 90%, 100% e 120% do limite.
- [Regras](${APP_URL}/regras): limite, tolerância de 20% e DAS, em português.
- [Como a IA lê](${APP_URL}/ia): modelos usados, cota do dia e o caminho de cada leitura.
- [Mais](${APP_URL}/perfil): o MEI, tema claro ou escuro, ocultar valores e atalhos.

## Para quem lê o código

- [Site de apresentação](${SITE}): o que é, para quem e perguntas frequentes.
- [Repositório (licença MIT)](${REPO}): o app em \`src/\`, as regras do MEI em \`src/core\` (código puro, testado), o site em \`site/\`.
- Rotas que gravam dados têm limite por IP e checagem de origem; o cron de avisos exige segredo. Detalhes em \`docs/SEGURANCA.md\`.
`;
  return new Response(corpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
