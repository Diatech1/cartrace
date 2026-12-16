import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { mapVpicResult, reportTitle } from '../../lib/decode';
import { DEMO_VINS, DEMO_VPIC_RESULTS } from '../../lib/demoReports';
import { AlertCircle, AlertTriangle, ArrowLeft, RotateCcw } from '../Icons';

export function ReportLoading({ vin }: { vin: string }) {
  return (
    <div role="status" aria-live="polite">
      <p className="flex items-center gap-2.5 text-sm font-medium text-muted">
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-primary" aria-hidden="true" />
        Décodage du VIN <span className="font-mono text-ink">{vin}</span> auprès du constructeur…
      </p>

      <div className="mt-8 space-y-6" aria-hidden="true">
        <div className="skeleton h-12 w-2/3 rounded-2xl" />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <div className="skeleton h-56 rounded-3xl" />
            <div className="skeleton h-44 rounded-3xl" />
          </div>
          <div className="skeleton h-96 rounded-3xl" />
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
    <div className="mx-auto max-w-xl rounded-3xl border border-line bg-surface p-8 text-center shadow-card">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-paper text-primary">{icon}</div>
      <h1 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink">{title}</h1>
      <div className="mt-3 text-[15px] leading-relaxed text-muted">{children}</div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">{actions}</div>
    </div>
  );
}

const PRIMARY_LINK =
  'inline-flex items-center justify-center rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-primary';
const SECONDARY_LINK =
  'inline-flex items-center justify-center rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink';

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
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">
        Ou consultez un rapport de démonstration hors ligne
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {DEMO_VINS.map((vin) => {
          const title = reportTitle(mapVpicResult(vin, DEMO_VPIC_RESULTS[vin]));
          return (
            <Link
              key={vin}
              to={`/rapport/${vin}?demo=1`}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              {title}
              <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-semibold text-amber">Démo</span>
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
    <Link to="/" className="no-print inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
      <ArrowLeft className="h-4 w-4" />
      Accueil
    </Link>
  );
}
