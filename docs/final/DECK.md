# Deck da final: correções e slides novos

Base: o deck da vitrine (9 slides). Régua do avaliador (Gemini + Nemotron, padrão YC): problema, solução, mercado,
tração/validação, modelo de negócio, concorrência/diferencial, time e pedido/próximos passos. Faltam mercado,
modelo de negócio, concorrência e o pedido.

## Correções nos slides que já existem

| Slide | Hoje | Trocar por |
|---|---|---|
| 4 (O produto), rodapé | teto-omega.vercel.app | **tetobr.vercel.app** |
| 6 (Qualidade medida) | 475 testes automatizados em 46 arquivos | **485 testes automatizados** (o número subiu hoje) |
| 9 (Equipe), App | teto-omega.vercel.app | **tetobr.vercel.app** |
| 9 (Equipe), Site | teto-site-psi.vercel.app | **teto-site-miguel-4144.vercel.app** (ou o nome novo, quando existir) |

## Slides novos (ordem sugerida: entre o 7 e o 8, e o pedido por último)

### Novo slide A: MERCADO (depois do 7, "Por que agora")

**Título:** 12,5 milhões de MEIs. Nenhum limite avisa quando chega.

- **12.551.697 MEIs** registrados no Brasil (Mapa de Empresas, Ministério do Empreendedorismo, boletim do
  1º quadrimestre de 2025).
- **1,59 milhão de MEIs novos** só de janeiro a abril de 2026, e MEIs foram **78% dos negócios abertos** no ano
  (Agência Sebrae, 2026).
- Todo MEI tem limite anual, e quem abre no meio do ano tem um limite proporcional, menor, que muita gente não
  conhece.

Rodapé: fontes: Mapa de Empresas (gov.br/memp), boletim do 1º quadrimestre de 2025; Agência Sebrae, "MEIs lideram
abertura de empresas no país e já representam 78% dos novos negócios em 2026".

> Conferir antes de colar: abrir as duas fontes e checar os números e as datas. Não usar números de sites que
> reprocessam a base do CNPJ (dão de 13 a 17,6 milhões, com critérios diferentes).

### Novo slide B: MODELO DE NEGÓCIO E CONCORRÊNCIA

**Título:** Grátis para o MEI. Pago por quem já tem o MEI como cliente.

Duas colunas:

**Como ganha dinheiro**
1. **Parceria com banco ou fintech (B2B2C):** o banco oferece o Teto dentro da conta do MEI e paga por MEI ativo.
   O extrato já está lá: sem foto de nota, a soma é automática.
2. **Freemium para o MEI:** grátis o painel, o simulador e as regras; pago (assinatura mensal baixa) a leitura
   de notas por IA, os avisos por e-mail e o relatório do ano.

**O que o MEI usa hoje**
- **Planilha:** depende de lembrar de lançar tudo, e não explica a regra.
- **App do banco:** mostra o saldo, não o limite do ano nem o que acontece se passar.
- **Contador:** olha o ano depois que ele acaba, quando o imposto já é retroativo.
- **O Teto:** avisa **antes** e responde "e se eu aceitar esta venda?".

### Novo slide C: O PEDIDO (último slide, depois da equipe, ou junto dela)

**Título:** O que queremos agora.

- **Um piloto com um banco ou fintech de MEI**, para ligar o extrato direto e medir com MEIs reais quantos evitam
  o estouro.
- **50 MEIs para um teste de 30 dias**, com a versão com login.
- Próximos passos do produto: login e dados de cada MEI separados, revisão das regras com um contador, previsão com
  sazonalidade.

> A decidir pelo time: manter os dois pedidos ou ficar só com o piloto. O avaliador quer ver um pedido claro e
> específico.

## Se o "Posso aceitar esta venda?" entrar no ar

Atualizar o slide 3, passo 3 ("Acompanhe e simule"), para: "Antes de aceitar uma venda grande, o Teto diz se
cabe; a IA explica em uma frase e o código confere cada número."
