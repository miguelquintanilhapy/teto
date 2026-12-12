# Plano do dia (modo Teto)

Atualizado às 10:57. Papéis: **A = Mateus** (notebook 1 e esta sessão na nuvem), **B = Guilherme** (notebook 2),
**C = Miguel** (celular). Branch de integração: `feat/mateus-final-melhorias`. Produção só por pull request
(`gh pr merge --merge`, sem squash, sem push na `main`, sem `--force`).

## Estratégia
A nota automática (site, comunicação, código, deck) leva ao Top 10; o palco decide o pódio. Por isso: **polir os
avaliadores primeiro**, enviar, e só então decidir a funcionalidade com o relatório na mão.

| Hora | Marco |
|---|---|
| 11h15 | Merge 1 (polimento) e **envio 1** (se o deck do C estiver público) |
| 11h20 | **Decisão**: "Posso aceitar esta venda?" ou só polir |
| 12h15 | Corte: a funcionalidade não está ponta a ponta na prévia, então sai inteira |
| 12h30 | Fluxo fechado na prévia; merge 2 até 12h40; **envio 2** (~12h45) |
| 13h30 | **Congelar.** Depois só correção crítica, por PR. **Envio 3** (~13h45) só com ganho claro |
| 14h00 / 14h30 | Meta / fim dos envios |

Obs.: o Vercel só publica na `main`; a prévia do PR não muda `tetobr` nem `teto-site-psi`. Envio 3 depois do
congelamento só existe se houver um PR de correção crítica.

## O que não pode quebrar
Nota → conferir → painel; Simular (`simulateExtraRevenue`, `src/lib/simulate.ts`); alertas e cron
(`/api/cron/alerts` com `CRON_SECRET`); histórico e relatório. Proteção: `npm run check` (475 testes), eval em
replay na CI, e percorrer o fluxo antigo na prévia a cada merge. **Não mexer no prompt nem no schema da extração**
(`PROMPT_VERSION`); migração nova só com o dono do banco.

## Fase 1: polimento dos avaliadores (até 11h15)

### A (Mateus), pastas: `src/app/api`, `src/server`, `src/core`, `site/src/app`, `README.md`, `docs/`
| # | Tarefa | Pronto quando | Hora |
|---|---|---|---|
| A1 | Site: `robots.ts`, `sitemap.ts`, `llms.txt` (rota), JSON-LD `SoftwareApplication` + `FAQPage` no layout; `APP_URL` direto para `https://tetobr.vercel.app/` | `/robots.txt`, `/sitemap.xml`, `/llms.txt` dão 200 no site; JSON-LD valida | 11h00 |
| A2 | App: `src/app/robots.ts` e `sitemap.ts` | 200 no app | 11h05 |
| A3 | Limite por IP nas rotas de escrita (`POST /api/transactions`, `PATCH /api/transactions/[id]`, `PUT /api/profile`), com teste; resposta 429 em português que diz o que fazer | testes verdes; mesmo helper do upload, sem lógica na rota | 11h15 |
| A4 | README: as duas URLs, o que é app e o que é `site/`, como rodar, seção "Segurança e modelo de ameaça" (login ausente de propósito, limites, origem, Zod, segredo do cron, chaves só no servidor, dados fictícios) | a seção existe e bate com o código | 11h15 |
| A5 | PR novo em rascunho → `gh pr ready` → CI verde → merge 1 → conferir 200 nos dois links | links no ar com os arquivos novos | 11h15 |

### B (Guilherme), pastas: `site/src/components`, `src/components`, `src/lib`, telas de `src/app`, `globals.css`
Branch: `feat/guilherme-final-interface` a partir da branch do A (comandos do `/plano`, bloco Modo Teto).
| # | Tarefa | Pronto quando | Hora |
|---|---|---|---|
| B1 | Site: um `<h1>` em texto corrido que diz o que o Teto faz e para quem (sem depender da animação); parágrafo "O que é / para quem / benefício"; FAQ com 5 perguntas em texto; botão "Abrir o app" acima da dobra | o texto aparece no HTML sem JavaScript (`curl` mostra) | 11h10 |
| B2 | App: link "Sobre o Teto" para o site na aba Mais (`src/app/(app)/perfil`) | abre o site; 375 e 1440 px, claro e escuro | 11h10 |
| B3 | Site: prova social só com números verificáveis (475 testes, acerto da extração do eval, fonte do limite de MEI), sem depoimento | cada número tem fonte no repositório | 11h15 |
| B4 | Peso do site: conferir tamanho das imagens (webp, `sizes`) e nota no Lighthouse mobile | Lighthouse mobile ≥ 90 ou lista do que falta | 11h15 |

