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

## Como prender a atenção (pesquisa aplicada ao Teto)

O que as referências repetem (YC Demo Day, Kevin Hale sobre design de slides, guias de jurados de hackathon):

1. **Uma ideia por slide**, legível de longe: título grande, pouco texto, uma imagem. Menos slides, mais claros.
2. **Abrir com uma dor concreta** (uma pessoa, um momento), não com o produto.
3. **Um número forte** vale mais que uma lista de números.
4. **A demo é o clímax**, e mostra só o caminho feliz, que não pode falhar.
5. **Por que agora** curto e afiado.
6. **Simples ganha de sofisticado**: o jurado precisa entender na primeira vez.
7. **Fechar voltando à abertura** (a história termina) e dizer o pedido.

Um cuidado nosso: o deck também é lido **por IA, sem ninguém explicando** (Gemini + Nemotron). Por isso cada
título é uma **frase completa que se sustenta sozinha** ("A Marta passou do limite sem saber"), e não uma palavra
("Problema"). Assim o slide funciona no palco (pouco texto) e na leitura (o título carrega a mensagem).

### Aplicado ao nosso deck

| # | Slide | O que muda | Por quê |
|---|---|---|---|
| 1 | **Gancho: um número só** | Fundo preto, só isto: **"R$ 1."** Embaixo, pequeno: "Em 2026, um real acima de R$ 97.200 e o MEI deixa de ser MEI desde 1º de janeiro. Com o imposto do ano inteiro recalculado." Depois vem a capa (ou a capa entra no slide 2) | Um número estranho prende; a regra dos 20% vira algo que dá medo em um segundo |
| 2 | **Problema: a Marta** (o que já existe) | Título: "A Marta comemorou a maior venda do ano. E perdeu o MEI." Trocar o parágrafo por uma linha do tempo: jan → out, a sala enchendo, a encomenda de outubro passando do pontilhado | História com rosto + imagem que mostra o estouro, em vez de explicar |
| 3 | **Pergunta para a plateia** (novo, sem texto além dela) | "Quanto você faturou este ano? Exato, até o real?" | A plateia sente a dor; quase ninguém sabe responder |
| 4 | **Solução** (o slide 3 de hoje) | Título: "O Teto soma, mostra quanto ainda cabe e avisa antes." Manter os 3 passos, mais curtos | Uma frase que diz o que é |
| 5 | **Demo (o clímax)** | Slide de passagem: "Chegou uma encomenda de R$ 12.000. A Marta aceita?" Depois, no app: Simular → R$ 12.000 → "passa do limite em R$ X" (e, se estiver no ar, o "Posso aceitar?" com a frase conferida) | O momento de impacto, ao vivo, num caminho que não falha |
| 6 | **Diferencial** (o slide 5 de hoje) | Manter "A IA só lê. Quem decide é o código." Cortar os bullets para 2 | Já é o melhor título do deck |
| 7 | **Qualidade** (o slide 6 de hoje) | Só 3 números grandes: 0 erros silenciosos, 26 de 26 notas, 485 testes. O resto vai para o rodapé | Seis cartões competem entre si |
| 8 | **Por que agora** (o slide 7) | Título: "O limite muda todo ano, e quem abre no meio do ano tem outro." Manter a tabela | Já está afiado |
| 9 | **Mercado** (novo, ver acima) | Um número só, grande: "12,5 milhões de MEIs", com a fonte | Um número forte |
| 10 | **Modelo e concorrência** (novo, ver acima) | Manter as duas colunas, com frases curtas | |
| 11 | **Honestidade** (o slide 8) | Manter: é raro e gera confiança. Pode virar só "Limites conhecidos" | |
| 12 | **Fecho: volta à Marta + pedido** | "Com o Teto, a Marta soube em setembro: ainda cabiam R$ X. Ela aceitou a encomenda em duas partes." Embaixo, o pedido e os links. Equipe junto | A história termina; o pedido fica na memória |

Regras visuais (já seguidas no deck atual; manter): fundo escuro, laranja só no que importa, telas reais com
"dados fictícios" no rodapé, nada de texto menor que dá para ler da última fila.

Números do gancho: R$ 81.000 de limite em 2026 e tolerância de 20% (R$ 97.200), conforme `docs/mei-rules.md` e a
LC 123/2006. O "R$ X" da demo e do fecho sai da tela de verdade no dia, não se inventa.
