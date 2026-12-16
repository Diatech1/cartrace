import type { CheckStatus } from '../lib/checks';
import { AlertCircle, AlertTriangle, Check, Minus } from './Icons';

const META: Record<
  CheckStatus,
  { label: string; icon: typeof Check; light: string; dark: string }
> = {
  ok: { label: 'OK', icon: Check, light: 'bg-ok-soft text-primary', dark: 'bg-accent/15 text-accent' },
  warn: { label: 'À vérifier', icon: AlertTriangle, light: 'bg-amber-soft text-amber', dark: 'bg-amber-400/15 text-amber-300' },
  danger: { label: 'Alerte', icon: AlertCircle, light: 'bg-danger-soft text-danger', dark: 'bg-red-500/15 text-red-300' },
  neutral: { label: 'Non vérifié', icon: Minus, light: 'bg-paper-deep text-muted', dark: 'bg-white/10 text-ink-muted' },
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
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        variant === 'dark' ? meta.dark : meta.light
      }`}
    >
      <Icon className="h-3.5 w-3.5" />
      {label ?? meta.label}
    </span>
  );
}
