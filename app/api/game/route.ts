import { NextResponse, connection } from "next/server";
import { admin, getOrCreateActiveGame } from "@/lib/supabase/admin";

export async function GET() {
  await connection();
  const sb = admin();
  if (!sb)
    return NextResponse.json(
      { error: "Supabase no configurado", server_now: Date.now() },
      { status: 503 }
    );
  try {
    const game = await getOrCreateActiveGame(sb);
    return NextResponse.json(
      { game, server_now: Date.now() },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (e) {
    return NextResponse.json(
      { error: (e as Error).message, server_now: Date.now() },
      { status: 500 }
    );
  }
}
