import { describe, expect, it } from "vitest";
import { checkNumbers, normalizeNumber, numbersIn } from "./number-guard";

const ALLOWED = ["R$ 5.000", "R$ 12.339", "R$ 7.339", "81%", "88%", "R$ 67.500", "R$ 81.000", "2026"];

describe("numbersIn e normalizeNumber", () => {
  it("lê valores em reais, percentuais e anos sem o separador de milhar", () => {
    expect(numbersIn("Depois desta venda de R$ 5.000, ainda cabem R$ 7.339 (88% do limite de 2026).")).toEqual([
      "5000",
      "7339",
      "88",
      "2026",
    ]);
  });

  it("mantém os centavos e tira a pontuação do fim", () => {
    expect(normalizeNumber("12.339,50")).toBe("12339,50");
    expect(normalizeNumber("1.000.")).toBe("1000");
    expect(normalizeNumber("81,")).toBe("81");
  });
});

describe("checkNumbers", () => {
  it("aceita a frase em que todo número veio do código e conta quantos conferiu", () => {
    const r = checkNumbers("Dá para aceitar: depois dos R$ 5.000, ainda cabem R$ 7.339 e você chega a 88% do limite.", ALLOWED);
    expect(r).toEqual({ ok: true, checked: 3 });
  });

  it("reprova um número inventado e diz qual foi", () => {
    const r = checkNumbers("Depois da venda ainda cabem R$ 7.400.", ALLOWED);
    expect(r).toEqual({ ok: false, reason: "unknown_numbers", unknown: ["7400"] });
  });

  it("reprova o número arredondado de outro jeito (R$ 7,3 mil não é R$ 7.339)", () => {
    expect(checkNumbers("Ainda cabem R$ 7,3 mil.", ALLOWED).ok).toBe(false);
  });

  it("reprova a frase sem número, vazia ou longa demais", () => {
    expect(checkNumbers("Pode aceitar tranquilo.", ALLOWED)).toMatchObject({ ok: false, reason: "no_numbers" });
    expect(checkNumbers("   ", ALLOWED)).toMatchObject({ ok: false, reason: "empty" });
    expect(checkNumbers(`Ainda cabem R$ 7.339. ${"a".repeat(400)}`, ALLOWED)).toMatchObject({ ok: false, reason: "too_long" });
  });

  it("no limite exato: aceita o zero só se o código o entregou", () => {
    expect(checkNumbers("Depois desta venda, cabem R$ 0.", ["R$ 0", "R$ 12.339"]).ok).toBe(true);
    expect(checkNumbers("Depois desta venda, cabem R$ 0.", ["R$ 12.339"]).ok).toBe(false);
  });
});
