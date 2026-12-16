import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { AlertTriangle, ArrowRight, Check } from './Icons';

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
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                  <Check className="h-3 w-3" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          <Link
            to="/#verifier"
            className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-all hover:gap-3"
          >
            Vérifier un VIN gratuitement
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={120}>
          <article className="rounded-3xl border border-white/10 bg-ink-soft p-6 shadow-2xl sm:p-7" aria-label="Aperçu du rapport véhicule">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-muted">Rapport véhicule</p>
                <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight">Toyota Corolla 2018</h3>
                <p className="mt-1 text-sm text-ink-muted">ZRE172L · Berline · 4 cyl. 1,8 L</p>
              </div>
              <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-accent">Démo</span>
            </div>

            <div className="mt-5 rounded-xl bg-white/5 px-4 py-3 font-mono text-sm tracking-[0.08em] text-paper/90">
              2T1BURHE0JC123456
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SPEC_TILES.map((tile) => (
                <div key={tile.label} className="rounded-xl bg-white/5 p-3.5">
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">{tile.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-paper">{tile.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-paper">Score de confiance</p>
                <p className="text-[11px] text-ink-muted">Profil de démonstration</p>
              </div>
              <p className="font-display text-2xl font-semibold text-amber-300">73<span className="text-sm font-medium text-amber-300/70">/100</span></p>
            </div>

            <ul className="mt-4 space-y-2.5">
              {PREVIEW_ROWS.map((row) => (
                <li key={row.label} className="flex items-center justify-between gap-3 rounded-lg border border-white/5 px-3.5 py-2.5 text-sm">
                  <span className="text-paper/90">{row.label}</span>
                  <span
                    className={`flex items-center gap-1.5 text-xs font-medium ${
                      row.status === 'ok' ? 'text-accent' : 'text-amber-300'
                    }`}
                  >
                    {row.status === 'ok' ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5" />
                    )}
                    {row.detail}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[11px] leading-relaxed text-ink-muted">
              Données constructeur : NHTSA vPIC. Contrôles et score simulés — marqués « Démo ».
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
