import { Car, Check, Copy } from './Icons';
import { ScoreRing } from './ScoreRing';

const PREVIEW_CHECKS = [
  { label: 'Historique sinistres', detail: 'Aucun signalement' },
  { label: 'Kilométrage', detail: '84 200 km' },
  { label: 'Vol & recherche', detail: 'Aucune déclaration' },
  { label: 'Import & douane', detail: 'Déclaré · Dakar' },
];

export function SampleReportCard() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute inset-x-6 -bottom-4 top-8 -z-10 rotate-2 rounded-[2rem] border border-line bg-accent/70" aria-hidden="true" />
      <div className="absolute inset-x-8 -bottom-7 top-14 -z-20 -rotate-1 rounded-[2rem] border border-line bg-paper-deep" aria-hidden="true" />

      <article className="relative rounded-[1.75rem] border border-line bg-surface p-6 shadow-lift sm:p-7" aria-label="Aperçu d'un rapport d'exemple">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Rapport d'exemple</p>
          <span className="rounded-full border border-amber/25 bg-amber-soft px-2.5 py-1 text-[11px] font-semibold text-amber">Démo</span>
        </div>

        <div className="mt-5 flex items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink text-accent">
            <Car className="h-6 w-6" />
          </span>
          <div>
            <p className="font-display text-xl font-semibold tracking-tight text-ink">Toyota Land Cruiser</p>
            <p className="mt-0.5 text-sm text-muted">2019 · V6 3,5 L · 4x4</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl bg-paper px-3.5 py-2.5">
          <span className="truncate font-mono text-xs tracking-[0.08em] text-ink sm:text-sm">JTM00DEM012345678</span>
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-muted">
            <Copy className="h-3.5 w-3.5" />
            VIN
          </span>
        </div>

        <div className="mt-5 flex items-center gap-4 rounded-2xl border border-line bg-paper/60 p-4">
          <ScoreRing score={86} size={84} />
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              Score de confiance
              <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10px] font-semibold text-amber">Démo</span>
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">Cohérence globale du dossier — donnée simulée.</p>
          </div>
        </div>

        <ul className="mt-5 space-y-2.5">
          {PREVIEW_CHECKS.map((item) => (
            <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-ink">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-ok-soft text-primary">
                  <Check className="h-2.5 w-2.5" />
                </span>
                {item.label}
              </span>
              <span className="text-right text-xs font-medium text-muted">{item.detail}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-[11px] text-muted">
          <span>Source : NHTSA vPIC</span>
          <span>Aperçu — contrôles simulés</span>
        </div>
      </article>

      <div className="absolute -bottom-12 left-1/2 hidden -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-2xl bg-ink px-4 py-3 text-paper shadow-lift sm:flex">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-accent" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        <span>
          <span className="block text-xs font-semibold">VIN vérifié</span>
          <span className="block text-[11px] text-ink-muted">Décodage constructeur</span>
        </span>
      </div>
    </div>
  );
}
