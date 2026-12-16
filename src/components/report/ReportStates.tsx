import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { mapVpicResult, reportTitle } from '../../lib/decode';
import { DEMO_VINS, DEMO_VPIC_RESULTS } from '../../lib/demoReports';
import { AlertCircle, AlertTriangle, ArrowLeft, RotateCcw } from '../Icons';
import { Stamp } from '../Stamp';

export function ReportLoading({ vin }: { vin: string }) {
  return (
    <div role="status" aria-live="polite">
      <p className="flex items-center gap-2.5 font-mono text-xs text-muted">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-primary" aria-hidden="true" />
        Décodage du VIN <span className="text-ink">{vin}</span> auprès du constructeur…
      </p>

      <div className="mt-8 space-y-6" aria-hidden="true">
        <div className="skeleton h-12 w-2/3 rounded-[6px]" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div className="skeleton h-56 rounded-[6px]" />
            <div className="skeleton h-44 rounded-[6px]" />
          </div>
          <div className="skeleton h-96 rounded-[6px]" />
        </div>
      </div>
    </div>
  );
}

function MessageState({
  icon,
  title,
  children,
  actions,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  actions: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-xl overflow-hidden rounded-[6px] border border-line-strong bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-paper/70 px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
        <span>CarTrace · Rapport VIN</span>
        <span className="text-primary">Contrôle</span>
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[4px] border border-line-strong bg-paper text-primary">
            {icon}
          </span>
          <div className="min-w-0">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
            <div className="mt-2.5 text-[15px] leading-relaxed text-muted">{children}</div>
          </div>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-dashed border-line-strong pt-6">{actions}</div>
      </div>
    </div>
  );
}

const PRIMARY_LINK =
  'inline-flex items-center justify-center rounded-[4px] bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-primary';
const SECONDARY_LINK =
  'inline-flex items-center justify-center rounded-[4px] border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink';

export function InvalidVinState({ message }: { message: string }) {
  return (
    <MessageState
      icon={<AlertTriangle className="h-6 w-6" />}
      title="Ce VIN est invalide"
      actions={
        <>
          <Link to="/#verifier" className={PRIMARY_LINK}>
            Saisir un autre VIN
          </Link>
          <Link to="/" className={SECONDARY_LINK}>
            Retour à l'accueil
          </Link>
        </>
      }
    >
      <p>{message}</p>
    </MessageState>
  );
}

export function DemoFallbackLinks() {
  return (
    <div className="no-print">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
        Ou consultez un rapport de démonstration hors ligne
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {DEMO_VINS.map((vin) => {
          const title = reportTitle(mapVpicResult(vin, DEMO_VPIC_RESULTS[vin]));
          return (
            <Link
              key={vin}
              to={`/rapport/${vin}?demo=1`}
              className="inline-flex items-center gap-2 rounded-[4px] border border-line-strong bg-paper px-3 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              {title}
              <Stamp tone="amber">Démo</Stamp>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function ReportErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <MessageState
      icon={<AlertCircle className="h-6 w-6" />}
      title="Décodage impossible"
      actions={
        <>
          <button type="button" onClick={onRetry} className={PRIMARY_LINK}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Réessayer
          </button>
          <Link to="/#verifier" className={SECONDARY_LINK}>
            Saisir un autre VIN
          </Link>
        </>
      }
    >
      <p>{message}</p>
      <div className="mt-6">
        <DemoFallbackLinks />
      </div>
    </MessageState>
  );
}

export function BackHomeLink() {
  return (
    <Link to="/" className="no-print inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink">
      <ArrowLeft className="h-4 w-4" />
      Accueil
    </Link>
  );
}