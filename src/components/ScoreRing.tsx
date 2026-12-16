export type ScoreTone = 'ok' | 'warn' | 'danger';

interface ScoreRingProps {
  score: number;
  size?: number;
  stroke?: number;
  variant?: 'light' | 'dark';
  tone?: ScoreTone;
}

const LIGHT_TONE: Record<ScoreTone, string> = { ok: '#0B6B4F', warn: '#B45309', danger: '#B91C1C' };
const DARK_TONE: Record<ScoreTone, string> = { ok: '#C8F169', warn: '#FCD34D', danger: '#FCA5A5' };

export function ScoreRing({ score, size = 92, stroke = 8, variant = 'light', tone }: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = (size - stroke) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);
  const resolvedTone: ScoreTone = tone ?? (clamped >= 80 ? 'ok' : clamped >= 65 ? 'warn' : 'danger');
  const color = variant === 'dark' ? DARK_TONE[resolvedTone] : LIGHT_TONE[resolvedTone];
  const track = variant === 'dark' ? 'rgba(247,244,236,0.16)' : '#E3DDCF';
  const textFill = variant === 'dark' ? '#F7F4EC' : '#0A0F1C';

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={`Score de confiance : ${clamped} sur 100`}
      className="shrink-0"
    >
      <circle cx={center} cy={center} r={radius} fill="none" stroke={track} strokeWidth={stroke} />
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform={`rotate(-90 ${center} ${center})`}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="central"
        fill={textFill}
        style={{ fontFamily: 'Sora Variable, Sora, sans-serif', fontWeight: 600, fontSize: size * 0.28 }}
      >
        {clamped}
      </text>
    </svg>
  );
}
