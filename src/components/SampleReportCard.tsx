import { Car, Check, ShieldCheck } from './Icons';
import { ScoreRing } from './ScoreRing';
import { Stamp } from './Stamp';

const PREVIEW_CHECKS = [
  { label: 'Historique sinistres', detail: 'Aucun signalement' },
  { label: 'Kilométrage', detail: '84 200 km' },
  { label: 'Vol & recherche', detail: 'Aucune déclaration' },
  { label: 'Import & douane', detail: 'Déclaré · Dakar' },
];

export function SampleReportCard() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute inset-0 translate-x-3.5 translate-y-3.5 rotate-[1.6deg] rounded-[6px] bg-accent" aria-hidden="true" />
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rotate-[0.6deg] rounded-[6px] border border-ink/10 bg-paper-deep" aria-hidden="true" />

      <article
        className="relative overflow-hidden rounded-[6px] border border-ink/15 bg-surface shadow-[0_1px_0_rgba(10,26,47,0.04),0_28px_56px_-34px_rgba(10,26,47,0.45)]"
        aria-label="Aperçu d'un rapport d'exemple"
      >
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 bg-ink px-5 py-3 text-paper sm:px-6">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/85">
            CarTrace · Fiche d'essai
          </span>
          <Stamp tone="accent">Démo</Stamp>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Véhicule contrôlé</p>
              <p className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">Toyota Land Cruiser</p>
              <p className="mt-1 font-mono text-[11px] text-muted">2019 · V6 3,5 L · 4x4</p>
            </div>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[4px] border border-line-strong bg-paper text-ink">
              <Car className="h-5 w-5" />
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 rounded-[4px] border border-line-strong bg-paper px-3.5 py-2.5">
            <span className="truncate font-mono text-xs tracking-[0.14em] text-ink sm:text-[13px]">JTM00DEM012345678</span>
            <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">VIN</span>
          </div>

          <div className="mt-4 flex items-center gap-4 rounded-[4px] border border-line bg-surface p-4">
            <ScoreRing score={86} size={78} />
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 font-display text-sm font-semibold text-ink">
                Score de confiance
                <Stamp tone="amber">Démo</Stamp>
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">Cohérence globale du dossier — donnée simulée.</p>
            </div>
          </div>

          <ul className="mt-4">
            {PREVIEW_CHECKS.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-3 border-t border-line py-2.5 text-sm first:border-t-0 first:pt-1"
              >
                <span className="flex items-center gap-2.5 text-ink">
                  <span className="grid h-4 w-4 shrink-0 place-items-center rounded-[2px] bg-ok-soft text-primary">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {item.label}
                </span>
                <span className="text-right font-mono text-[11px] text-muted">{item.detail}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-line-strong pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            <span>Source : NHTSA vPIC</span>
            <span>Aperçu — contrôles simulés</span>
          </div>
        </div>
      </article>

      <div className="absolute -bottom-5 right-4 hidden rotate-[-3deg] items-center gap-2 rounded-[3px] border-2 border-primary bg-surface px-3 py-1.5 text-primary shadow-[3px_3px_0_rgba(0,90,156,0.14)] sm:flex">
        <ShieldCheck className="h-4 w-4" />
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]">VIN vérifié</span>
      </div>
    </div>
  );
}