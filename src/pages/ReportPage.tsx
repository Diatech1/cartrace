import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { mapVpicResult, reportTitle, type VehicleReport } from '../lib/decode';
import { DEMO_VPIC_RESULTS, hasDemoReport } from '../lib/demoReports';
import { validateVin } from '../lib/vin';
import { decodeVin, VinApiError } from '../services/vinApi';
import { ReportView } from '../components/report/ReportView';
import {
  BackHomeLink,
  InvalidVinState,
  ReportErrorState,
  ReportLoading,
} from '../components/report/ReportStates';

type ReportState =
  | { status: 'loading' }
  | { status: 'invalid'; message: string }
  | { status: 'error'; message: string }
  | { status: 'success'; report: VehicleReport; source: 'live' | 'demo' };

const NETWORK_MESSAGE = 'Impossible de joindre le service de décodage. Vérifiez votre connexion.';

export function ReportPage() {
  const { vin: vinParam } = useParams();
  const [searchParams] = useSearchParams();
  const demoMode = searchParams.get('demo') === '1';
  const [retryKey, setRetryKey] = useState(0);

  const validation = validateVin(vinParam ?? '');
  const valid = validation.valid;
  const errorMessage = validation.error;
  const normalized = valid ? validation.normalized : '';

  const [state, setState] = useState<ReportState>({ status: 'loading' });

  useEffect(() => {
    if (!valid) {
      setState({ status: 'invalid', message: errorMessage ?? 'VIN invalide.' });
      return;
    }

    if (demoMode && hasDemoReport(normalized)) {
      setState({
        status: 'success',
        report: mapVpicResult(normalized, DEMO_VPIC_RESULTS[normalized]),
        source: 'demo',
      });
      return;
    }

    const controller = new AbortController();
    setState({ status: 'loading' });

    decodeVin(normalized, { signal: controller.signal })
      .then((report) => {
        if (!controller.signal.aborted) {
          setState({ status: 'success', report, source: 'live' });
        }
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        if (error instanceof VinApiError) {
          setState({ status: 'error', message: error.message });
        } else {
          setState({ status: 'error', message: NETWORK_MESSAGE });
        }
      });

    return () => controller.abort();
  }, [valid, errorMessage, normalized, demoMode, retryKey]);

  useEffect(() => {
    const previous = document.title;
    if (state.status === 'success') {
      document.title = `${reportTitle(state.report)} — Rapport VIN | CarTrace`;
    } else if (state.status === 'loading') {
      document.title = 'Décodage du VIN… | CarTrace';
    } else {
      document.title = 'Rapport VIN | CarTrace';
    }
    return () => {
      document.title = previous;
    };
  }, [state]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:py-12">
      <nav aria-label="Fil d'Ariane" className="no-print text-sm text-muted">
        <Link to="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
          Accueil
        </Link>
        <span className="mx-2 text-line-strong" aria-hidden="true">
          /
        </span>
        <span className="text-ink" aria-current="page">
          Rapport VIN
        </span>
      </nav>

      <div className="mt-8">
        {state.status === 'invalid' && <InvalidVinState message={state.message} />}
        {state.status === 'loading' && <ReportLoading vin={normalized} />}
        {state.status === 'error' && (
          <ReportErrorState message={state.message} onRetry={() => setRetryKey((key) => key + 1)} />
        )}
        {state.status === 'success' && <ReportView report={state.report} source={state.source} />}
      </div>

      {state.status !== 'invalid' && (
        <div className="mt-10">
          <BackHomeLink />
        </div>
      )}
    </div>
  );
}
