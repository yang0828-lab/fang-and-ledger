import type { PortraitId } from "../story/types";

interface BustProps {
  uid: string;
  glow: string;
  bgTop: string;
  bgBottom: string;
  skin: string;
  shade: string;
  hair: string;
  hairPath: string;
  strand?: string;
  iris: string;
  lip: string;
  cloth: string;
  clothPath: string;
  neckline: string;
  pin?: string;
  scar?: boolean;
  grin?: boolean;
  hoop?: boolean;
  stubble?: boolean;
  bun?: boolean;
}

function Bust({
  uid,
  glow,
  bgTop,
  bgBottom,
  skin,
  shade,
  hair,
  hairPath,
  strand,
  iris,
  lip,
  cloth,
  clothPath,
  neckline,
  pin,
  scar,
  grin,
  hoop,
  stubble,
  bun,
}: BustProps) {
  const eyeY = grin ? 176 : 172;
  return (
    <svg className="portrait-svg" viewBox="0 0 300 460" role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={bgTop} />
          <stop offset="100%" stopColor={bgBottom} />
        </linearGradient>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={skin} />
          <stop offset="100%" stopColor={shade} />
        </linearGradient>
        <clipPath id={`${uid}-arch`}>
          <path d="M24 460 V168 Q24 18 150 14 Q276 18 276 168 V460 Z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-arch)`}>
        <rect width="300" height="460" fill={`url(#${uid}-bg)`} />
        <ellipse cx="150" cy="150" rx="90" ry="70" fill={glow} opacity="0.18" />
        <path d={clothPath} fill={cloth} />
        <path d={neckline} fill={skin} opacity="0.95" />
        {pin ? <circle cx="150" cy="292" r="4.5" fill={pin} /> : null}
        <path d="M118 228 C128 268 172 268 182 228 L170 246 L130 246 Z" fill={`url(#${uid}-skin)`} />
        <path
          d="M150 118 C184 122 200 152 196 188 C192 228 176 250 150 254 C124 250 108 228 104 188 C100 152 116 122 150 118 Z"
          fill={`url(#${uid}-skin)`}
        />
        <path d="M166 132 C196 158 194 214 174 244 C168 198 170 158 162 136 Z" fill={shade} opacity="0.42" />
        <ellipse cx="112" cy="190" rx="6" ry="10" fill={shade} />
        <ellipse cx="190" cy="190" rx="6" ry="10" fill={shade} />
        {bun ? <ellipse cx="186" cy="112" rx="22" ry="16" fill={hair} /> : null}
        <path d={hairPath} fill={hair} />
        {strand ? (
          <path d={strand} fill="none" stroke={hair} strokeWidth="2.4" strokeLinecap="round" />
        ) : null}
        <path
          d="M116 158 Q130 150 144 158"
          fill="none"
          stroke={hair}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M156 157 Q172 148 188 158"
          fill="none"
          stroke={hair}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {[128, 170].map((cx) => (
          <g key={cx}>
            <path
              d={`M${cx - 12} ${eyeY} Q${cx} ${eyeY - 5} ${cx + 12} ${eyeY} Q${cx} ${eyeY + 3.6} ${cx - 12} ${eyeY}`}
              fill="#f3ece4"
            />
            <path
              d={`M${cx - 13} ${eyeY + 0.4} Q${cx} ${eyeY - 7} ${cx + 13} ${eyeY + 0.4}`}
              fill="none"
              stroke={hair}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx={cx + 0.6} cy={eyeY + 0.2} r="3.1" fill={iris} />
            <circle cx={cx + 0.6} cy={eyeY + 0.2} r="1.55" fill="#140e12" />
            <circle cx={cx - 0.6} cy={eyeY - 0.9} r="0.7" fill="#fff" />
          </g>
        ))}
        <path d="M149 182 Q152 192 148 198" fill="none" stroke={shade} strokeWidth="1" strokeLinecap="round" opacity="0.7" />
        {grin ? (
          <path d="M136 214 Q150 224 166 212" fill="none" stroke={lip} strokeWidth="1.6" strokeLinecap="round" />
        ) : (
          <path d="M140 213 L162 212" fill="none" stroke={lip} strokeWidth="1.5" strokeLinecap="round" />
        )}
        {stubble ? <ellipse cx="150" cy="222" rx="24" ry="10" fill="#6a4030" opacity="0.18" /> : null}
        {scar ? <path d="M118 154 L127 164" stroke="#f0d2c6" strokeWidth="1.3" strokeLinecap="round" /> : null}
        {hoop ? <circle cx="198" cy="198" r="5.5" fill="none" stroke="#e4c48a" strokeWidth="1.5" /> : null}
      </g>
      <path
        d="M24 460 V168 Q24 18 150 14 Q276 18 276 168 V460"
        fill="none"
        stroke={glow}
        strokeOpacity="0.75"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Damian() {
  return (
    <Bust
      uid="damian"
      glow="#e4c48a"
      bgTop="#4a2030"
      bgBottom="#12080e"
      skin="#f3d9cc"
      shade="#d7b09f"
      hair="#140e16"
      hairPath="M108 198 C100 132 122 86 150 98 C180 84 208 132 196 200 C186 164 174 150 150 156 C126 150 116 166 108 198 Z"
      iris="#7d919a"
      lip="#a86d70"
      cloth="#120e14"
      clothPath="M18 470 L72 292 Q112 236 150 230 Q196 236 236 296 L292 470 Z"
      neckline="M124 248 L150 328 L176 248 Q164 236 150 234 Q136 236 124 248 Z"
      pin="#8e2f45"
    />
  );
}

function Rafe() {
  return (
    <Bust
      uid="rafe"
      glow="#e39255"
      bgTop="#4a2c18"
      bgBottom="#140e0c"
      skin="#e7b08a"
      shade="#c48460"
      hair="#2a1812"
      hairPath="M98 206 C90 124 124 72 156 94 C198 66 226 124 212 208 C198 168 182 152 156 160 C128 150 112 168 98 206 Z"
      strand="M112 172 C102 214 108 258 100 300"
      iris="#c47a2c"
      lip="#a85a48"
      cloth="#1a1412"
      clothPath="M8 470 L64 300 Q108 246 150 240 Q206 248 246 308 L300 470 Z"
      neckline="M132 250 L150 310 L176 246 L150 236 Z"
      grin
      scar
      stubble
    />
  );
}

function Nora() {
  return (
    <Bust
      uid="nora"
      glow="#e7b7c4"
      bgTop="#4a3a44"
      bgBottom="#221820"
      skin="#f6d4c6"
      shade="#e2b3a2"
      hair="#2a1618"
      hairPath="M110 200 C102 128 130 88 160 104 C196 82 214 130 204 190 C194 156 178 146 156 154 C134 144 120 162 110 200 Z"
      strand="M108 176 C98 220 106 264 98 304"
      iris="#3a2a24"
      lip="#8e3a4e"
      cloth="#3c4652"
      clothPath="M22 470 L78 286 Q116 240 150 234 Q190 240 230 290 L286 470 Z"
      neckline="M128 246 L150 300 L174 246 Q162 236 150 234 Q138 236 128 246 Z"
      hoop
      bun
    />
  );
}

export function Portrait({ id }: { id: PortraitId }) {
  if (id === "none") return null;
  return (
    <div className="portrait-wrap" data-who={id}>
      <div className="arch" key={id}>
        {id === "damian" ? <Damian /> : null}
        {id === "rafe" ? <Rafe /> : null}
        {id === "nora" ? <Nora /> : null}
      </div>
    </div>
  );
}
