import { describe, expect, it } from "vitest";
import { clientIp, createRateLimiter, limitWrites } from "./rate-limit";

function limiter(limit: number, windowMs = 60_000) {
  const clock = { t: 1_000 };
  return { clock, rl: createRateLimiter({ limit, windowMs, now: () => clock.t }) };
}

describe("createRateLimiter", () => {
  it("deixa passar até o limite e barra o próximo, dizendo quanto esperar", () => {
    const { clock, rl } = limiter(2);
    expect(rl.check("1.1.1.1")).toEqual({ ok: true });
    clock.t += 1_000;
    expect(rl.check("1.1.1.1")).toEqual({ ok: true });
    clock.t += 1_000;
    expect(rl.check("1.1.1.1")).toEqual({ ok: false, retryAfterSec: 58 });
  });

  it("libera de novo quando a janela passa", () => {
    const { clock, rl } = limiter(1);
    rl.check("a");
    expect(rl.check("a").ok).toBe(false);
    clock.t += 60_000;
    expect(rl.check("a")).toEqual({ ok: true });
  });

  it("conta cada IP separado", () => {
    const { rl } = limiter(1);
    expect(rl.check("a").ok).toBe(true);
    expect(rl.check("b").ok).toBe(true);
    expect(rl.check("a").ok).toBe(false);
  });

  it("não deixa a memória crescer sem limite", () => {
    const clock = { t: 0 };
    const rl = createRateLimiter({ limit: 1, windowMs: 1_000, now: () => clock.t, maxKeys: 3 });
    for (let i = 0; i < 10; i++) {
      rl.check(`ip-${i}`);
      clock.t += 2_000;
    }
    expect(rl.check("ip-0")).toEqual({ ok: true });
  });
});

describe("clientIp e limitWrites", () => {
  const req = (headers: Record<string, string>) => new Request("https://x.test/api", { method: "POST", headers });

  it("usa o primeiro IP do x-forwarded-for", () => {
    expect(clientIp(req({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" }))).toBe("203.0.113.5");
    expect(clientIp(req({ "x-real-ip": "198.51.100.7" }))).toBe("198.51.100.7");
    expect(clientIp(req({}))).toBe("desconhecido");
  });

  it("responde 429 em português, com Retry-After", async () => {
    const { rl } = limiter(1);
    const r = req({ "x-forwarded-for": "203.0.113.5" });
    expect(limitWrites(r, rl)).toBeNull();
    const res = limitWrites(r, rl)!;
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("60");
    expect((await res.json()).message).toContain("Aguarde 60 s");
  });
});
