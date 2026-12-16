import {
  isUsableReport,
  mapVpicResult,
  type VehicleReport,
  type VpicResult,
} from '../lib/decode';
import { normalizeVin } from '../lib/vin';

export const VPIC_BASE_URL = 'https://vpic.nhtsa.dot.gov/api/vehicles/DecodeVinValues';
export const DEFAULT_TIMEOUT_MS = 12000;

export type VinApiErrorCode = 'timeout' | 'network' | 'http' | 'invalid_response' | 'not_found';

export class VinApiError extends Error {
  code: VinApiErrorCode;

  constructor(code: VinApiErrorCode, message: string) {
    super(message);
    this.name = 'VinApiError';
    this.code = code;
  }
}

export function buildVpicUrl(vin: string): string {
  return `${VPIC_BASE_URL}/${encodeURIComponent(normalizeVin(vin))}?format=json`;
}

export interface DecodeVinOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

export async function decodeVin(vin: string, options: DecodeVinOptions = {}): Promise<VehicleReport> {
  const { signal, timeoutMs = DEFAULT_TIMEOUT_MS, fetchImpl = fetch } = options;
  const normalized = normalizeVin(vin);
  const controller = new AbortController();
  let timedOut = false;

  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener('abort', onAbort, { once: true });
  }

  try {
    let response: Response;
    try {
      response = await fetchImpl(buildVpicUrl(normalized), {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      });
    } catch (error) {
      if (timedOut) {
        throw new VinApiError('timeout', 'Le service de décodage met trop de temps à répondre.');
      }
      if (signal?.aborted) throw error;
      throw new VinApiError('network', 'Impossible de joindre le service de décodage. Vérifiez votre connexion.');
    }

    if (!response.ok) {
      throw new VinApiError('http', `Le service de décodage a répondu avec le statut ${response.status}.`);
    }

    let payload: { Results?: VpicResult[] };
    try {
      payload = (await response.json()) as { Results?: VpicResult[] };
    } catch {
      throw new VinApiError('invalid_response', 'Réponse illisible du service de décodage.');
    }

    const first = payload?.Results?.[0];
    if (!first) {
      throw new VinApiError('invalid_response', 'Réponse vide du service de décodage.');
    }

    const report = mapVpicResult(normalized, first);
    if (!isUsableReport(report)) {
      throw new VinApiError(
        'not_found',
        "Ce VIN n'a pas pu être décodé. Vérifiez les 17 caractères ou contactez-nous.",
      );
    }
    return report;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }
}
