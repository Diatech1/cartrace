import { useId, useState, type FormEvent } from 'react';
import { normalizeVin, validateVin } from '../lib/vin';
import { AlertCircle, ArrowRight, ScanLine } from './Icons';

interface VinFormProps {
  onValid: (vin: string) => void;
  initialValue?: string;
}

export function VinForm({ onValid, initialValue = '' }: VinFormProps) {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);
  const id = useId();
  const inputId = `${id}-vin`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;

  const charCount = normalizeVin(value).length;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateVin(value);
    if (!result.valid) {
      setError(result.error);
      return;
    }
    setError(null);
    onValid(result.normalized);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={inputId} className="block text-sm font-semibold text-ink">
        Numéro de châssis (VIN)
      </label>

      <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            <ScanLine className="h-5 w-5" />
          </span>
          <input
            id={inputId}
            name="vin"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              if (error) setError(null);
            }}
            placeholder="1HGCM82633A004352"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={40}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${hintId} ${errorId}`}
            className={`w-full rounded-[4px] border bg-surface py-4 pl-12 pr-16 font-mono text-base uppercase tracking-[0.08em] text-ink transition-colors placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-muted ${
              error ? 'border-danger' : 'border-line-strong focus:border-primary'
            }`}
          />
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-muted" aria-hidden="true">
            {Math.min(charCount, 17)}/17
          </span>
        </div>

        <button
          type="submit"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[4px] bg-ink px-6 py-4 text-sm font-semibold text-paper transition-colors hover:bg-primary"
        >
          Vérifier le VIN
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <p id={errorId} role="alert" className={`mt-2.5 flex items-center gap-1.5 text-sm font-medium text-danger ${error ? '' : 'sr-only'}`}>
        {error && (
          <>
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </>
        )}
      </p>

      <p id={hintId} className="mt-1.5 text-[13px] leading-relaxed text-muted">
        17 caractères, sans les lettres I, O ni Q. Vous le trouverez sur la carte grise ou au bas du pare-brise.
      </p>
    </form>
  );
}