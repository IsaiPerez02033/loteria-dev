import { NextResponse, connection } from "next/server";
import { admin, getOrCreateActiveGame, userFromRequest } from "@/lib/supabase/admin";
import { newBoard } from "@/lib/game";

export async function POST(req: Request) {
  await connection();
  const sb = admin();
  if (!sb) return NextResponse.json({ error: "Supabase no configurado" }, { status: 503 });
  const user = await userFromRequest(sb, req);
  if (!user) return NextResponse.json({ error: "Sin sesión" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const name = String(body.name ?? "").trim().slice(0, 20) || "Anónimo";

  try {
    const game = await getOrCreateActiveGame(sb);
    const { data: existing } = await sb
      .from("players")
      .select("*")
      .eq("user_id", user.id)
      .eq("game_id", game.id)
      .maybeSingle();
    if (existing) return NextResponse.json({ player: existing, game });

    const { data, error } = await sb
      .from("players")
      .upsert(
        { user_id: user.id, game_id: game.id, name, board: newBoard(), marked: [] },
        { onConflict: "user_id,game_id", ignoreDuplicates: false }
      )
      .select()
      .single();
    if (error) throw error;
    return NextResponse.json({ player: data, game });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 500 });
  }
}
