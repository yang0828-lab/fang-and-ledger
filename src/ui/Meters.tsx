const POSITIVE_CAP = 12;
const NEGATIVE_CAP = 6;

interface MeterProps {
  id: string;
  label: string;
  score: number;
  accent: string;
  delta: number;
  deltaKey: number;
}

export function Meter({ id, label, score, accent, delta, deltaKey }: MeterProps) {
  const positive = score > 0;
  const cap = positive || score === 0 ? POSITIVE_CAP : NEGATIVE_CAP;
  const magnitude = (Math.min(Math.abs(score), cap) / cap) * 50;
  const announcement =
    delta !== 0
      ? `${label}, ${delta > 0 ? "closer" : "farther"} by ${Math.abs(delta)}. Now ${score}.`
      : `${label}, relationship ${score}.`;

  return (
    <div className="meter" data-testid={id}>
      <span className="meter-name">{label}</span>
      <span className="meter-track" aria-hidden="true">
        <span className="meter-zero" />
        <span
          className="meter-fill"
          style={{
            width: `${magnitude}%`,
            background: accent,
            ...(positive ? { left: "50%" } : { right: "50%" }),
          }}
        />
      </span>
      <span className="delta-slot" aria-hidden="true">
        {delta !== 0 ? (
          <span key={deltaKey} className={delta > 0 ? "delta up" : "delta down"} style={{ color: accent }}>
            {delta > 0 ? `+${delta}` : delta}
          </span>
        ) : null}
      </span>
      <span className="sr-only">{announcement}</span>
    </div>
  );
}

export function MeterPair({
  damian,
  rafe,
  damianDelta = 0,
  rafeDelta = 0,
  deltaKey = 0,
}: {
  damian: number;
  rafe: number;
  damianDelta?: number;
  rafeDelta?: number;
  deltaKey?: number;
}) {
  return (
    <div className="meters">
      <Meter
        id="meter-damian"
        label="Damian"
        score={damian}
        accent="#e4c48a"
        delta={damianDelta}
        deltaKey={deltaKey}
      />
      <Meter
        id="meter-rafe"
        label="Rafe"
        score={rafe}
        accent="#e39255"
        delta={rafeDelta}
        deltaKey={deltaKey}
      />
    </div>
  );
}
