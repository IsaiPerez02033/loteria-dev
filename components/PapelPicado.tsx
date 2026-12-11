const COLORS = ["#D6246E", "#F2B33D", "#1F8A5B", "#24418F", "#E0662B", "#7B4BA8"];

export function PapelPicado({ count = 16 }: { count?: number }) {
  return (
    <div className="papel-picado" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className={`picado-flag ${i >= 10 ? "hidden md:block" : ""}`}
          style={{ background: COLORS[i % COLORS.length], animationDelay: `${(i % 5) * 0.35}s` }}
        />
      ))}
    </div>
  );
}
