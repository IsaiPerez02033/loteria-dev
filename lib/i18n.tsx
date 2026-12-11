"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { CARDS } from "@/lib/cards";

export type Lang = "es" | "en";

const es = {
  online: "en línea",
  sound: "Efectos de sonido",
  voice: "Voz del cantor",
  langLabel: "Idioma",
  demo: "Modo demo: el cantor corre sin conexión a la base.",
  eyebrow: "Supabase Builder Day · CDMX",
  heroA: "La lotería de ",
  heroEm: "tu chamba",
  heroB: ", en tiempo real.",
  heroSub:
    "24 cartas originales de cultura dev. Todos juegan la misma ronda al mismo tiempo: el primero en llenar su tabla gana.",
  nameLabel: "Tu nombre",
  namePh: "¿Cómo te llamas?",
  play: "Jugar",
  dealing: "Repartiendo…",
  anon: "Sin registro. Entras con una sesión anónima.",
  liveNow: "Cantando ahora",
  steps: [
    ["Recibe tu tabla", "Escribe tu nombre y te tocan 16 cartas al azar."],
    ["Marca con frijol", "Cuando el gritón cante una carta tuya, tócala para ponerle su frijolito."],
    ["Grita ¡Lotería!", "Llena las 16 y grita antes que nadie. El servidor lo verifica."],
  ],
  boardOf: "Tabla de",
  tapHint: "Toca una carta cuando la canten. Si todavía no sale, no se deja marcar.",
  shout: "¡Lotería!",
  openHost: "Abrir pantalla para proyectar",
  footer: "Supabase Builder Day CDMX · Cartas e ilustraciones originales",
  marked: "marcada",
  cardOf: (n: number) => `Carta ${n} de 24`,
  getReady: "Prepárate",
  startsIn: (n: number) => `Arranca en ${n}…`,
  shuffling: "Barajando…",
  deckDone: "Se acabaron las cartas. Nuevo juego en un momento…",
  leaderboard: "Tabla de posiciones",
  players: (n: number) => `${n} ${n === 1 ? "jugador" : "jugadores"}`,
  emptyBoard: "Todavía nadie juega esta ronda. ¡Sé el primero!",
  you: "tú",
  congrats: "¡Felicidades!",
  weHaveWinner: "Tenemos ganador",
  youWon: "¡Ganaste tú!",
  filledFirst: "llenó su tabla primero",
  nextIn: "Siguiente juego en",
  someone: "Alguien",
  joinPhone: "Únete desde tu celular",
  scan: "Escanea y juega",
  qrAlt: "Código QR para jugar",
  speakLang: "es-MX",
  errors: {} as Record<string, string>,
  alreadyWon: (n: string) => `¡Ya ganó ${n}!`,
};

type Dict = typeof es;

const en: Dict = {
  online: "online",
  sound: "Sound effects",
  voice: "Caller voice",
  langLabel: "Language",
  demo: "Demo mode: the caller runs without a database connection.",
  eyebrow: "Supabase Builder Day · CDMX",
  heroA: "Lotería for ",
  heroEm: "devs",
  heroB: ", in real time.",
  heroSub: "Mexican Lotería meets dev culture — real-time multiplayer bingo built with Supabase in 90 min",
  nameLabel: "Your name",
  namePh: "What's your name?",
  play: "Play",
  dealing: "Dealing…",
  anon: "No sign-up. You join with an anonymous session.",
  liveNow: "Now calling",
  steps: [
    ["Get your board", "Type your name and get 16 random cards."],
    ["Mark it with a bean", "When the caller calls one of your cards, tap it to drop a bean on it."],
    ["Shout ¡Lotería!", "Fill all 16 and shout before anyone else. The server checks it."],
  ],
  boardOf: "Board of",
  tapHint: "Tap a card when it's called. If it hasn't come up yet, it won't let you mark it.",
  shout: "¡Lotería!",
  openHost: "Open projector screen",
  footer: "Supabase Builder Day CDMX · Original cards and illustrations",
  marked: "marked",
  cardOf: (n: number) => `Card ${n} of 24`,
  getReady: "Get ready",
  startsIn: (n: number) => `Starts in ${n}…`,
  shuffling: "Shuffling…",
  deckDone: "Out of cards. New game in a moment…",
  leaderboard: "Leaderboard",
  players: (n: number) => `${n} ${n === 1 ? "player" : "players"}`,
  emptyBoard: "Nobody's playing this round yet. Be the first!",
  you: "you",
  congrats: "Congrats!",
  weHaveWinner: "We have a winner",
  youWon: "You won!",
  filledFirst: "filled their board first",
  nextIn: "Next game in",
  someone: "Someone",
  joinPhone: "Join from your phone",
  scan: "Scan & play",
  qrAlt: "QR code to play",
  speakLang: "en-US",
  errors: {
    "¡Te faltan cartas!": "You're missing cards!",
    "¡Alguien gritó primero!": "Someone shouted first!",
    "No estás jugando": "You're not playing",
    "Juego no encontrado": "Game not found",
    "Sin sesión": "No session",
  },
  alreadyWon: (n: string) => `${n} already won!`,
};

