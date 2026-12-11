"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LangToggle, cardText, useI18n } from "@/lib/i18n";
import { getSupabase } from "@/lib/supabase/browser";
import { sfx, setSfxEnabled, unlockAudio } from "@/lib/sfx";
import { useGame, type PlayerRow } from "@/lib/useGame";
import { Caller, CallerStrip } from "./Caller";
import { Bean } from "./CardArt";
import { LoteriaCard } from "./LoteriaCard";
import { PapelPicado } from "./PapelPicado";
import { Ranking } from "./Ranking";
import { WinnerOverlay } from "./WinnerOverlay";

const NAME_KEY = "loteria-name";

function IconSound({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H3v6h3l5 4V5Z" fill="currentColor" />
      {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /> : <path d="m16 9 6 6M22 9l-6 6" />}
    </svg>
  );
}
function IconVoice({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <rect x="9" y="3" width="6" height="11" rx="3" fill={on ? "currentColor" : "none"} />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      {!on && <path d="M4 4l16 16" />}
    </svg>
  );
}

function Toggle({ on, onClick, label, children }: { on: boolean; onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      title={label}
      className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
        on ? "border-ink bg-ink text-amarillo" : "border-ink/20 bg-white/60 text-cafe hover:border-ink/40"
      }`}
    >
      {children}
    </button>
  );
}

export function GameScreen() {
  const g = useGame({ trackPresence: true });
  const { lang, t, tErr } = useI18n();
  const { game, demo, called, current } = g;
  const [name, setName] = useState("");
  const [me, setMe] = useState<PlayerRow | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);
  const [shakeId, setShakeId] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [msgKey, setMsgKey] = useState(0);
  const [voice, setVoice] = useState(false);
  const [sound, setSound] = useState(true);
  const joinedFor = useRef<string | null>(null);

  useEffect(() => {
    setName(localStorage.getItem(NAME_KEY) ?? "");
    setVoice(localStorage.getItem("loteria-voice") === "1");
    const s = localStorage.getItem("loteria-sound") !== "0";
    setSound(s);
    setSfxEnabled(s);
    getSupabase()?.auth.getSession().then(({ data }) => data.session && setUserId(data.session.user.id));
    // iOS/Safari: el audio solo se desbloquea con un gesto del usuario
    const unlock = () => unlockAudio();
    window.addEventListener("pointerdown", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, []);

  const flash = (text: string) => {
    setMsg(text);
    setMsgKey((k) => k + 1);
  };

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
      const { data: j, error } = await getSupabase()!.rpc("join_game", { p_name: playerName });
      if (error) throw error;
      setMe(j.player);
      joinedFor.current = j.game.id;
      if (j.game.id !== g.game?.id) g.setGame(j.game);
      localStorage.setItem(NAME_KEY, playerName);
    } catch (e) {
      flash((e as Error).message);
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

  // Sonido al cambiar de carta (solo si estás jugando)
  const playing = !!me;
  useEffect(() => {
    if (current !== null && playing) sfx.card();
  }, [current, playing]);

  // Voz del cantor
  useEffect(() => {
    if (!voice || current === null || typeof window === "undefined" || !window.speechSynthesis) return;
    const c = cardText(current, lang);
    const u = new SpeechSynthesisUtterance(`${c.nombre}. ${c.verso}`);
    u.lang = t.speakLang;
    u.rate = 1.05;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }, [current, voice, lang, t.speakLang]);

  const calledSet = new Set(called);

  const tap = async (id: number) => {
    if (!me || game?.winner_id) return;
    if (!calledSet.has(id)) {
      sfx.error();
      setShakeId(null);
      requestAnimationFrame(() => setShakeId(id));
      setTimeout(() => setShakeId((s) => (s === id ? null : s)), 500);
      return;
    }
    const isMarked = me.marked.includes(id);
    if (!isMarked) sfx.mark();
    const marked = isMarked ? me.marked.filter((m) => m !== id) : [...me.marked, id];
    setMe({ ...me, marked });
    await getSupabase()?.from("players").update({ marked }).eq("id", me.id);
  };

  const shout = async () => {
    if (!me || !game) return;
    setMsg(null);
    await token();
    const { data: j, error } = await getSupabase()!.rpc("claim_win", { p_game: game.id });
    if (error) return flash(error.message);
    if (j.ok) g.setGame(j.game);
    else {
      sfx.error();
      flash(j.error ?? "Algo falló");
    }
  };

  const allMarked = me ? me.board.every((c) => me.marked.includes(c)) : false;
  const online = Math.max(g.online, 1);

  const toggleSound = () => {
    unlockAudio();
    const v = !sound;
    setSound(v);
    setSfxEnabled(v);
    localStorage.setItem("loteria-sound", v ? "1" : "0");
  };
  const toggleVoice = () => {
    const v = !voice;
    setVoice(v);
    localStorage.setItem("loteria-voice", v ? "1" : "0");
    if (!v) window.speechSynthesis?.cancel();
    // iOS Safari exige que la primera frase salga de un toque: la decimos aquí
    else if (window.speechSynthesis) {
      const u = new SpeechSynthesisUtterance(lang === "es" ? "¡Corre y se va!" : "Here we go!");
      u.lang = t.speakLang;
      window.speechSynthesis.speak(u);
    }
  };

  const callerProps = {
    current,
    called,
    progress: g.progress,
    startsIn: g.startsIn,
    deckDone: g.deckDone,
  };

  return (
    <div className={`flex min-h-screen flex-col ${me ? "pb-28 lg:pb-0" : ""}`}>
      <PapelPicado />

      {/* Barra superior */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-slab text-xl leading-none tracking-wide text-rosa uppercase sm:text-2xl">Lotería</span>
          <span className="font-display text-lg italic leading-none sm:text-xl">Dev</span>
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-white/60 px-2.5 py-1.5 text-xs font-semibold">
            <span className="live-dot" /> {online}<span className="hidden sm:inline"> {t.online}</span>
          </span>
          <LangToggle />
          <Toggle on={sound} onClick={toggleSound} label={t.sound}>
            <IconSound on={sound} />
          </Toggle>
          <Toggle on={voice} onClick={toggleVoice} label={t.voice}>
            <IconVoice on={voice} />
          </Toggle>
        </div>
      </header>

      {demo && (
        <p className="mx-auto mb-2 max-w-md rounded-full bg-amarillo/30 px-4 py-1 text-center text-xs text-cafe">
          {t.demo}
        </p>
      )}

      {!me ? (
        /* ---------- Bienvenida ---------- */
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
          <section className="grid items-center gap-10 py-6 lg:grid-cols-[1.15fr_1fr] lg:py-12">
            <div className="animate-rise text-center lg:text-left">
              <p className="eyebrow">{t.eyebrow}</p>
              <h1 className="mt-3 font-display text-[3.4rem] font-semibold leading-[0.95] tracking-tight sm:text-7xl">
                {t.heroA}<em className="text-rosa">{t.heroEm}</em>{t.heroB}
              </h1>
              <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cafe lg:mx-0 lg:text-lg">
                {t.heroSub}
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  unlockAudio();
                  if (name.trim()) join(name.trim());
                }}
                className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row lg:mx-0"
              >
                <label className="sr-only" htmlFor="name">{t.nameLabel}</label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={20}
                  autoComplete="nickname"
                  autoCorrect="off"
                  autoCapitalize="words"
                  spellCheck={false}
                  enterKeyHint="go"
                  placeholder={t.namePh}
                  className="h-14 w-full min-w-0 rounded-xl sm:flex-1 border border-ink/20 bg-white px-4 text-lg shadow-inner outline-none transition placeholder:text-ink/35 focus:border-rosa focus:ring-4 focus:ring-rosa/15"
                />
                <button type="submit" disabled={joining || !name.trim() || demo} className="btn-primary h-14">
                  {joining ? t.dealing : t.play}
                </button>
              </form>
              {msg && <p key={msgKey} className="animate-shake mt-3 text-sm font-semibold text-rosa-dark">{tErr(msg)}</p>}
              <p className="mt-4 text-xs text-cafe/80">{t.anon}</p>
            </div>

            <div className="animate-rise [animation-delay:120ms]">
              <div className="panel relative mx-auto max-w-sm px-6 pb-6 pt-5">
                <p className="mb-4 flex items-center justify-center gap-2 text-center eyebrow">
                  <span className="live-dot" /> {t.liveNow}
                </p>
                <Caller {...callerProps} />
              </div>
            </div>
          </section>

          {/* Cómo se juega */}
          <section className="grid gap-4 pb-6 sm:grid-cols-3">
            {t.steps.map(([t, d], i) => (
              <div key={t} className="panel animate-rise flex gap-4 p-5" style={{ animationDelay: `${200 + i * 80}ms` }}>
                <span className="font-slab text-3xl leading-none text-rosa">{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-semibold">{t}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cafe">{d}</p>
                </div>
              </div>
            ))}
          </section>

          <section className="pb-10">
            <Ranking players={g.players} me={userId} />
          </section>
        </main>
      ) : (
        /* ---------- Jugando ---------- */
        <main className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 pb-6 sm:px-6 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,18rem)] lg:items-start lg:pt-4">
          {/* Cantor: tira compacta en móvil, carta grande en escritorio */}
          <section className="lg:hidden">
            <div className="panel p-3">
              <CallerStrip {...callerProps} />
            </div>
          </section>
          <section className="hidden lg:block">
            <div className="panel sticky top-4 px-5 pb-5 pt-4">
              <p className="mb-3 flex items-center justify-center gap-2 eyebrow">
                <span className="live-dot" /> {t.liveNow}
              </p>
              <Caller {...callerProps} />
            </div>
          </section>

          {/* Tabla */}
          <section className="lg:mx-auto lg:w-full lg:max-w-[28rem]">
            <div className="mb-3 flex items-end justify-between px-1">
              <div>
                <p className="eyebrow">{t.boardOf}</p>
                <p className="font-display text-2xl font-semibold leading-tight">{me.name}</p>
              </div>
              <div className="flex items-center gap-1.5 font-slab text-lg tabular-nums">
                <Bean className="w-6" /> {me.marked.length}<span className="text-cafe/60">/16</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#3a2616] p-2 shadow-[0_18px_40px_-20px_rgba(40,20,5,.8)] sm:p-3">
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
                {me.board.map((id) => (
                  <LoteriaCard
                    key={id}
                    id={id}
                    flat
                    marked={me.marked.includes(id)}
                    shake={shakeId === id}
                    onClick={() => tap(id)}
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 px-1 text-center text-xs text-cafe">
              {t.tapHint}
            </p>

            {/* Botón ¡Lotería!: fijo abajo en móvil */}
            <div className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-papel via-papel/95 to-transparent px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-6 lg:static lg:mt-5 lg:bg-none lg:p-0">
              {msg && (
                <p key={msgKey} className="animate-shake mb-2 text-center font-slab text-lg text-rosa-dark uppercase">
                  {tErr(msg)}
                </p>
              )}
              <button
                onClick={shout}
                disabled={!!game?.winner_id}
                className={`btn-primary h-16 w-full text-2xl ${allMarked ? "animate-glow" : "bg-ink shadow-[0_4px_0_#000] hover:bg-ink/90"}`}
              >
                {t.shout}
              </button>
            </div>
          </section>

          <aside>
            <Ranking players={g.players} me={userId} />
            <Link href="/host" className="mt-3 block text-center text-xs font-semibold text-cafe underline decoration-ink/20 underline-offset-4 hover:text-ink">
              {t.openHost}
            </Link>
          </aside>
        </main>
      )}

      <footer className="mx-auto w-full max-w-6xl px-4 py-6 text-center text-xs text-cafe/80 sm:px-6">
        {t.footer}
      </footer>

      {game?.winner_id && (
        <WinnerOverlay
          key={game.id}
          name={game.winner_name ?? t.someone}
          seconds={g.nextGameIn}
          isMe={game.winner_id === userId}
        />
      )}
    </div>
  );
}
