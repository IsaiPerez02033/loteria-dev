import { NextResponse, connection } from "next/server";
import { admin, userFromRequest } from "@/lib/supabase/admin";
import { calledCount, type Game } from "@/lib/game";

export async function POST(req: Request) {
  await connection();
  const sb = admin();
  if (!sb) return NextResponse.json({ error: "Supabase no configurado" }, { status: 503 });
  const user = await userFromRequest(sb, req);
  if (!user) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const gameId = String(body.game_id ?? "");

  const { data: game } = await sb.from("games").select("*").eq("id", gameId).maybeSingle<Game>();
  if (!game) return NextResponse.json({ ok: false, error: "Juego no encontrado" }, { status: 404 });
  if (game.winner_id)
    return NextResponse.json({ ok: false, error: `¡Ya ganó ${game.winner_name}!` });

  const { data: player } = await sb
    .from("players")
    .select("*")
    .eq("game_id", gameId)
    .eq("user_id", user.id)
    .maybeSingle();
  if (!player) return NextResponse.json({ ok: false, error: "No estás jugando" }, { status: 400 });

  // Se calcula en el servidor con su propio reloj: nadie puede adelantar cartas.
  const called = new Set<number>(game.deck.slice(0, calledCount(game.started_at, Date.now())));
  const missing = (player.board as number[]).filter((c) => !called.has(c));
  if (missing.length > 0)
    return NextResponse.json({ ok: false, error: "¡Te faltan cartas!", missing: missing.length });

  // Update condicional: solo gana el primero.
  const { data: won } = await sb
    .from("games")
    .update({
      winner_id: user.id,
      winner_name: player.name,
      finished_at: new Date().toISOString(),
    })
    .eq("id", gameId)
    .is("winner_id", null)
    .select();
  if (!won || won.length === 0)
    return NextResponse.json({ ok: false, error: "¡Alguien gritó primero!" });

  return NextResponse.json({ ok: true, game: won[0] });
}