const DICTS: Record<Lang, Dict> = { es, en };

/** Traducciones de las cartas: mismo humor, versión gringa. */
const CARDS_EN: [string, string][] = [
  ["The Bug", "The one that never leaves!"],
  ["The Friday Deploy", "Enjoy your weekend… on call!"],
  ["The Database", "Remembers everything"],
  ["The Coffee", "Dev fuel, extra strong"],
  ["The Merge Conflict", "A family feud!"],
  ["The Stack Overflow", "The buddy who knows it all"],
  ["The AI", "Does your homework for you"],
  ["The Intern", "The one who took down prod!"],
  ["The Cloud", "Can't see it, can't touch it"],
  ["The Commit", "“OK, NOW it's done”"],
  ["The 404", "Never there when you need it"],
  ["The Login", "And who are you?"],
  ["The Realtime", "Gossip, instantly!"],
  ["The Rubber Duck", "Listens without judging"],
  ["The Daily", "So what did you do yesterday?"],
  ["The Timeout", "Got tired of waiting"],
  ["The Hotfix", "Emergency band-aid"],
  ["The Terminal", "The scary black screen"],
  ["The Elephant", "Old but rock solid"],
  ["The Legacy", "Nobody gets it, nobody touches it"],
  ["The Product Manager", "“What if we just tweak it a bit?”"],
  ["The Localhost", "“Works on my machine”"],
  ["The Docs", "The ones nobody read"],
  ["The Rollback", "Back it up, back it up!"],
];

export function cardText(id: number, lang: Lang) {
  if (lang === "en") return { nombre: CARDS_EN[id][0], verso: CARDS_EN[id][1] };
  return { nombre: CARDS[id].nombre, verso: CARDS[id].verso };
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict; tErr: (m: string) => string };
const I18nCtx = createContext<Ctx>({ lang: "es", setLang: () => {}, t: es, tErr: (m) => m });

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const saved = localStorage.getItem("loteria-lang");
    const l: Lang =
      saved === "es" || saved === "en"
        ? saved
        : navigator.language?.toLowerCase().startsWith("es")
          ? "es"
          : "en";
    setLangState(l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "es" ? "es-MX" : "en";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("loteria-lang", l);
  }, []);

  const t = DICTS[lang];
  const tErr = useCallback(
    (m: string) => {
      if (lang === "es") return m;
      const won = m.match(/^¡Ya ganó (.+)!$/);
      if (won) return en.alreadyWon(won[1]);
      return en.errors[m] ?? m;
    },
    [lang]
  );

  return <I18nCtx.Provider value={{ lang, setLang, t, tErr }}>{children}</I18nCtx.Provider>;
}

export const useI18n = () => useContext(I18nCtx);

export function LangToggle({ big }: { big?: boolean }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.langLabel}
      className={`flex shrink-0 overflow-hidden rounded-full border border-ink/20 bg-white/60 font-semibold ${big ? "text-xl" : "text-xs"}`}
    >
      {(["es", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`uppercase transition ${big ? "px-4 py-2" : "px-2.5 py-2"} ${
            lang === l ? "bg-ink text-amarillo" : "text-cafe hover:text-ink"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
