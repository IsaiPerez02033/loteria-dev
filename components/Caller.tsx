"use client";
import { cardText, useI18n } from "@/lib/i18n";
import { LoteriaCard } from "./LoteriaCard";

type Props = {
  current: number | null;
  called: number[];
  progress: number;
  startsIn: number;
  deckDone: boolean;
};

function Placeholder({ startsIn }: { startsIn: number }) {
  const { t } = useI18n();
  return (
    <div className="@container w-full">
      <div className="card-paper flex aspect-[5/7] w-full flex-col items-center justify-center rounded-[4cqw] p-[4.5cqw] shadow-[0_10px_24px_-10px_rgba(60,30,10,.55)]">
        <div className="flex h-full w-full flex-col items-center justify-center rounded-[2cqw] border-[1.4cqw] border-ink bg-[repeating-linear-gradient(45deg,#24418F_0_6px,#1e3778_6px_12px)] text-center">
          <span className="font-slab text-[15cqw] leading-none text-amarillo">LOTERÍA</span>
          <span className="mt-[3cqw] font-display text-[9cqw] italic text-white/90">
            {startsIn > 0 ? t.startsIn(startsIn) : t.shuffling}
          </span>
        </div>
      </div>
    </div>
  );
}

function Progress({ progress, done }: { progress: number; done: boolean }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuenow={Math.round(progress * 100)}>
      <div
        className={`h-full rounded-full transition-[width] duration-100 ease-linear ${done ? "bg-ink/30" : "bg-rosa"}`}
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}

function History({ called, max }: { called: number[]; max: number }) {
  const { lang } = useI18n();
  const history = called.slice(0, -1).slice(-max).reverse();
  if (!history.length) return null;
  return (
    <div className="flex gap-1.5">
      {history.map((id, i) => (
        <div key={id} className="w-9 shrink-0 sm:w-11" style={{ opacity: 1 - i * 0.1 }} title={cardText(id, lang).nombre}>
          <LoteriaCard id={id} flat />
        </div>
      ))}
    </div>
  );
}

/** Carta grande con verso, progreso e historial. */
export function Caller({ current, called, progress, startsIn, deckDone, big }: Props & { big?: boolean }) {
  const { lang, t } = useI18n();
  const card = current !== null ? { id: current, ...cardText(current, lang) } : null;
  return (
    <div className="flex flex-col items-center gap-4">
      <div className={`w-full ${big ? "max-w-[24rem]" : "max-w-[16rem]"}`}>
        {card ? (
          <div key={card.id} className="animate-flip">
            <LoteriaCard id={card.id} className="-rotate-[1.5deg]" />
          </div>
        ) : (
          <Placeholder startsIn={startsIn} />
        )}
      </div>
      <div className={`w-full ${big ? "max-w-[26rem]" : "max-w-[18rem]"} text-center`}>
        <p className={`min-h-[1.5em] font-display italic leading-tight text-rosa-dark ${big ? "text-4xl" : "text-2xl"}`}>
          {card ? `«${card.verso.replace(/[«»“”]/g, "")}»` : " "}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <span className="font-slab text-xs text-cafe tabular-nums">{String(called.length).padStart(2, "0")}/24</span>
          <Progress progress={progress} done={deckDone} />
        </div>
        {deckDone && <p className="mt-2 text-sm font-medium text-cafe">{t.deckDone}</p>}
      </div>
      <History called={called} max={big ? 8 : 6} />
    </div>
  );
}

/** Versión compacta para el celular mientras juegas. */
export function CallerStrip({ current, called, progress, startsIn, deckDone }: Props) {
  const { lang, t } = useI18n();
  const card = current !== null ? { id: current, ...cardText(current, lang) } : null;
  return (
    <div className="flex items-stretch gap-3">
      <div className="w-[34%] max-w-[9rem] shrink-0">
        {card ? (
          <div key={card.id} className="animate-flip">
            <LoteriaCard id={card.id} />
          </div>
        ) : (
          <Placeholder startsIn={startsIn} />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
        <div>
          <p className="eyebrow">{card ? t.cardOf(called.length) : t.getReady}</p>
          <p className="mt-1 font-slab text-lg uppercase leading-tight">{card?.nombre ?? "—"}</p>
          <p className="mt-1 font-display text-base italic leading-snug text-rosa-dark">
            {card ? `«${card.verso.replace(/[«»“”]/g, "")}»` : startsIn > 0 ? t.startsIn(startsIn) : ""}
          </p>
        </div>
        <div className="mt-2 space-y-2">
          <Progress progress={progress} done={deckDone} />
          <div className="overflow-hidden">
            <History called={called} max={5} />
          </div>
        </div>
      </div>
    </div>
  );
}
