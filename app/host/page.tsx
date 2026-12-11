"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useGame } from "@/lib/useGame";
import { Caller } from "@/components/Caller";
import { PapelPicado } from "@/components/PapelPicado";
import { WinnerOverlay } from "@/components/WinnerOverlay";

export default function HostPage() {
  const g = useGame({ trackPresence: false });
  const [qr, setQr] = useState<string | null>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    const u = window.location.origin;
    setUrl(u.replace(/^https?:\/\//, ""));
    QRCode.toDataURL(u, { width: 480, margin: 1, color: { dark: "#000000", light: "#FFFFFF" } }).then(setQr);
  }, []);

  const top = [...g.players].sort((a, b) => b.marked.length - a.marked.length).slice(0, 8);

  return (
    <div className="flex min-h-screen flex-col">
      <PapelPicado count={18} />
      <h1 className="pt-4 text-center font-display text-6xl text-rosa drop-shadow-[4px_4px_0_#000] lg:text-8xl">
        LOTERÍA DEV
      </h1>
      <main className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-8 px-8 py-6 lg:grid-cols-[1fr_1.4fr_1fr]">
        <div className="flex flex-col items-center gap-4">
          <div className="rounded-2xl border-[6px] border-black bg-white p-3 shadow-[8px_8px_0_#000]">
            {qr ? <img src={qr} alt="QR para jugar" className="h-64 w-64" /> : <div className="h-64 w-64" />}
          </div>
          <p className="font-display text-3xl">¡Escanea y juega!</p>
          <p className="rounded-lg bg-azul px-3 py-1 font-mono text-lg text-white">{url}</p>
        </div>

        <Caller
          big
          current={g.current}
          called={g.called}
          progress={g.progress}
          startsIn={g.startsIn}
          deckDone={g.deckDone}
        />

        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border-[6px] border-black bg-amarillo p-5 text-center shadow-[8px_8px_0_#000]">
            <p className="font-display text-6xl">🔴 {g.online}</p>
            <p className="mt-1 font-bold uppercase">jugando ahora</p>
          </div>
          <div className="rounded-2xl border-[6px] border-black bg-white p-5 shadow-[8px_8px_0_#000]">
            <p className="font-display text-2xl">Tablas ({g.players.length})</p>
            <ul className="mt-2 space-y-1 text-lg">
              {top.map((p) => (
                <li key={p.id} className="flex justify-between gap-2">
                  <span className="truncate font-semibold">{p.name}</span>
                  <span className="font-mono">🫘 {p.marked.length}/16</span>
                </li>
              ))}
              {top.length === 0 && <li className="text-black/50">Esperando jugadores…</li>}
            </ul>
          </div>
        </div>
      </main>
      {g.game?.winner_id && (
        <WinnerOverlay key={g.game.id} name={g.game.winner_name ?? "Alguien"} seconds={g.nextGameIn} />
      )}
    </div>
  );
}
