"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CARDS } from "@/lib/cards";
import { getSupabase } from "@/lib/supabase/browser";
import { useGame, type PlayerRow } from "@/lib/useGame";
import { Caller } from "./Caller";
import { LoteriaCard } from "./LoteriaCard";
import { PapelPicado } from "./PapelPicado";
import { WinnerOverlay } from "./WinnerOverlay";

const NAME_KEY = "loteria-name";

export function GameScreen() {
  const g = useGame({ trackPresence: true });
  const { game, demo, called, current } = g;
  const [name, setName] = useState("");
  const [me, setMe] = useState<PlayerRow | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);
  const [shakeId, setShakeId] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [voice, setVoice] = useState(false);
  const joinedFor = useRef<string | null>(null);

  useEffect(() => {
    setName(localStorage.getItem(NAME_KEY) ?? "");
    setVoice(localStorage.getItem("loteria-voice") === "1");
  }, []);

  const token = async () => {
    const sb = getSupabase();
    if (!sb) throw new Error("Supabase no está configurado");
    const { data } = await sb.auth.getSession();
    if (data.session) return data.session;
    const { data: d2, error } = await sb.auth.signInAnonymously();
    if (error || !d2.session) throw new Error(error?.message ?? "No se pudo entrar");
    return d2.session;
  };

  const join = useCallback(async (playerName: string) => {
    setJoining(true);
    setMsg(null);
    try {
      const session = await token();
      setUserId(session.user.id);
      const r = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({ name: playerName }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setMe(j.player);
      joinedFor.current = j.game.id;
      if (j.game.id !== g.game?.id) g.setGame(j.game);
      localStorage.setItem(NAME_KEY, playerName);
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setJoining(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [g.game?.id]);

  // Re-entrar solo a cada juego nuevo si ya tenía nombre
  useEffect(() => {
    if (!game || demo || joining) return;
    if (game.winner_id) return;
    const saved = localStorage.getItem(NAME_KEY);
    if (!saved || joinedFor.current === game.id) return;
    if (!getSupabase()) return;
    getSupabase()!.auth.getSession().then(({ data }) => {
      if (data.session && joinedFor.current !== game.id) {
        joinedFor.current = game.id;
        join(saved);
      }
    });
  }, [game, demo, joining, join]);

  useEffect(() => {
    if (me && game && me.game_id !== game.id) setMe(null);
  }, [game, me]);

  // Voz del cantor
  useEffect(() => {
    if (!voice || current === null || typeof window === "undefined" || !window.speechSynthesis) return;
    const c = CARDS[current];
    const u = new SpeechSynthesisUtterance(`${c.nombre}. ${c.verso}`);
    u.lang = "es-MX";
    u.rate = 1.05;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }, [current, voice]);

  const calledSet = new Set(called);

  const tap = async (id: number) => {
    if (!me || game?.winner_id) return;
    if (!calledSet.has(id)) {
      setShakeId(null);
      requestAnimationFrame(() => setShakeId(id));
      setTimeout(() => setShakeId((s) => (s === id ? null : s)), 500);
      return;
    }
    const marked = me.marked.includes(id) ? me.marked.filter((m) => m !== id) : [...me.marked, id];
    setMe({ ...me, marked });
    await getSupabase()?.from("players").update({ marked }).eq("id", me.id);
  };

  const shout = async () => {
    if (!me || !game) return;
    setMsg(null);
    const session = await token();
    const r = await fetch("/api/win", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ game_id: game.id }),
    });
    const j = await r.json();
    if (j.ok) g.setGame(j.game);
    else setMsg(j.error ?? "Algo falló");
  };

  const allMarked = me ? me.board.every((c) => me.marked.includes(c)) : false;

  return (
    <div className="flex min-h-screen flex-col">
      <PapelPicado />
      <header className="px-4 pt-3 text-center">
        <h1 className="font-display text-5xl leading-none text-rosa drop-shadow-[3px_3px_0_#000] sm:text-7xl">
          LOTERÍA DEV
        </h1>
        <p className="mt-2 text-sm font-semibold text-azul sm:text-base">
          Hecho con <span className="text-verde">Supabase Realtime</span> en 90 min ⚡
        </p>
        <div className="mt-2 flex items-center justify-center gap-3 text-sm">
          <span className="rounded-full border-2 border-black bg-white px-3 py-0.5 font-bold">
            🔴 {Math.max(g.online, 1)} jugando ahora
          </span>
          <button
            onClick={() => {
              const v = !voice;
              setVoice(v);
              localStorage.setItem("loteria-voice", v ? "1" : "0");
              if (!v) window.speechSynthesis?.cancel();
            }}
            className="rounded-full border-2 border-black bg-white px-3 py-0.5 font-bold"
            aria-label="Voz del cantor"
          >
            {voice ? "🔊 Voz" : "🔇 Voz"}
          </button>
        </div>
        {demo && (
          <p className="mx-auto mt-2 max-w-md rounded-lg border-2 border-dashed border-black bg-amarillo/70 px-3 py-1 text-xs">
            Modo demo: el cantor corre, pero falta conectar Supabase para jugar.
          </p>
        )}
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-5 lg:grid-cols-[1fr_1.1fr_0.7fr]">
        <section className="order-1">
          <Caller
            current={current}
            called={called}
            progress={g.progress}
            startsIn={g.startsIn}
            deckDone={g.deckDone}
          />
        </section>

        <section className="order-2 flex flex-col items-center">
          {!me ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim()) join(name.trim());
              }}
              className="w-full max-w-sm rounded-2xl border-4 border-black bg-white p-5 text-center shadow-[6px_6px_0_#000]"
            >
              <p className="font-display text-2xl">¿Quién juega?</p>
              <p className="mt-1 text-sm text-black/60">Te toca una tabla de 16 cartas. ¡Llénala primero!</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={20}
                placeholder="Tu nombre"
                className="mt-4 w-full rounded-xl border-4 border-black px-4 py-3 text-lg outline-none focus:bg-amarillo/20"
              />
              <button
                type="submit"
                disabled={joining || !name.trim() || demo}
                className="btn-loteria mt-4 w-full bg-rosa text-white"
              >
                {joining ? "Repartiendo…" : "¡Jugar!"}
              </button>
              {msg && <p className="mt-3 text-sm font-bold text-rosa">{msg}</p>}
            </form>
          ) : (
            <div className="w-full max-w-md">
              <div className="mb-2 flex items-baseline justify-between">
                <p className="font-display text-lg">Tabla de {me.name}</p>
                <p className="text-sm font-bold">
                  🫘 {me.marked.length}/16
                </p>
              </div>
              <div className="grid grid-cols-4 gap-1.5 rounded-xl border-4 border-black bg-azul p-2 shadow-[6px_6px_0_#000] sm:gap-2">
                {me.board.map((id) => (
                  <LoteriaCard
                    key={id}
                    id={id}
                    size="md"
                    marked={me.marked.includes(id)}
                    shake={shakeId === id}
                    onClick={() => tap(id)}
                  />
                ))}
              </div>
              <button
                onClick={shout}
                disabled={!!game?.winner_id}
                className={`btn-loteria mt-4 w-full text-3xl ${allMarked ? "animate-bounce bg-rosa text-white" : "bg-amarillo"}`}
              >
                ¡LOTERÍA!
              </button>
              {msg && (
                <p className="animate-shake mt-3 text-center font-display text-xl text-rosa">{msg}</p>
              )}
            </div>
          )}
        </section>

        <aside className="order-3 rounded-2xl border-4 border-black bg-white p-4 shadow-[6px_6px_0_#000] lg:self-start">
          <h2 className="font-display text-xl">Jugadores ({g.players.length})</h2>
          <ul className="mt-2 max-h-72 space-y-1 overflow-auto text-sm">
            {g.players.length === 0 && <li className="text-black/50">Nadie todavía… ¡sé el primero!</li>}
            {[...g.players]
              .sort((a, b) => b.marked.length - a.marked.length)
              .map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2">
                  <span className="truncate font-semibold">
                    {p.user_id === userId ? "⭐ " : ""}
                    {p.name}
                  </span>
                  <span className="shrink-0 rounded bg-crema px-1.5 font-mono text-xs">
                    🫘 {p.marked.length}/16
                  </span>
                </li>
              ))}
          </ul>
          <Link href="/host" className="mt-4 block text-center text-xs font-bold text-azul underline">
            📺 Pantalla para proyectar
          </Link>
        </aside>
      </main>

      <footer className="pb-4 text-center text-xs text-black/50">
        Supabase Builder Day CDMX · Cartas originales de cultura dev
      </footer>

      {game?.winner_id && (
        <WinnerOverlay
          key={game.id}
          name={game.winner_name ?? "Alguien"}
          seconds={g.nextGameIn}
          isMe={game.winner_id === userId}
        />
      )}
    </div>
  );
}
