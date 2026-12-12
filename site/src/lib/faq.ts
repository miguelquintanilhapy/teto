/**
 * Perguntas frequentes: a fonte única do que aparece na página (seção de FAQ) e nos dados estruturados
 * (JSON-LD `FAQPage`). O texto visível e o dado estruturado precisam ser o mesmo; por isso as duas coisas leem daqui.
 * Cada resposta vem do README e do AGENTS.md do projeto.
 */
export interface Pergunta {
  pergunta: string;
  resposta: string;
}

export const FAQ: ReadonlyArray<Pergunta> = [
  {
    pergunta: "O que é o Teto?",
    resposta:
      "O Teto é um app web para quem é MEI. Ele soma o que você fatura no ano, mostra quanto ainda cabe no limite anual, prevê quando o limite será ultrapassado e estima quanto o estouro custaria. Avisa por e-mail ao chegar em 80%, 90%, 100% e 120% do limite.",
  },
  {
    pergunta: "Para quem o Teto serve?",
    resposta:
      "Para o MEI comum que não soma o que fatura e só descobre que passou do limite quando o imposto já é retroativo. Categorias com limite diferente estão fora do escopo por enquanto.",
  },
  {
    pergunta: "Como a inteligência artificial entra no Teto?",
    resposta:
      "A IA só lê a foto ou o PDF da nota e propõe os campos. Você confere antes de qualquer valor entrar no limite. Limite, risco, previsão e avisos são regras escritas em código e testadas, não palpite do modelo.",
  },
  {
    pergunta: "O Teto substitui um contador?",
    resposta:
      "Não. Os valores de custo do estouro são estimativas. O Teto ajuda a enxergar o limite a tempo de conversar com o seu contador ou de planejar as vendas.",
  },
  {
    pergunta: "Preciso criar conta? Meus dados estão seguros?",
    resposta:
      "Esta versão é uma demonstração do Hack Brasil 2026: abre direto, sem login, com dados fictícios, e as rotas que gravam têm limite de uso. Para uso real, o primeiro passo seria autenticação. O código é aberto, com licença MIT.",
  },
  {
    pergunta: "O Teto funciona no celular?",
    resposta:
      "Sim. O Teto abre no navegador do celular, sem baixar nada da loja, e pode ser colocado na tela inicial como um app. Funciona também no computador, em tema claro ou escuro, com a opção de ocultar os valores para abrir em público.",
  },
];
