import type { CheckStatus } from '../lib/checks';
import { AlertCircle, AlertTriangle, Check, Minus } from './Icons';

const META: Record<
  CheckStatus,
  { label: string; icon: typeof Check; light: string; dark: string }
> = {
  ok: {
    label: 'OK',
    icon: Check,
    light: 'border-primary/25 bg-ok-soft text-primary',
    dark: 'border-accent/40 bg-accent/15 text-accent',
  },
  warn: {
    label: 'À vérifier',
    icon: AlertTriangle,
    light: 'border-amber/25 bg-amber-soft text-amber',
    dark: 'border-amber-400/30 bg-amber-400/15 text-amber-300',
  },
  danger: {
    label: 'Alerte',
    icon: AlertCircle,
    light: 'border-danger/25 bg-danger-soft text-danger',
    dark: 'border-red-400/30 bg-red-500/15 text-red-300',
  },
  neutral: {
    label: 'Non vérifié',
    icon: Minus,
    light: 'border-line-strong bg-paper-deep text-muted',
    dark: 'border-white/15 bg-white/10 text-ink-muted',
  },
};

interface StatusChipProps {
  status: CheckStatus;
  variant?: 'light' | 'dark';
  label?: string;
}

export function StatusChip({ status, variant = 'light', label }: StatusChipProps) {
  const meta = META[status];
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] ${
        variant === 'dark' ? meta.dark : meta.light
      }`}
    >
      <Icon className="h-3 w-3" />
      {label ?? meta.label}
    </span>
  );
}