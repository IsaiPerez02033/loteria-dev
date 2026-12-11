import { CARDS, CARD_BG } from "@/lib/cards";

type Size = "xl" | "md" | "sm";

const sizes: Record<Size, { emoji: string; name: string; num: string; border: string }> = {
  xl: { emoji: "text-[7rem] sm:text-[9rem]", name: "text-xl sm:text-2xl", num: "text-lg", border: "border-[6px]" },
  md: { emoji: "text-4xl sm:text-5xl", name: "text-[0.6rem] sm:text-xs", num: "text-[0.6rem]", border: "border-[3px]" },
  sm: { emoji: "text-2xl", name: "text-[0.5rem]", num: "text-[0.5rem]", border: "border-2" },
};

export function LoteriaCard({
  id,
  size = "md",
  marked,
  dim,
  shake,
  onClick,
  className = "",
}: {
  id: number;
  size?: Size;
  marked?: boolean;
  dim?: boolean;
  shake?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const c = CARDS[id];
  const s = sizes[size];
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      onClick={onClick}
      className={`relative aspect-[3/4] w-full select-none rounded-lg ${s.border} border-black bg-white p-1 shadow-[3px_3px_0_#000] transition ${
        onClick ? "active:scale-95 cursor-pointer" : ""
      } ${shake ? "animate-shake" : ""} ${dim ? "opacity-60" : ""} ${className}`}
    >
      <div
        className="flex h-full flex-col rounded border-2 border-black"
        style={{ background: CARD_BG[id % CARD_BG.length] }}
      >
        <span className={`self-start px-1 font-display ${s.num} leading-tight`}>{id + 1}</span>
        <span className={`flex flex-1 items-center justify-center ${s.emoji} leading-none`}>
          {c.emoji}
        </span>
        <span
          className={`border-t-2 border-black bg-white px-0.5 py-0.5 text-center font-display ${s.name} leading-tight`}
        >
          {c.nombre}
        </span>
      </div>
      {marked && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="animate-pop text-4xl drop-shadow-[0_2px_0_rgba(0,0,0,0.5)] sm:text-5xl">
            🫘
          </span>
        </span>
      )}
    </Tag>
  );
}
