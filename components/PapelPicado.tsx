const COLORS = ["#E4007C", "#FFC300", "#00A86B", "#1E3A8A", "#FF6B00", "#7B2CBF"];

export function PapelPicado({ count = 14 }: { count?: number }) {
  return (
    <div className="papel-picado" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="picado-flag"
          style={{ background: COLORS[i % COLORS.length], animationDelay: `${(i % 5) * 0.3}s` }}
        />
      ))}
    </div>
  );
}
