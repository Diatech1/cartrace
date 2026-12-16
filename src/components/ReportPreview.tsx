import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { AlertTriangle, ArrowRight, Check } from './Icons';
import { Stamp } from './Stamp';

const BULLETS = [
  'Identité et spécifications décodées en direct depuis le VIN',
  'Contrôles CarTrace avec un statut clair : OK, à vérifier, alerte',
  'Score de confiance synthétique (démo)',
  'Export PDF, lien partageable et envoi WhatsApp',
];

const SPEC_TILES = [
  { label: 'Énergie', value: 'Essence' },
  { label: 'Puissance', value: '132 ch' },
  { label: 'Transmission', value: '4x2' },
  { label: 'Portes', value: '4' },
  { label: 'Origine', value: 'Canada' },
  { label: 'ABS', value: 'Standard' },
];

const PREVIEW_ROWS = [
  { label: 'Historique sinistres', detail: 'Aucun signalement', status: 'ok' as const },
  { label: 'Kilométrage', detail: 'Écart relevé · 112 400 km', status: 'warn' as const },
  { label: 'Import & douane', detail: 'Import déclaré · États-Unis', status: 'ok' as const },
];

export function ReportPreview() {
  return (
    <section id="apercu" className="relative overflow-hidden bg-ink py-20 text-paper sm:py-24">
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-primary-bright/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Aperçu du rapport</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Un rapport lisible, pas un pavé.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
            Chaque section répond à une question que se pose un acheteur. Les données constructeur sont
            réelles ; les contrôles marqués « Démo » illustrent le rapport complet à venir.
          </p>

          <ul className="mt-8 space-y-4">
            {BULLETS.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3 text-[15px] leading-snug text-paper/90">
                <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-[2px] border border-accent/40 bg-accent/10 text-accent">
                  <Check className="h-2.5 w-2.5" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          <Link
            to="/#verifier"
            className="mt-9 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent transition-all hover:gap-3"
          >
            Vérifier un VIN gratuitement
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={120}>
          <article
            className="overflow-hidden rounded-[6px] border border-white/12 bg-ink-soft shadow-[0_32px_64px_-32px_rgba(0,0,0,0.7)]"
            aria-label="Aperçu du rapport véhicule"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3.5 sm:px-6">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                Rapport véhicule · ZRE172L
              </p>
              <Stamp tone="accent">Démo</Stamp>
            </div>

            <div className="blueprint-grid p-5 sm:p-6">
              <h3 className="font-display text-2xl font-semibold tracking-tight">Toyota Corolla 2018</h3>
              <p className="mt-1 font-mono text-[11px] text-ink-muted">ZRE172L · Berline · 4 cyl. 1,8 L</p>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-[4px] border border-white/12 bg-ink px-4 py-3">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">VIN</span>
                <span className="truncate font-mono text-sm tracking-[0.12em] text-paper/90">2T1BURHE0JC123456</span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[4px] border border-white/10 bg-white/10 sm:grid-cols-3">
                {SPEC_TILES.map((tile) => (
                  <div key={tile.label} className="bg-ink-soft p-3.5">
                    <dt className="font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-muted">{tile.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-paper">{tile.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-4 flex items-center justify-between rounded-[4px] border border-amber-400/25 bg-amber-400/[0.08] px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-paper">Score de confiance</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">Profil de démonstration</p>
                </div>
                <p className="font-display text-2xl font-semibold text-amber-300">
                  73<span className="text-sm font-medium text-amber-300/70">/100</span>
                </p>
              </div>

              <ul className="mt-2">
                {PREVIEW_ROWS.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-3 border-b border-white/10 py-2.5 text-sm last:border-b-0 last:pb-0"
                  >
                    <span className="text-paper/90">{row.label}</span>
                    <span
                      className={`flex items-center gap-1.5 text-right font-mono text-[11px] font-medium ${
                        row.status === 'ok' ? 'text-accent' : 'text-amber-300'
                      }`}
                    >
                      {row.status === 'ok' ? (
                        <Check className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      )}
                      {row.detail}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] leading-relaxed text-ink-muted">
                Données constructeur : NHTSA vPIC. Contrôles et score simulés — marqués « Démo ».
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}