import { revalidateTag } from "next/cache";
import { getTransactionsDeps } from "@/server/composition";
import { getEnv } from "@/server/env";
import { handleSaveProfile } from "@/server/http/profile-handler";
import { FORBIDDEN_ORIGIN, isSameOrigin } from "@/server/http/origin";
import { limitWrites } from "@/server/http/rate-limit";
import { PANEL_TAG } from "@/server/panel-cache";

export async function PUT(request: Request): Promise<Response> {
  if (!isSameOrigin(request)) return FORBIDDEN_ORIGIN();
  const limited = limitWrites(request);
  if (limited) return limited;
  let deps;
  try {
    deps = getTransactionsDeps();
  } catch (e) {
    console.error(e instanceof Error ? e.message : "configuração inválida");
    return Response.json(
      { error: "misconfigured", message: "O servidor não está configurado corretamente." },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
  const res = await handleSaveProfile(request, { profiles: deps.profiles, clock: deps.clock, allowEdit: getEnv().allowProfileEdit });
  // O perfil define o limite e o tipo das notas: descarta o cache do painel já.
  if (res.status === 200) revalidateTag(PANEL_TAG, { expire: 0 });
  return res;
}
