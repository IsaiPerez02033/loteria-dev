"use client";
import { useEffect } from "react";
import confetti from "canvas-confetti";

export function WinnerOverlay({
  name,
  seconds,
  isMe,
}: {
  name: string;
  seconds: number | null;
  isMe?: boolean;
}) {
  useEffect(() => {
    const colors = ["#E4007C", "#FFC300", "#00A86B", "#1E3A8A"];
    const end = Date.now() + 2500;
    const frame = () => {
      confetti({ particleCount: 6, angle: 60, spread: 70, origin: { x: 0 }, colors });
      confetti({ particleCount: 6, angle: 120, spread: 70, origin: { x: 1 }, colors });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6 backdrop-blur-sm">
      <div className="animate-card-in w-full max-w-md rounded-2xl border-[6px] border-black bg-amarillo p-8 text-center shadow-[8px_8px_0_#000]">
        <div className="text-8xl">🏆</div>
        <h2 className="mt-4 font-display text-4xl text-rosa drop-shadow-[2px_2px_0_#000]">¡LOTERÍA!</h2>
        <p className="mt-3 text-2xl font-bold">
          {isMe ? "¡Ganaste tú! 🎉" : `${name} ganó`}
        </p>
        {seconds !== null && (
          <p className="mt-6 font-display text-lg">
            Siguiente juego en <span className="text-3xl text-azul">{seconds}</span>
          </p>
        )}
      </div>
    </div>
  );
}
