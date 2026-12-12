/**
 * Guarda numérica da explicação escrita pela IA: a IA só escreve a frase; quem garante os números é o código.
 * Toda sequência de dígitos da frase precisa ser um dos números que o código calculou e entregou ao modelo.
 * Um número inventado, arredondado de outro jeito ou trocado reprova a frase inteira, e a tela mostra o texto
 * determinístico no lugar. Puro: sem I/O, testável.
 */

export interface GuardOptions {
  /** Tamanho máximo da frase, em caracteres: uma explicação curta, não um parágrafo. */
  maxLength?: number;
}

export type GuardResult =
  | { ok: true; checked: number }
  | { ok: false; reason: "empty" | "too_long" | "no_numbers" | "unknown_numbers"; unknown: string[] };

/** "R$ 12.339" → "12339"; "81%" → "81"; "12.339,50" → "12339,50". Tira o separador de milhar e a pontuação final. */
export function normalizeNumber(token: string): string {
  return token.replace(/[.,]+$/, "").replace(/\.(?=\d{3}(\D|$))/g, "");
}

/** As sequências numéricas de um texto (com separadores de milhar e decimal), já normalizadas. */
export function numbersIn(text: string): string[] {
  return (text.match(/\d[\d.,]*/g) ?? []).map(normalizeNumber).filter((n) => n !== "");
}

/**
 * Confere a frase contra os números permitidos. `allowed` são textos (ex.: "R$ 12.339", "81%", "2026"): o que vale é
 * o número de dentro deles, normalizado do mesmo jeito.
 */
export function checkNumbers(sentence: string, allowed: ReadonlyArray<string>, opts: GuardOptions = {}): GuardResult {
  const maxLength = opts.maxLength ?? 320;
  const text = sentence.trim();
  if (text === "") return { ok: false, reason: "empty", unknown: [] };
  if (text.length > maxLength) return { ok: false, reason: "too_long", unknown: [] };
  const found = numbersIn(text);
  if (found.length === 0) return { ok: false, reason: "no_numbers", unknown: [] };
  const permitted = new Set(allowed.flatMap(numbersIn));
  const unknown = found.filter((n) => !permitted.has(n));
  if (unknown.length > 0) return { ok: false, reason: "unknown_numbers", unknown: [...new Set(unknown)] };
  return { ok: true, checked: found.length };
}