### C (Miguel), só celular
| Hora | Tarefa |
|---|---|
| já | Deck YC no Google Slides: problema, solução, mercado, tração, modelo, concorrência, time, pedido. **Público**, com link; mandar o link ao A até 11h10 |
| já | Perguntar a um organizador: (1) o envio devolve só a nota ou o relatório dos avaliadores? (2) o Firecrawl segue o link do site para o app? |
| 11h15 | Testar `teto-site-psi` e `tetobr` no 4G; mandar print do que confundiu |
| 12h, 12h30, 13h, 13h30, 14h | Alarmes (checagem do plano B, merge 2, congelar, envio) |
| 12h–13h | Respostas curtas para o júri: modelo de negócio, concorrentes, "e se a IA errar?", privacidade |
| 13h30 | Roteiro do pitch em `docs/final/PITCH.md` (commit com a própria identidade), vídeo de reserva |

## Fase 2: "Posso aceitar esta venda?" (decide às 11h20; corte às 12h15)

Dentro do **Simular**: o código calcula o veredito (quanto cabe, faixa depois da venda, custo de estourar); o
Gemini escreve **uma frase**; o código confere que cada número da frase está entre os que ele calculou; se a frase
não confere ou o Gemini cai, mostra o texto determinístico. **A IA só propõe, o código decide.**

| # | Quem | Tarefa | Pronto quando | Hora |
|---|---|---|---|---|
| F1 | A | `src/core/aceite.ts`: veredito puro a partir de `simulateExtraRevenue` (cabe / cabe no limite / passa da tolerância / passa e retroativo) + texto determinístico; testes: zero, limite exato, acima | testes verdes | 11h40 |
| F2 | A | `src/core/guarda-numeros.ts`: extrai os valores da frase e compara com os do veredito, com testes (número inventado reprova; formatação pt-BR) | testes verdes | 11h55 |
| F3 | A | Rota `POST /api/explain-sale`: Zod, limite por IP, origem, dados do perfil no servidor, **prompt separado do da extração**, cadeia de modelos existente, fallback determinístico | teste da rota com IA falsa; sem chave não quebra | 12h15 |
| F4 | B | Cartão no Simular: veredito com ícone e texto (risco nunca só em cor), selo "N números conferidos", carregando, erro com saída, quando é o texto padrão | 375/1440 px, claro/escuro | 12h15 |
| F5 | A+B | Ligar a tela à rota e percorrer na prévia | fluxo ponta a ponta na prévia | 12h30 |

**Cortes, nesta ordem:** (1) a frase do Gemini (fica o veredito determinístico com o selo); (2) o selo; (3) tudo,
e voltamos só ao polimento.

Se o envio 1 mostrar problemas grandes no código ou no site, a fase 2 não começa e o tempo vai para corrigi-los.

## Gatilhos de plano B
| Hora | Se... | Então... |
|---|---|---|
| 11h15 | o deck do C não está público | adiar o envio 1 para quando estiver; não enviar com link falso |
| 11h30 | o merge 1 quebrou um teste ou o eval | `git revert` do commit ruim, refazer menor |
| 12h00 | a IA não responde na prévia | demonstrar com o texto determinístico; a frase vira "próximo passo" |
| 12h15 | a fase 2 não está ponta a ponta | sai inteira; resto do tempo em polimento e deck |
| 12h30 | nenhum merge de funcionalidade | mesclar só o que está verde |
| 13h00 | extra em andamento | parar; só execução visível e `/checar-demo` (B) |
| 13h30 | (sempre) | congelar; tag `demo-ok-final` |

## Ordem de merge
1. Merge 1: polimento (A + B), ~11h15.
2. Merge 2: fase 2 + ajustes, ~12h40, com tag `demo-ok-1240`.
3. Depois do congelamento: só PR de correção crítica.

Antes de cada merge: `npm run check` e eval em replay verdes; percorrer o fluxo antigo na prévia.
