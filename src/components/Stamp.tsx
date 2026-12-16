import type { ReactNode } from 'react';

type StampTone = 'accent' | 'amber' | 'primary' | 'ink';

const TONES: Record<StampTone, string> = {
  accent: 'border-accent/50 bg-accent/10 text-accent',
  amber: 'border-amber/25 bg-amber-soft text-amber',
  primary: 'border-primary/30 bg-ok-soft text-primary',
  ink: 'border-ink bg-ink text-paper',
};

export function Stamp({
  tone = 'primary',
  children,
  className = '',
}: {
  tone?: StampTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}