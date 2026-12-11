/* Ilustraciones originales de las 24 cartas. viewBox 0 0 100 100, trazo tinta. */
const K = "#1B1B1B";
const R = "#D6246E";
const Y = "#F2B33D";
const G = "#1F8A5B";
const B = "#24418F";
const O = "#E0662B";
const W = "#FFFDF7";

function Art({ id }: { id: number }) {
  switch (id) {
    case 0: // El Bug
      return (
        <>
          <path d="M35 50 18 43M35 62H15M37 74l-17 8M65 50l17-7M65 62h20M63 74l17 8" fill="none" />
          <ellipse cx="50" cy="62" rx="20" ry="24" fill={R} />
          <path d="M50 40v46" fill="none" />
          <g fill={K} stroke="none">
            <circle cx="41" cy="56" r="3.2" /><circle cx="59" cy="56" r="3.2" />
            <circle cx="42" cy="71" r="3.2" /><circle cx="58" cy="71" r="3.2" />
          </g>
          <circle cx="50" cy="36" r="10" fill={K} />
          <path d="M46 28Q40 16 31 14M54 28q6-12 15-14" fill="none" />
          <circle cx="46" cy="35" r="2" fill={W} stroke="none" /><circle cx="54" cy="35" r="2" fill={W} stroke="none" />
        </>
      );
    case 1: // Deploy del Viernes
      return (
        <>
          <path d="M42 76q8 24 16 0Z" fill={O} />
          <path d="M46 76q4 12 8 0Z" fill={Y} stroke="none" />
          <path d="M40 60 27 79l13-3ZM60 60l13 19-13-3Z" fill={R} />
          <path d="M50 10c16 14 16 46 10 66H40c-6-20-6-52 10-66Z" fill={W} />
          <path d="M50 10c7 6 10 12 11 19H39c1-7 4-13 11-19Z" fill={R} />
          <circle cx="50" cy="46" r="7" fill={B} />
          <g fill={Y} stroke="none"><circle cx="20" cy="22" r="2.5" /><circle cx="80" cy="30" r="2" /><circle cx="78" cy="12" r="1.6" /></g>
        </>
      );
    case 2: // Base de Datos
      return (
        <>
          <path d="M26 28v44a24 9 0 0 0 48 0V28" fill={G} />
          <path d="M26 43a24 9 0 0 0 48 0M26 57a24 9 0 0 0 48 0" fill="none" />
          <ellipse cx="50" cy="28" rx="24" ry="9" fill="#7FD3A8" />
          <g fill={Y} stroke="none"><circle cx="34" cy="52" r="2" /><circle cx="34" cy="66" r="2" /><circle cx="34" cy="80" r="2" /></g>
        </>
      );
    case 3: // Café
      return (
        <>
          <ellipse cx="46" cy="84" rx="30" ry="5" fill={Y} />
          <path d="M66 48h6a9 9 0 0 1 0 18h-6" fill="none" strokeWidth="4" />
          <path d="M26 38h40v34a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8Z" fill={W} />
          <path d="M26 52h40v10H26Z" fill={R} />
          <path d="M37 30q-4-6 0-11t0-11M47 30q-4-6 0-11t0-11M57 30q-4-6 0-11t0-11" fill="none" strokeWidth="2.5" />
        </>
      );
    case 4: // Merge Conflict
      return (
        <>
          {[38, -38].map((r) => (
            <g key={r} transform={`rotate(${r} 50 50)`}>
              <path d="M47 64V20l3-10 3 10v44Z" fill={W} />
              <rect x="37" y="63" width="26" height="6" rx="2" fill={Y} />
              <rect x="47" y="69" width="6" height="14" fill={B} />
              <circle cx="50" cy="87" r="4" fill={Y} />
            </g>
          ))}
          <path d="M50 6l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill={O} />
        </>
      );
    case 5: // Stack Overflow
      return (
        <>
          <rect x="20" y="70" width="60" height="13" rx="2" fill={B} />
          <rect x="25" y="57" width="52" height="13" rx="2" fill={R} />
          <rect x="18" y="44" width="56" height="13" rx="2" fill={G} />
          <rect x="28" y="31" width="46" height="13" rx="2" fill={Y} />
          <path d="M28 76h24M33 63h20M26 50h22M36 37h16" fill="none" stroke={W} strokeWidth="2.5" />
          <path d="M44 20h20M48 14h12" fill="none" stroke={O} strokeWidth="4" />
        </>
      );
    case 6: // La IA
      return (
        <>
          <path d="M50 22V13" fill="none" /><circle cx="50" cy="10" r="4" fill={R} />
          <rect x="17" y="36" width="7" height="16" rx="2" fill={Y} /><rect x="76" y="36" width="7" height="16" rx="2" fill={Y} />
          <rect x="24" y="22" width="52" height="44" rx="11" fill="#A9C0EC" />
          <circle cx="38" cy="42" r="7" fill={W} /><circle cx="62" cy="42" r="7" fill={W} />
          <circle cx="39" cy="43" r="3" fill={K} stroke="none" /><circle cx="63" cy="43" r="3" fill={K} stroke="none" />
          <rect x="38" y="54" width="24" height="5" rx="2.5" fill={K} />
          <rect x="32" y="70" width="36" height="18" rx="4" fill={B} />
          <circle cx="50" cy="79" r="3" fill={Y} stroke="none" />
        </>
      );
    case 7: // El Becario
      return (
        <>
          <circle cx="50" cy="48" r="18" fill={Y} />
          <path d="M36 33l6-6 8 6 8-6 6 6c-2-10-8-14-14-14s-12 4-14 14Z" fill={W} />
          <circle cx="44" cy="45" r="2.5" fill={K} stroke="none" /><circle cx="56" cy="45" r="2.5" fill={K} stroke="none" />
          <path d="M46 52h8l-4 5Z" fill={O} />
          <path d="M25 62l8-6 8 8 9-8 9 8 8-8 8 6c0 18-11 28-25 28S25 80 25 62Z" fill={W} />
          <path d="M60 74l6 4" fill="none" strokeWidth="2" />
        </>
      );
    case 8: // La Nube
      return (
        <>
          <path d="M27 72a14 14 0 0 1 2-28 19 19 0 0 1 36-6 15 15 0 0 1 8 34Z" fill={W} />
          <path d="M36 56q4 4 8 0M56 56q4 4 8 0" fill="none" strokeWidth="2.5" />
          <g fill="#7FA6E6"><path d="M36 80q-3 5 0 7t0-7Z" /><path d="M52 82q-3 5 0 7t0-7Z" /><path d="M66 80q-3 5 0 7t0-7Z" /></g>
        </>
      );
    case 9: // El Commit
      return (
        <>
          <path d="M50 12v76" fill="none" strokeWidth="4" />
          <path d="M50 30q24 0 24 20" fill="none" strokeWidth="4" strokeDasharray="1 7" />
          <circle cx="50" cy="15" r="5" fill={Y} /><circle cx="50" cy="85" r="5" fill={Y} />
          <circle cx="50" cy="50" r="17" fill={G} />
          <path d="M42 50l6 6 11-12" fill="none" stroke={W} strokeWidth="4.5" />
        </>
      );
    case 10: // El 404
      return (
        <>
          <path d="M28 86V44a22 22 0 0 1 44 0v42l-7-6-7 6-8-6-8 6-7-6Z" fill={W} />
          <ellipse cx="42" cy="46" rx="3.5" ry="5" fill={K} stroke="none" />
          <ellipse cx="58" cy="46" rx="3.5" ry="5" fill={K} stroke="none" />
          <ellipse cx="50" cy="61" rx="5" ry="6" fill={K} stroke="none" />
          <text x="82" y="22" fontSize="11" fontWeight="900" textAnchor="middle" fill={R} stroke="none">404</text>
        </>
      );
    case 11: // El Login
      return (
        <>
          <path d="M36 48V36a14 14 0 0 1 28 0v12" fill="none" strokeWidth="6" />
          <rect x="27" y="46" width="46" height="38" rx="6" fill={Y} />
          <circle cx="50" cy="61" r="5" fill={K} stroke="none" />
          <rect x="48" y="62" width="4" height="11" rx="1" fill={K} stroke="none" />
          <text x="50" y="96" fontSize="8" fontWeight="800" textAnchor="middle" fill={K} stroke="none" letterSpacing="2">••••••</text>
        </>
      );
    case 12: // Realtime
      return (
        <>
          <path d="M57 8 27 56h21l-7 36 33-52H53Z" fill={Y} />
          <path d="M16 36h10M12 50h12M18 64h8M78 54h10M76 68h12" fill="none" stroke={O} strokeWidth="3" />
        </>
      );
    case 13: // Pato de Goma
      return (
        <>
          <path d="M12 89q9-6 18 0t18 0 18 0 18 0" fill="none" stroke={B} />
          <path d="M20 60c0 18 17 26 34 26 19 0 28-12 26-28-10 5-21 3-25-4Z" fill={Y} />
          <circle cx="55" cy="38" r="17" fill={Y} />
          <path d="M69 40q15-1 14 6-6 5-15 2Z" fill={O} />
          <circle cx="59" cy="34" r="2.6" fill={K} stroke="none" />
          <path d="M33 64q11-9 21 2" fill="none" />
        </>
      );
    case 14: // La Daily
      return (
        <>
          <rect x="20" y="24" width="60" height="62" rx="6" fill={W} />
          <path d="M20 30a6 6 0 0 1 6-6h48a6 6 0 0 1 6 6v12H20Z" fill={R} />
          <path d="M35 16v14M65 16v14" fill="none" strokeWidth="4.5" />
          <text x="50" y="73" fontSize="24" fontWeight="900" textAnchor="middle" fill={K} stroke="none">9:00</text>
        </>
      );
    case 15: // El Timeout
      return (
        <>
          <path d="M32 20c0 20 14 24 14 30s-14 10-14 30h36c0-20-14-24-14-30s14-10 14-30Z" fill="#DCEAF7" />
          <path d="M38 30h24c-2 8-10 12-12 16-2-4-10-8-12-16Z" fill={Y} stroke="none" />
          <path d="M36 80c4-12 10-14 14-16 4 2 10 4 14 16Z" fill={Y} stroke="none" />
          <rect x="26" y="13" width="48" height="7" rx="2" fill={O} /><rect x="26" y="80" width="48" height="7" rx="2" fill={O} />
        </>
      );
    case 16: // El Hotfix
      return (
        <>
          {[35, -35].map((r) => (
            <g key={r} transform={`rotate(${r} 50 50)`}>
              <rect x="12" y="39" width="76" height="22" rx="11" fill="#EFC39B" />
              <rect x="38" y="39" width="24" height="22" fill={W} />
              <g fill="#C98B4E" stroke="none"><circle cx="20" cy="47" r="1.5" /><circle cx="26" cy="53" r="1.5" /><circle cx="74" cy="47" r="1.5" /><circle cx="80" cy="53" r="1.5" /></g>
            </g>
          ))}
        </>
      );
    case 17: // La Terminal
      return (
        <>
          <rect x="12" y="20" width="76" height="54" rx="6" fill={K} />
          <g stroke="none"><circle cx="21" cy="28" r="2.4" fill={R} /><circle cx="29" cy="28" r="2.4" fill={Y} /><circle cx="37" cy="28" r="2.4" fill={G} /></g>
          <path d="M24 42l10 8-10 8" fill="none" stroke="#5BE39A" strokeWidth="4" />
          <path d="M40 58h16" fill="none" stroke={W} strokeWidth="4" />
          <rect x="42" y="74" width="16" height="8" fill={W} /><rect x="30" y="82" width="40" height="5" rx="2" fill={W} />
        </>
      );
    case 18: // El Elefante
      return (
        <>
          <ellipse cx="26" cy="44" rx="13" ry="19" fill="#6F8FCF" />
          <ellipse cx="74" cy="44" rx="13" ry="19" fill="#6F8FCF" />
          <circle cx="50" cy="42" r="21" fill="#93ABDB" />
          <path d="M43 54c0 18 3 30 14 32 5 0 6-5 2-6-7-2-5-14-3-26Z" fill="#93ABDB" />
          <path d="M40 56q-6 8 1 13M60 56q6 8-1 13" fill={W} />
          <circle cx="42" cy="38" r="2.6" fill={K} stroke="none" /><circle cx="58" cy="38" r="2.6" fill={K} stroke="none" />
        </>
      );
    case 19: // El Legacy
      return (
        <>
          <path d="M74 66c10 2 16 8 22 14-12 1-20-3-25-7Z" fill={G} />
          <rect x="38" y="70" width="8" height="16" rx="2" fill={G} /><rect x="60" y="70" width="8" height="16" rx="2" fill={G} />
          <ellipse cx="55" cy="64" rx="24" ry="14" fill={G} />
          <path d="M34 62c-6-20-6-34 2-40 6-4 14-2 14 4 0 5-8 4-9 10-1 8 2 18 6 24Z" fill={G} />
          <circle cx="43" cy="25" r="1.8" fill={K} stroke="none" />
          <g fill={Y} stroke="none"><circle cx="50" cy="60" r="3" /><circle cx="62" cy="56" r="2.5" /><circle cx="66" cy="66" r="3" /></g>
        </>
      );
    case 20: // Product Manager
      return (
        <>
          <rect x="22" y="16" width="56" height="74" rx="6" fill="#C98B4E" />
          <rect x="29" y="25" width="42" height="58" fill={W} />
          <rect x="40" y="11" width="20" height="12" rx="3" fill="#B8B8B8" />
          {[38, 52, 66].map((y, i) => (
            <g key={y}>
              <rect x="34" y={y - 5} width="9" height="9" rx="1.5" fill={W} strokeWidth="2" />
              <path d={`M48 ${y}h17`} fill="none" strokeWidth="2.5" />
              {i < 2 && <path d={`M35 ${y - 1}l3 3 6-7`} fill="none" stroke={G} strokeWidth="2.5" />}
            </g>
          ))}
          <text x="66" y="80" fontSize="12" fontWeight="900" fill={R} stroke="none" textAnchor="middle">?</text>
        </>
      );
    case 21: // El Localhost
      return (
        <>
          <rect x="63" y="24" width="9" height="16" fill={R} />
          <path d="M14 50 50 19l36 31Z" fill={R} />
          <rect x="24" y="48" width="52" height="38" fill={Y} />
          <rect x="44" y="62" width="13" height="24" fill={B} />
          <rect x="29" y="56" width="10" height="10" fill={W} />
          <rect x="62" y="56" width="10" height="10" fill={W} />
          <path d="M34 56v10M29 61h10M67 56v10M62 61h10" fill="none" strokeWidth="1.5" />
        </>
      );
    case 22: // La Documentación
      return (
        <>
          <rect x="27" y="20" width="46" height="60" fill="#F5E6C4" />
          <path d="M35 34h30M35 42h30M35 50h24M35 58h30M35 66h18" fill="none" strokeWidth="2" stroke="#9A8A6A" />
          <rect x="21" y="14" width="58" height="10" rx="5" fill={Y} />
          <rect x="21" y="76" width="58" height="10" rx="5" fill={Y} />
          <path d="M60 26l12 0M72 26v12M72 26l-9 9M66 26q0 6 6 6" fill="none" strokeWidth="1.2" />
        </>
      );
    case 23: // El Rollback
      return (
        <>
          <path d="M72 34a27 27 0 1 0 3 24" fill="none" stroke={B} strokeWidth="8" />
          <path d="M61 20l17 12-18 8Z" fill={B} />
          <path d="M58 39 45 50l13 11ZM46 39 33 50l13 11Z" fill={R} />
        </>
      );
    default:
      return null;
  }
}

export function CardArt({ id, className = "" }: { id: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      aria-hidden
      stroke={K}
      strokeWidth={3}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <Art id={id} />
    </svg>
  );
}

/** Frijol pinto en SVG */
export function Bean({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden>
      <path
        d="M8 22C4 10 16 2 30 5c8 2 12-2 18 1 9 5 8 22-6 28-12 5-30 3-34-12Z"
        fill="#7A4326"
        stroke="#2A140A"
        strokeWidth="2.5"
      />
      <g fill="#C98B6A" opacity=".8">
        <ellipse cx="20" cy="14" rx="4" ry="2" />
        <ellipse cx="34" cy="24" rx="5" ry="2.2" />
        <ellipse cx="44" cy="13" rx="3" ry="1.6" />
        <ellipse cx="22" cy="27" rx="3" ry="1.5" />
      </g>
      <path d="M14 15q6-6 14-5" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
