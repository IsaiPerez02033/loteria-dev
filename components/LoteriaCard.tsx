"use client";
import { CARD_BG } from "@/lib/cards";
import { cardText, useI18n } from "@/lib/i18n";
import { Bean, CardArt } from "./CardArt";

/**
 * Carta estilo lotería clásica. El elemento externo es el container y todo lo
 * de adentro escala en cqw, así sirve igual en historial, tabla y carta gigante.
 */
export function LoteriaCard({
  id,
  marked,
  shake,
  onClick,
  className = "",
  flat,
}: {
  id: number;
  marked?: boolean;
  shake?: boolean;
  onClick?: () => void;
  className?: string;
  flat?: boolean;
}) {
  const { lang, t } = useI18n();
  const c = cardText(id, lang);
  const Tag = onClick ? "button" : "div";
  // Tamaño según la palabra más larga, para que nada se corte (DOCUMENTACIÓN, OVERFLOW…)
  const nameSize = (n: string) => {
    const longest = Math.max(...n.split(" ").map((w) => w.length));
    if (longest >= 12) return "text-[7.4cqw]";
    if (longest >= 9 || n.length > 16) return "text-[8.6cqw]";
    return "text-[10cqw]";
  };
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      aria-label={onClick ? `${c.nombre}${marked ? ` (${t.marked})` : ""}` : undefined}
      aria-pressed={onClick ? !!marked : undefined}
      className={`@container block w-full select-none text-left ${
        onClick ? "cursor-pointer transition-transform duration-150 active:scale-[.96]" : ""
      } ${shake ? "animate-shake" : ""} ${className}`}
    >
      <div
        className={`card-paper relative aspect-[5/7] w-full rounded-[4cqw] p-[4.5cqw] ${
          flat ? "shadow-[0_1px_2px_rgba(0,0,0,.25)]" : "shadow-[0_1px_0_rgba(0,0,0,.25),0_10px_24px_-10px_rgba(60,30,10,.55)]"
        }`}
      >
        <div
          className="relative flex h-full flex-col overflow-hidden rounded-[2cqw] border-[1.4cqw] border-ink"
          style={{ background: CARD_BG[id % CARD_BG.length] }}
        >
          <span className="absolute left-[4cqw] top-[3cqw] z-10 font-slab text-[11cqw] leading-none text-ink">
            {id + 1}
          </span>
          <div className="sunburst flex min-h-0 flex-1 items-center justify-center px-[9cqw] pt-[9cqw] pb-[2cqw]">
            <CardArt id={id} className={`h-full max-h-full w-full transition duration-300 ${marked ? "opacity-50 saturate-50" : ""}`} />
          </div>
          <div className="flex h-[26cqw] shrink-0 items-center justify-center border-t-[1.4cqw] border-ink bg-[#FFFDF7] px-[3cqw]">
            <span className={`line-clamp-2 text-center font-slab ${nameSize(c.nombre)} uppercase leading-[1.1] tracking-wide text-ink pt-[0.18em]`}>
              {c.nombre}
            </span>
          </div>
        </div>
        {marked && (
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Bean className="animate-bean w-[50%] drop-shadow-[0_3px_2px_rgba(0,0,0,.35)]" />
          </span>
        )}
      </div>
    </Tag>
  );
}
