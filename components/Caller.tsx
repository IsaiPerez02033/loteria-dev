"use client";
import { CARDS } from "@/lib/cards";
import { LoteriaCard } from "./LoteriaCard";

/** Carta actual gigante + barra de 8 s + historial. */
export function Caller({
  current,
  called,
  progress,
  startsIn,
  deckDone,
  big = false,
}: {
  current: number | null;
  called: number[];
  progress: number;
  startsIn: number;
  deckDone: boolean;
  big?: boolean;
}) {
  const history = called.slice(0, -1).slice(-8).reverse();
  const card = current !== null ? CARDS[current] : null;
  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`w-full ${big ? "max-w-[26rem]" : "max-w-[15rem] sm:max-w-[17rem]"} [perspective:800px]`}>
        {card ? (
          <div key={card.id} className="animate-card-in">
            <LoteriaCard id={card.id} size="xl" className="-rotate-2" />
          </div>
        ) : (
          <div className="flex aspect-[3/4] w-full flex-col items-center justify-center rounded-lg border-[6px] border-black bg-amarillo p-4 text-center shadow-[3px_3px_0_#000]">
            <span className="text-7xl">🎴</span>
            <span className="mt-3 font-display text-2xl">
              {startsIn > 0 ? `¡Empieza en ${startsIn}!` : "Barajando…"}
            </span>
          </div>
        )}
      </div>
      {card && (
        <p className={`text-center font-display ${big ? "text-4xl" : "text-xl sm:text-2xl"} text-rosa drop-shadow-[2px_2px_0_#000]`}>
          {card.verso}
        </p>
      )}
      <div className="h-3 w-full max-w-[17rem] overflow-hidden rounded-full border-2 border-black bg-white">
        <div
          className="h-full bg-verde transition-[width] duration-100 ease-linear"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-black/60">
        {deckDone ? "¡Se acabaron las cartas!" : `Carta ${called.length} de 24`}
      </p>
      {history.length > 0 && (
        <div className="flex w-full max-w-md justify-center gap-1.5">
          {history.map((id, i) => (
            <div key={id} className="w-10 sm:w-12" style={{ opacity: 1 - i * 0.09 }}>
              <LoteriaCard id={id} size="sm" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
