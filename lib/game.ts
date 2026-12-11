export const CARD_MS = 8000; // cada carta dura 8 s
export const DECK_SIZE = 24;
export const BOARD_SIZE = 16;
export const GRACE_MS = 30000; // gracia tras la última carta
export const PREP_MS = 5000; // los juegos nuevos arrancan 5 s después de crearse
export const WINNER_MS = 10000; // cuenta regresiva tras un ganador

export type Game = {
  id: string;
  deck: number[];
  started_at: string;
  winner_id: string | null;
  winner_name: string | null;
  finished_at: string | null;
};

export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function newDeck(): number[] {
  return shuffle(Array.from({ length: DECK_SIZE }, (_, i) => i));
}

export function newBoard(): number[] {
  return newDeck().slice(0, BOARD_SIZE);
}

/**
 * Parseo de timestamptz robusto para todos los navegadores. Safari devuelve NaN
 * con "2026-12-11 00:49:48.359646+00" (espacio, microsegundos, offset corto).
 */
export function parseTs(ts: string): number {
  const fast = Date.parse(ts);
  const norm = ts
    .trim()
    .replace(" ", "T")
    .replace(/(\.\d{3})\d+/, "$1")
    .replace(/([+-]\d{2})$/, "$1:00")
    .replace(/([+-]\d{2})(\d{2})$/, "$1:$2");
  const safe = Date.parse(norm);
  return Number.isNaN(safe) ? fast : safe;
}

/** Cuántas cartas se han cantado en `nowMs` (0..24). */
export function calledCount(startedAt: string, nowMs: number): number {
  const elapsed = nowMs - parseTs(startedAt);
  if (elapsed < 0) return 0;
  return Math.min(DECK_SIZE, Math.floor(elapsed / CARD_MS) + 1);
}

export function gameEndMs(startedAt: string): number {
  return parseTs(startedAt) + DECK_SIZE * CARD_MS + GRACE_MS;
}

// Mazo determinista para el modo demo (sin Supabase)
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function demoGame(nowMs: number): Game {
  const cycle = DECK_SIZE * CARD_MS + GRACE_MS;
  const slot = Math.floor(nowMs / cycle);
  return {
    id: "demo-" + slot,
    deck: shuffle(
      Array.from({ length: DECK_SIZE }, (_, i) => i),
      mulberry32(slot)
    ),
    started_at: new Date(slot * cycle).toISOString(),
    winner_id: null,
    winner_name: null,
    finished_at: null,
  };
}
