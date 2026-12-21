import type { ReactElement } from "react";
import type { BackgroundId } from "../story/types";

function Windows() {
  const cells = [];
  for (let row = 0; row < 7; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      if (row === 1 && col === 2) continue;
      const x = 176 + col * 46;
      const y = 258 + row * 46;
      const lit = (row + col) % 5 === 0;
      cells.push(
        <rect
          key={`${row}-${col}`}
          x={x}
          y={y}
          width="14"
          height="24"
          rx="1"
          fill={lit ? "#243044" : "#100c12"}
          opacity={lit ? 0.9 : 0.75}
        />,
      );
    }
  }
  return <>{cells}</>;
}

function StreetArt() {
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1a30" />
          <stop offset="42%" stopColor="#161018" />
          <stop offset="100%" stopColor="#0b090c" />
        </linearGradient>
        <radialGradient id="moon" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f4e6cf" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#f4e6cf" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#f4e6cf" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp-glow" cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#f0c27a" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#f0c27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="facade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#221824" />
          <stop offset="48%" stopColor="#322433" />
          <stop offset="100%" stopColor="#161016" />
        </linearGradient>
      </defs>
      <rect width="390" height="844" fill="url(#sky)" />
      <circle cx="86" cy="128" r="78" fill="url(#moon)" />
      <ellipse cx="118" cy="118" rx="78" ry="16" fill="#1a1220" opacity="0.72" />
      <ellipse cx="62" cy="146" rx="48" ry="12" fill="#120e16" opacity="0.55" />
      <path d="M148 198 H378 V700 H148 Z" fill="#1c1420" />
      <path d="M138 188 H388 V214 H138 Z" fill="#3a2c38" />
      <path d="M148 214 H378 V232 H148 Z" fill="#241820" />
      <Windows />
      <rect x="268" y="304" width="26" height="40" fill="#f0c27a" />
      <rect x="268" y="304" width="26" height="40" fill="#fff4dc" opacity="0.28" />
      <path d="M274 344c2-22 8-28 12-28s8 8 10 28z" fill="#2a140e" />
      <path d="M228 548 h52 v140 h-52 z" fill="#0c0a0e" />
      <path d="M228 548 h52 v10 h-52 z" fill="#a68448" />
      <circle cx="270" cy="618" r="2" fill="#e4c48a" />
      <rect x="158" y="220" width="176" height="22" rx="2" fill="#120c14" opacity="0.8" />
      <text
        x="168"
        y="235"
        fill="#e4c48a"
        fontSize="11"
        letterSpacing="2.6"
        fontFamily="Georgia, serif"
      >
        VESPER & GREY
      </text>
      <path d="M0 690 H390 V844 H0 Z" fill="#0c0a0d" />
      <path d="M0 708 Q180 688 390 724 V790 Q200 760 0 792 Z" fill="#19141c" />
      <ellipse cx="281" cy="748" rx="36" ry="7" fill="#f0c27a" opacity="0.28" />
      <rect x="54" y="448" width="5" height="262" fill="#2c2430" />
      <path d="M40 448 h34 v10 H40 z" fill="#3a3040" />
      <circle cx="57" cy="430" r="46" fill="url(#lamp-glow)" />
      <circle cx="57" cy="448" r="5" fill="#f6e2b8" />
    </>
  );
}

function LobbyArt() {
  return (
    <>
      <defs>
        <linearGradient id="lobby-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2230" />
          <stop offset="100%" stopColor="#100c12" />
        </linearGradient>
      </defs>
      <rect width="390" height="844" fill="url(#lobby-bg)" />
      <path d="M40 120 H350 V760 H40 Z" fill="#1c2430" opacity="0.35" />
      <rect x="48" y="80" width="36" height="620" fill="#241c28" />
      <rect x="306" y="80" width="36" height="620" fill="#241c28" />
      <path d="M120 760 L250 420 L300 760 Z" fill="#1a141c" />
      <rect x="70" y="180" width="250" height="160" fill="#0e1822" opacity="0.55" />
      {Array.from({ length: 8 }, (_, index) => (
        <line
          key={index}
          x1={90 + index * 26}
          y1="186"
          x2={78 + index * 26}
          y2="330"
          stroke="rgba(210,220,230,0.16)"
          strokeWidth="1"
        />
      ))}
      <circle cx="196" cy="250" r="70" fill="#c9a36a" opacity="0.08" />
      <rect x="0" y="700" width="390" height="144" fill="#141016" />
    </>
  );
}

