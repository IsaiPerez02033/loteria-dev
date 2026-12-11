"use client";
import type { PlayerRow } from "@/lib/useGame";

export function Ranking({
  players,
  me,
  max = 10,
  big,
}: {
  players: PlayerRow[];
  me?: string | null;
  max?: number;
  big?: boolean;
}) {
  const sorted = [...players].sort((a, b) => b.marked.length - a.marked.length).slice(0, max);
  return (
    <div className="panel p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h2 className={`font-display font-semibold ${big ? "text-3xl" : "text-lg"}`}>Tabla de posiciones</h2>
        <span className="eyebrow">{players.length} {players.length === 1 ? "jugador" : "jugadores"}</span>
      </div>
      {sorted.length === 0 ? (
        <p className="mt-4 text-sm text-cafe">Todavía nadie juega esta ronda. ¡Sé el primero!</p>
      ) : (
        <ol className={`mt-4 space-y-3 ${big ? "text-xl" : "text-sm"}`}>
          {sorted.map((p, i) => {
            const pct = (p.marked.length / 16) * 100;
            const mine = p.user_id === me;
            return (
              <li key={p.id} className="animate-rise" style={{ animationDelay: `${i * 40}ms` }}>
                <div className="flex items-center gap-3">
                  <span
                    className={`flex shrink-0 items-center justify-center rounded-full font-slab ${
                      big ? "h-9 w-9 text-base" : "h-6 w-6 text-[0.7rem]"
                    } ${i === 0 ? "bg-amarillo text-ink" : "bg-ink/8 text-cafe"}`}
                  >
                    {i + 1}
                  </span>
                  <span className={`min-w-0 flex-1 truncate ${mine ? "font-bold text-rosa-dark" : "font-medium"}`}>
                    {p.name}
                    {mine && <span className="ml-1.5 text-[0.65rem] font-semibold tracking-wider text-cafe uppercase">tú</span>}
                  </span>
                  <span className="font-slab tabular-nums text-cafe">{p.marked.length}/16</span>
                </div>
                <div className={`mt-1.5 overflow-hidden rounded-full bg-ink/8 ${big ? "ml-12 h-2.5" : "ml-9 h-1.5"}`}>
                  <div
                    className={`h-full rounded-full transition-[width] duration-700 ease-out ${i === 0 ? "bg-amarillo" : mine ? "bg-rosa" : "bg-verde"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
