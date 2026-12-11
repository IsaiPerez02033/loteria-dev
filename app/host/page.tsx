"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useGame } from "@/lib/useGame";
import { Caller } from "@/components/Caller";
import { PapelPicado } from "@/components/PapelPicado";
import { Ranking } from "@/components/Ranking";
import { WinnerOverlay } from "@/components/WinnerOverlay";
import { LangToggle, useI18n } from "@/lib/i18n";

export default function HostPage() {
  const g = useGame({ trackPresence: false });
  const { t } = useI18n();
  const [qr, setQr] = useState<string | null>(null);
  const [url, setUrl] = useState("");

  useEffect(() => {
    const u = window.location.origin;
    setUrl(u.replace(/^https?:\/\//, ""));
    QRCode.toDataURL(u, { width: 560, margin: 1, color: { dark: "#1B1B1B", light: "#FFFDF7" } }).then(setQr);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <PapelPicado count={20} />
      <header className="mx-auto flex w-full max-w-[110rem] items-center justify-between px-10 pt-6">
        <div className="flex items-baseline gap-3">
          <span className="font-slab text-6xl tracking-wide text-rosa uppercase">Lotería</span>
          <span className="font-display text-5xl italic">Dev</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-3 rounded-full border border-ink/15 bg-white/60 px-5 py-2 text-2xl font-semibold">
            <span className="live-dot !h-3 !w-3" /> {g.online} {t.online}
          </span>
          <LangToggle big />
        </div>
      </header>
      <main className="mx-auto grid w-full max-w-[110rem] flex-1 items-center gap-12 px-10 py-8 lg:grid-cols-[1fr_1.3fr_1fr]">
        <div className="panel flex flex-col items-center gap-5 p-8 text-center">
          <p className="eyebrow !text-sm">{t.joinPhone}</p>
          <div className="card-paper rounded-2xl p-3 shadow-lg">
            {qr ? <img src={qr} alt={t.qrAlt} className="h-72 w-72 rounded-lg" /> : <div className="h-72 w-72" />}
          </div>
          <p className="font-display text-4xl font-semibold">{t.scan}</p>
          <p className="font-slab text-xl text-cafe">{url}</p>
        </div>

        <Caller big current={g.current} called={g.called} progress={g.progress} startsIn={g.startsIn} deckDone={g.deckDone} />

        <Ranking players={g.players} big max={8} />
      </main>
      {g.game?.winner_id && (
        <WinnerOverlay key={g.game.id} big name={g.game.winner_name ?? t.someone} seconds={g.nextGameIn} />
      )}
    </div>
  );
}