function OfficeArt() {
  return (
    <>
      <rect width="390" height="844" fill="#120c12" />
      <rect x="48" y="70" width="294" height="460" fill="#1a1218" />
      <rect x="68" y="92" width="254" height="340" fill="#101820" />
      {Array.from({ length: 12 }, (_, index) => (
        <line
          key={index}
          x1={86 + index * 20}
          y1="100"
          x2={70 + index * 20}
          y2="420"
          stroke="rgba(214,226,236,0.16)"
          strokeWidth="1.2"
        />
      ))}
      <rect x="36" y="560" width="320" height="16" fill="#3a241c" />
      <rect x="36" y="576" width="320" height="70" fill="#241610" />
      <rect x="78" y="500" width="16" height="76" fill="#d7b56a" />
      <ellipse cx="86" cy="520" rx="70" ry="36" fill="#e6b15a" opacity="0.2" />
      <rect x="250" y="520" width="70" height="8" fill="#4a3030" />
      <rect x="258" y="492" width="18" height="28" fill="#6e2436" />
    </>
  );
}

function CorridorArt() {
  return (
    <>
      <rect width="390" height="844" fill="#140e14" />
      <path d="M40 180 L190 300 L40 760 Z" fill="#1c141c" />
      <path d="M350 180 L200 300 L350 760 Z" fill="#1c141c" />
      <path d="M70 760 L190 340 L320 760 Z" fill="#2a1218" />
      <path d="M150 760 L190 360 L230 760 Z" fill="#4a2030" opacity="0.85" />
      {[0, 1, 2, 3].map((index) => (
        <g key={index}>
          <circle cx={120 - index * 14} cy={260 + index * 70} r={5 - index} fill="#e6b15a" opacity={0.35 - index * 0.06} />
          <circle cx={270 + index * 14} cy={260 + index * 70} r={5 - index} fill="#e6b15a" opacity={0.35 - index * 0.06} />
        </g>
      ))}
    </>
  );
}

function ArchivesArt() {
  return (
    <>
      <rect width="390" height="844" fill="#100e0e" />
      {Array.from({ length: 8 }, (_, index) => (
        <g key={index}>
          <rect x="18" y={120 + index * 62} width="110" height="48" fill="#2a2118" />
          <rect x="262" y={120 + index * 62} width="110" height="48" fill="#2a2118" />
          <rect x="28" y={132 + index * 62} width="28" height="28" fill="#3a2a1c" />
          <rect x="62" y={138 + index * 62} width="22" height="22" fill="#4a3020" />
          <rect x="292" y={132 + index * 62} width="34" height="26" fill="#3a2a1c" />
        </g>
      ))}
      <path d="M150 80 L240 80 L210 360 L180 360 Z" fill="#e6b15a" opacity="0.13" />
      <rect x="188" y="70" width="14" height="18" fill="#d7b56a" />
      <circle cx="195" cy="210" r="90" fill="#e6b15a" opacity="0.06" />
    </>
  );
}

function LedgerArt() {
  return (
    <>
      <rect width="390" height="844" fill="#0c090c" />
      <ellipse cx="196" cy="250" rx="150" ry="36" fill="#4a2c18" opacity="0.35" />
      <path d="M48 150 h128 c14 10 22 48 22 96 c0 52 -8 92 -22 104 H48 Z" fill="#ead7bf" />
      <path d="M342 150 H214 c-14 10 -22 48 -22 96 c0 52 8 92 22 104 h128 Z" fill="#f3e4ce" />
      <rect x="186" y="150" width="18" height="200" fill="#6e3a2a" />
      {Array.from({ length: 7 }, (_, index) => (
        <line
          key={`l-${index}`}
          x1="64"
          y1={188 + index * 16}
          x2="168"
          y2={188 + index * 16}
          stroke="#8a6848"
          strokeWidth="1"
          opacity="0.55"
        />
      ))}
      {Array.from({ length: 7 }, (_, index) => (
        <line
          key={`r-${index}`}
          x1="222"
          y1={188 + index * 16}
          x2="326"
          y2={188 + index * 16}
          stroke="#8a6848"
          strokeWidth="1"
          opacity="0.45"
        />
      ))}
      <rect x="300" y="118" width="8" height="36" rx="2" fill="#f4e7cf" />
      <ellipse cx="304" cy="112" rx="7" ry="12" fill="#f0c27a" />
      <ellipse cx="304" cy="108" rx="3" ry="6" fill="#fff4dc" opacity="0.8" />
    </>
  );
}

const ART: Record<BackgroundId, () => ReactElement> = {
  street: StreetArt,
  lobby: LobbyArt,
  office: OfficeArt,
  corridor: CorridorArt,
  archives: ArchivesArt,
  ledger: LedgerArt,
};

export function Scenery({ id }: { id: BackgroundId }) {
  const Art = ART[id];
  return (
    <div className={`scenery scenery-${id}`} aria-hidden="true">
      <svg className="scenery-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
        <Art />
      </svg>
      <div className="rain" />
      <div className="rain rain-far" />
      <div className="vignette" />
    </div>
  );
}
