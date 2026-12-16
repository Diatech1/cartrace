import { Reveal } from './Reveal';
import { Stamp } from './Stamp';
import {
  AlertTriangle,
  Gauge,
  Globe,
  Landmark,
  RotateCcw,
  ScanLine,
  Search,
  ShieldCheck,
} from './Icons';

const CHECKS = [
  {
    icon: ScanLine,
    title: 'Identité constructeur',
    text: 'Marque, modèle, année, motorisation et pays d’assemblage décodés depuis le VIN.',
    tier: 'Gratuit',
  },
  {
    icon: AlertTriangle,
    title: 'Historique sinistres',
    text: 'Accidents déclarés, dommages majeurs et réparations signalées.',
    tier: 'Complet',
  },
  {
    icon: Gauge,
    title: 'Kilométrage',
    text: 'Cohérence du compteur et relevés aux passages techniques.',
    tier: 'Complet',
  },
  {
    icon: Search,
    title: 'Vol & recherche',
    text: 'Déclarations de vol et saisies en cours.',
    tier: 'Complet',
  },
  {
    icon: Landmark,
    title: 'Gage & crédit',
    text: 'Hypothèques, gages et oppositions enregistrés sur le véhicule.',
    tier: 'Complet',
  },
  {
    icon: Globe,
    title: 'Import & douane',
    text: 'Entrée sur le territoire, déclaration en douane et mise en circulation.',
    tier: 'Complet',
  },
  {
    icon: RotateCcw,
    title: 'Rappels constructeur',
    text: 'Campagnes de rappel en cours pour ce modèle précis.',
    tier: 'Complet',
  },
  {
    icon: ShieldCheck,
    title: 'Équipements & sécurité',
    text: 'ABS, ESC, airbags, ceintures et classe du véhicule.',
    tier: 'Gratuit',
  },
];

export function ChecksGrid() {
  return (
    <section id="verifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Vérifications</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Ce que le rapport révèle.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Huit points de contrôle pensés pour un achat d’occasion au Sénégal. Le décodage constructeur
              est inclus gratuitement ; les contrôles approfondis arrivent avec le rapport complet.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-[1px] bg-primary" aria-hidden="true" />
              02 inclus gratuitement
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-[1px] bg-ink" aria-hidden="true" />
              06 dans le rapport complet
            </span>
          </div>
        </Reveal>

        <Reveal delay={80} className="mt-10">
          <div className="overflow-hidden rounded-[6px] border border-line-strong bg-line">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-strong bg-surface px-5 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:px-6">
              <span>Registre des contrôles</span>
              <span className="text-primary">08 points · 02 gratuits / 06 complets</span>
            </div>
            <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
              {CHECKS.map((check, index) => (
                <li key={check.title} className="h-full bg-surface">
                  <article className="group relative flex h-full flex-col p-5 transition-colors duration-200 hover:bg-paper sm:p-6">
                    <span
                      className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-primary transition-transform duration-300 group-hover:scale-y-100"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px]">
                        <span className="font-semibold text-primary">{String(index + 1).padStart(2, '0')}</span>
                        <span className="text-muted"> / 08</span>
                      </span>
                      <Stamp tone={check.tier === 'Gratuit' ? 'primary' : 'ink'}>{check.tier}</Stamp>
                    </div>
                    <check.icon className="mt-7 h-5 w-5 text-primary" strokeWidth={1.6} />
                    <h3 className="mt-3 font-display text-base font-semibold tracking-tight text-ink">{check.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{check.text}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}