Modo: Teto
Tipo: especificação (os avaliadores são os requisitos) + 1 diferencial para o palco

# Análise do desafio (10:25)

## Decodificar
- **Enunciado:** evoluir o Teto, sem projeto novo. Não há tema: a nota vem de 4 avaliadores automáticos (site,
  comunicação, código, deck) e, para o Top 10, do júri humano (apresentação, criatividade, impacto, viabilidade).
- **Único ou por trilha:** único, com avaliação geral (ver slides). Finanças é o nosso terreno.
- **Objetivo dos patrocinadores principais:** a Firecrawl quer mostrar que sites "legíveis por IA" (SEO e GEO)
  ganham, e a Cognition quer mostrar que o Devin acha falhas reais. Google e NVIDIA: o Gemini dentro do produto conta.
- **Palavras-chave:** clareza, proposta de valor, para quem, prova social, rastreável por IA, rápido no celular,
  sem segredos expostos, código igual ao link ao vivo.
- **Não vale:** dados pessoais reais no link ao vivo, injeção de prompt para o júri virtual (desclassifica),
  repositório privado.

## O que o Teto já tem que serve
- App no ar: https://teto-omega.vercel.app → redireciona (308) para https://tetobr.vercel.app (200, 1,3 s, 65 KB).
- Meta description boa; o `<h1>` do app é "Painel" (fraco para SEO e GEO).
- Site de apresentação pronto em `site/` (hero, problema, IA, como usar, para quem, quem somos, QR), **sem deploy
  encontrado**.
- README longo e completo, CI com `check` + eval + gitleaks + npm audit, 475 testes.

## O que falta (requisitos, pelos avaliadores)
| ID | Requisito | Aceite | Avaliador | Prioridade |
|---|---|---|---|---|
| R1 | Site de apresentação no ar e enviado como "Link" do painel, com o app a 1 clique | URL pública 200; botão "Abrir o app" acima da dobra | Firecrawl, Gemini | obrigatório |
| R2 | SEO/GEO técnico no site (e no app) | `robots.txt`, `sitemap.xml`, `llms.txt`; title e description por página; um `h1` que diz o que o produto faz; JSON-LD `SoftwareApplication` + FAQ | Firecrawl | obrigatório |
| R3 | A oferta em texto direto | Parágrafo "O que é o Teto / para quem / benefício" em texto (não em imagem); FAQ com 5 perguntas | Firecrawl (GEO), Gemini | obrigatório |
| R4 | Página leve e rápida | Imagens em webp/avif com tamanho certo; Lighthouse mobile ≥ 90 | Firecrawl | obrigatório |
| R5 | Prova social honesta | Números verificáveis (testes, acerto da extração no eval, MEIs no Brasil, entrevistas, se houver), sem depoimento inventado | Gemini | desejável |
| R6 | O código bate com o link ao vivo | Tudo o que o site e o app mostram está na `main` do repositório entregue; o README aponta as duas URLs e diz qual pasta é qual | Devin | obrigatório |
| R7 | Sem acesso sem proteção nas rotas que alteram dados | Rotas de escrita (cancelar, corrigir, enviar) com limite por IP e checagem de origem; segredos só no servidor; seção "Segurança" no README | Devin | obrigatório |
| R8 | Completude | README com "como rodar em 5 passos", `.env.example` completo, `npm run check` verde na CI | Devin | obrigatório |
| R9 | Deck no padrão YC | Problema, solução, mercado, tração, modelo, concorrência, time e pedido, em Google Slides público | Gemini + Nemotron | obrigatório (C) |

## Ambiguidades (o C pergunta a um organizador)
1. RESPONDIDA (organizador): o site e o app ficam no mesmo repositório, com redirecionamento entre eles. Link = site, com o app a 1 clique
2. RESPONDIDA: sim, monorepo vale
3. A Firecrawl segue os links do site para o app? (suposição: avalia só a URL enviada)

## Diferencial (uma funcionalidade nova para o palco), aguardando o jurado
A) **Cobrar com Pix e já lançar.** O BR Code e o QR são montados no núcleo, e a tela mostra quanto do limite a
   venda consome antes de cobrar.
B) **Plano até dezembro e virada de 2027.** Quanto ainda dá para vender por mês, o limite novo e o aviso de
   desenquadramento.
C) **O Painel explicado pelo Gemini com guarda numérica.** A IA escreve a frase e o código confere cada número.
D) **Notas para conferir (pendente).** A leitura não se perde.

## Jurado cético (10:30)
| Ideia | Nota | Ataque principal | O que mudar |
|---|---|---|---|
| A Pix + lançar | 4 | "Todo banco gera QR"; QR estático não avisa que foi pago | Diferencial = "antes de cobrar" (quanto do limite a venda consome, aviso de estouro); confirmar o recebimento casando com o extrato CSV; chave Pix fictícia declarada; dizer no pitch que não há webhook |
| C Painel explicado pela IA com guarda | 3 | "Resumo por IA" muitos times farão; guarda que descarta deixa a tela vazia | Selo "N números verificados" visível; fallback determinístico quando o Gemini cai; a IA sugere uma ação, não só narra |
| D Notas pendentes | 2 | Palco não pontua | Fazer como correção (localStorage), ~30 min |
| B Plano até dezembro | 2 | Hoje é 12/12: nasce velho; é uma planilha | Só como "Plano 2027", com regra fiscal confirmada |

Sugestão do jurado: A com C embutido (a IA explica o impacto da venda no limite, com a guarda numérica).
Risco que o Devin vai apontar de qualquer jeito: rotas abertas sem login (upload ao Gemini sem limite de
taxa, e-mail como relé, IDOR, cron sem segredo). Tratar com limite de taxa, Zod, segredo no cron e uma seção
"Segurança e modelo de ameaça" no README (R7).

## Finalistas
| # | Manchete | Nota | Patrocinador | Simulado | Força | Risco |
|---|---|---|---|---|---|---|
| 1 | "Cobre pelo Pix sabendo, antes, quanto do seu limite aquela venda come" (A + C) | 4 | C6/Pay (pagamentos), Google (Gemini) | chave Pix fictícia; recebimento confirmado pelo extrato | fecha o ciclo cobrar → receber → lançar | sem webhook de Pix |
| 2 | "O Teto explica seu mês em uma frase, e cada número é conferido" (C) | 3 | Google, NVIDIA (IA com guarda) | nada | conversa com jurados de IA/dados | parecer "mais um resumo por IA" |
| 3 | Só polimento: requisitos R1–R9 + correção D, sem funcionalidade nova | — | Firecrawl, Cognition | nada | risco mínimo, nota automática alta | palco sem "uau" (criatividade e impacto) |

Desempate: qual demo de 30 s o C consegue contar sem olhar a tela?
Em qualquer escolha, R1–R9 entram (são a nota automática que leva ao Top 10).

Liberação do Teto: sim, confirmada por Mateus (A) às 10:20; quem da organização disse: slide 5/11 da abertura ("Continuem o mesmo projeto") e organizador consultado pelo time às ~10:30.
