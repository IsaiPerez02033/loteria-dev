"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { getSupabase } from "@/lib/supabase/browser";
import {
  CARD_MS,
  DECK_SIZE,
  GRACE_MS,
  WINNER_MS,
  demoGame,
  parseTs,
  type Game,
} from "@/lib/game";

export type PlayerRow = {
  id: string;
  user_id: string;
  game_id?: string;
  name: string;
  board: number[];
  marked: number[];
};

export function useGame({ trackPresence }: { trackPresence: boolean }) {
  const [game, setGame] = useState<Game | null>(null);
  const [demo, setDemo] = useState(false);
  const [now, setNow] = useState(0);
  const [players, setPlayers] = useState<PlayerRow[]>([]);
  const [online, setOnline] = useState(0);
  const offsetRef = useRef(0);
  const fetching = useRef(false);
  const lastFetch = useRef(0);

  const fetchGame = useCallback(async () => {
    if (fetching.current) return;
    fetching.current = true;
    lastFetch.current = Date.now();
    try {
      const sb = getSupabase();
      if (!sb) throw new Error("sin supabase");
      const t0 = Date.now();
      const { data: j, error } = await sb.rpc("get_game");
      const t1 = Date.now();
      if (error || !j?.game) throw error ?? new Error("sin juego");
      offsetRef.current = j.server_now - (t0 + t1) / 2;
      setGame(j.game);
      setDemo(false);
    } catch {
      offsetRef.current = 0;
      setDemo(true);
      setGame(demoGame(Date.now()));
    } finally {
      fetching.current = false;
    }
  }, []);

  useEffect(() => {
    fetchGame();
  }, [fetchGame]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now() + offsetRef.current), 100);
    return () => clearInterval(t);
  }, []);

  // Derivados: todo se calcula a partir del tiempo
  const startMs = game ? parseTs(game.started_at) : 0;
  const elapsed = game ? now - startMs : 0;
  const n = Math.floor(elapsed / CARD_MS);
  const calledCount = game ? Math.max(0, Math.min(DECK_SIZE, n + 1)) : 0;
  const called = game ? game.deck.slice(0, elapsed < 0 ? 0 : calledCount) : [];
  const current = called.length > 0 ? called[called.length - 1] : null;
  const progress = elapsed < 0 ? 0 : n >= DECK_SIZE ? 1 : (elapsed % CARD_MS) / CARD_MS;
  const startsIn = elapsed < 0 ? Math.ceil(-elapsed / 1000) : 0;
  const deckDone = n >= DECK_SIZE;
  const nextGameIn = game
    ? game.finished_at
      ? Math.max(0, Math.ceil((parseTs(game.finished_at) + WINNER_MS - now) / 1000))
      : deckDone
        ? Math.max(0, Math.ceil((startMs + DECK_SIZE * CARD_MS + GRACE_MS - now) / 1000))
        : null
    : null;

  // Pasar solo al siguiente juego
  useEffect(() => {
    if (!game || nextGameIn === null) return;
    if (nextGameIn <= 0 && Date.now() - lastFetch.current > 3000) fetchGame();
  }, [game, nextGameIn, fetchGame]);

  // Realtime: cambios del juego y de jugadores (+ polling de respaldo)
  const gameId = game?.id;
  useEffect(() => {
    const sb = getSupabase();
    if (!sb || !gameId || demo) return;
    const load = async () => {
      const { data } = await sb
        .from("players")
        .select("id,user_id,name,board,marked")
        .eq("game_id", gameId)
        .order("created_at");
      if (data) setPlayers(data as PlayerRow[]);
    };
    setPlayers([]);
    load();
    const ch = sb
      .channel("game-" + gameId)
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "games", filter: `id=eq.${gameId}` },
        (p) => setGame((g) => (g && g.id === gameId ? { ...g, ...(p.new as Game) } : g))
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "players", filter: `game_id=eq.${gameId}` },
        () => load()
      )
      .subscribe();
    const poll = setInterval(async () => {
      const { data } = await sb.from("games").select("*").eq("id", gameId).maybeSingle();
      if (data) setGame((g) => (g && g.id === gameId ? (data as Game) : g));
      load();
    }, 5000);
    return () => {
      clearInterval(poll);
      sb.removeChannel(ch);
    };
  }, [gameId, demo]);

  // Presence: cuántos están conectados
  useEffect(() => {
    const sb = getSupabase();
    if (!sb) return;
    const key =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);
    const ch = sb.channel("lobby", { config: { presence: { key } } });
    ch.on("presence", { event: "sync" }, () =>
      setOnline(Object.keys(ch.presenceState()).length)
    ).subscribe(async (status) => {
      if (status === "SUBSCRIBED" && trackPresence) await ch.track({ at: Date.now() });
    });
    return () => {
      sb.removeChannel(ch);
    };
  }, [trackPresence]);

  return {
    game,
    setGame,
    demo,
    now,
    players,
    online,
    called,
    current,
    progress,
    startsIn,
    deckDone,
    nextGameIn,
    refetch: fetchGame,
  };
}
