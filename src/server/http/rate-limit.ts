/**
 * Limite de pedidos por IP nas rotas que gravam dados, numa janela deslizante simples e em memória.
 * Em ambiente serverless cada instância tem a sua contagem: isto freia abuso e laço de repetição, mas NÃO
 * substitui autenticação nem um limite compartilhado (o upload de notas tem a cota dele, no banco).
 * O relógio entra por parâmetro, para o teste não depender de tempo real.
 */
export interface LimiterOptions {
  /** Pedidos permitidos por janela, por IP. */
  limit: number;
  windowMs: number;
  now: () => number;
  /** Teto de IPs guardados ao mesmo tempo, para a memória não crescer sem limite. */
  maxKeys?: number;
}

export type LimitCheck = { ok: true } | { ok: false; retryAfterSec: number };

export interface RateLimiter {
  check(key: string): LimitCheck;
}

export function createRateLimiter(opts: LimiterOptions): RateLimiter {
  const maxKeys = opts.maxKeys ?? 5_000;
  const hits = new Map<string, number[]>();

  function prune(nowMs: number) {
    for (const [key, times] of hits) {
      if (times.every((t) => nowMs - t >= opts.windowMs)) hits.delete(key);
    }
  }

  return {
    check(key) {
      const nowMs = opts.now();
      const recent = (hits.get(key) ?? []).filter((t) => nowMs - t < opts.windowMs);
      if (recent.length >= opts.limit) {
        const oldest = recent[0]!;
        hits.set(key, recent);
        return { ok: false, retryAfterSec: Math.max(1, Math.ceil((oldest + opts.windowMs - nowMs) / 1000)) };
      }
      recent.push(nowMs);
      hits.set(key, recent);
      if (hits.size > maxKeys) prune(nowMs);
      return { ok: true };
    },
  };
}

/** O IP de quem chamou: o primeiro do `x-forwarded-for` (a Vercel o preenche), ou "desconhecido". */
export function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || req.headers.get("x-real-ip")?.trim() || "desconhecido";
}

export const TOO_MANY_REQUESTS = (retryAfterSec: number) =>
  Response.json(
    { error: "rate_limited", message: `Muitos pedidos em pouco tempo. Aguarde ${retryAfterSec} s e tente de novo.` },
    { status: 429, headers: { "Cache-Control": "no-store", "Retry-After": String(retryAfterSec) } },
  );

/** 30 gravações por minuto, por IP: folgado para uso normal, curto para laço de abuso. */
export const writeLimiter = createRateLimiter({ limit: 30, windowMs: 60_000, now: Date.now });

/** Devolve a resposta 429 se o IP passou do limite; senão `null` e a rota segue. */
export function limitWrites(req: Request, limiter: RateLimiter = writeLimiter): Response | null {
  const result = limiter.check(clientIp(req));
  return result.ok ? null : TOO_MANY_REQUESTS(result.retryAfterSec);
}
