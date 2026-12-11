import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { gameEndMs, newDeck, PREP_MS, type Game } from "@/lib/game";

export function admin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function userFromRequest(sb: SupabaseClient, req: Request) {
  const token = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return null;
  const { data, error } = await sb.auth.getUser(token);
  if (error) return null;
  return data.user;
}

/** El juego activo más antiguo sin ganador y dentro de tiempo. */
async function findActive(sb: SupabaseClient): Promise<Game | null> {
  const { data, error } = await sb
    .from("games")
    .select("*")
    .is("winner_id", null)
    .order("started_at", { ascending: true })
    .gt("started_at", new Date(Date.now() - 24 * 8000 - 30000).toISOString())
    .limit(5);
  if (error) throw error;
  return (data as Game[]).find((g) => gameEndMs(g.started_at) > Date.now()) ?? null;
}

export async function getOrCreateActiveGame(sb: SupabaseClient): Promise<Game> {
  const existing = await findActive(sb);
  if (existing) return existing;
  const { error } = await sb.from("games").insert({
    deck: newDeck(),
    started_at: new Date(Date.now() + PREP_MS).toISOString(),
  });
  if (error) throw error;
  // Si dos clientes crearon a la vez, todos convergen en el más antiguo.
  const g = await findActive(sb);
  if (!g) throw new Error("No se pudo crear el juego");
  return g;
}
