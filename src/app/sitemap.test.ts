import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import robots from "./robots";
import sitemap, { APP_URL, TELAS_PUBLICAS } from "./sitemap";

describe("sitemap e robots do app", () => {
  it("lista só endereços do app, em https", () => {
    for (const { url } of sitemap()) expect(url.startsWith(`${APP_URL}/`) || url === `${APP_URL}/`).toBe(true);
  });

  it("não lista nenhuma tela que o robots proíbe", () => {
    const regras = robots().rules;
    const proibidos = (Array.isArray(regras) ? regras : [regras]).flatMap((r) => r.disallow ?? []);
    for (const caminho of TELAS_PUBLICAS) {
      expect(proibidos.some((p) => caminho.startsWith(p)), `${caminho} está proibida no robots`).toBe(false);
    }
  });

  it("cada tela do sitemap existe em src/app", () => {
    for (const caminho of TELAS_PUBLICAS) {
      const nome = caminho === "/" ? "" : caminho.slice(1);
      const candidatos = [join(__dirname, "(app)", nome, "page.tsx"), join(__dirname, nome, "page.tsx")];
      expect(candidatos.some(existsSync), `a tela ${caminho} não existe`).toBe(true);
    }
  });

  it("bloqueia a API para os rastreadores", () => {
    const regras = robots().rules;
    const proibidos = (Array.isArray(regras) ? regras : [regras]).flatMap((r) => r.disallow ?? []);
    expect(proibidos).toContain("/api/");
  });
});
