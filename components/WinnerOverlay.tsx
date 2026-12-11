"use client";
import { useEffect } from "react";
import confetti from "canvas-confetti";
import { sfx } from "@/lib/sfx";
import { useI18n } from "@/lib/i18n";

export function WinnerOverlay({
  name,
  seconds,
  isMe,
  big,
}: {
  name: string;
  seconds: number | null;
  isMe?: boolean;
  big?: boolean;
}) {
  const { t } = useI18n();
  useEffect(() => {
    sfx.win();
    const colors = ["#D6246E", "#F2B33D", "#1F8A5B", "#24418F", "#E0662B"];
    const end = Date.now() + 2800;
    const frame = () => {
      confetti({ particleCount: 5, angle: 60, spread: 65, origin: { x: 0, y: 0.7 }, colors, shapes: ["square"] });
      confetti({ particleCount: 5, angle: 120, spread: 65, origin: { x: 1, y: 0.7 }, colors, shapes: ["square"] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2a1a0c]/70 p-6 backdrop-blur-[3px]" role="dialog" aria-live="assertive">
      <div className={`card-paper animate-flip w-full ${big ? "max-w-2xl" : "max-w-sm"} rounded-3xl p-3 shadow-2xl`}>
        <div className="rounded-2xl border-[3px] border-ink px-6 py-8 text-center">
          <p className="eyebrow">{isMe ? t.congrats : t.weHaveWinner}</p>
          <h2 className={`mt-2 font-slab uppercase leading-none text-rosa ${big ? "text-8xl" : "text-6xl"}`}>¡Lotería!</h2>
          <div className="mx-auto my-5 h-px w-24 bg-ink/20" />
          <p className={`font-display font-semibold ${big ? "text-5xl" : "text-3xl"}`}>
            {isMe ? t.youWon : name}
          </p>
          {!isMe && <p className="mt-1 text-cafe">{t.filledFirst}</p>}
          {seconds !== null && (
            <p className="mt-7 text-sm text-cafe">
              {t.nextIn}{" "}
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink font-slab text-base text-amarillo tabular-nums">
                {seconds}
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
