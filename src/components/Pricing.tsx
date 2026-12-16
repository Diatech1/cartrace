import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { Check } from './Icons';
import { formatFCFA } from '../lib/format';

const PLANS = [
  {
    name: 'Décodage',
    price: 'Gratuit',
    period: '',
    description: "Pour vérifier l'identité du véhicule avant de discuter.",
    features: [
      'Identité constructeur complète',
      'Motorisation et énergie',
      'Équipements de sécurité',
      'Rapport partageable par lien',
    ],
    cta: 'Vérifier un VIN',
    featured: false,
  },
  {
    name: 'Rapport complet',
    price: formatFCFA(5000),
    period: '',
    description: 'Le rapport essentiel avant tout achat.',
    features: [
      'Tout le décodage gratuit',
      'Historique sinistres & kilométrage',
      'Vol, gage & crédit',
      'Import & douane',
      'Rappels constructeur',
      'PDF et partage WhatsApp',
    ],
    cta: 'Commander le rapport',
    featured: true,
  },
  {
    name: 'Concessionnaire',
    price: formatFCFA(25000),
    period: '/ mois',
    description: 'Pour les vendeurs et courtiers qui vérifient souvent.',
    features: [
      '10 rapports par mois',
      'Historique des VIN vérifiés',
      'Support prioritaire WhatsApp',
      'Facturation mensuelle',
    ],
    cta: "Parler à l'équipe",
    featured: false,
  },
];

const DEMO_NOTE =
  "Démo : le paiement en ligne et les abonnements ne sont pas encore activés. Écrivez-nous à contact@cartrace.sn.";

export function Pricing() {
  const [note, setNote] = useState<string | null>(null);

  return (
    <section id="tarifs" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Tarifs</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Des prix clairs, en FCFA.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Le décodage constructeur reste gratuit. Vous ne payez que pour les contrôles approfondis.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            Tarifs de lancement
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 90} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-3xl border p-7 ${
                  plan.featured
                    ? 'border-ink bg-ink text-paper shadow-lift lg:-translate-y-2'
                    : 'border-line bg-surface text-ink shadow-card'
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-ink">
                    Le plus choisi
                  </span>
                )}

                <h3 className={`font-display text-base font-semibold ${plan.featured ? 'text-accent' : 'text-primary'}`}>
                  {plan.name}
                </h3>

                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-semibold tracking-tight">{plan.price}</span>
                  {plan.period && (
                    <span className={`text-sm ${plan.featured ? 'text-ink-muted' : 'text-muted'}`}>{plan.period}</span>
                  )}
                </p>

                <p className={`mt-3 text-sm leading-relaxed ${plan.featured ? 'text-ink-muted' : 'text-muted'}`}>
                  {plan.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full ${
                          plan.featured ? 'bg-accent/15 text-accent' : 'bg-ok-soft text-primary'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span className={plan.featured ? 'text-paper/90' : 'text-ink'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.featured ? (
                  <button
                    type="button"
                    onClick={() => setNote(DEMO_NOTE)}
                    className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-accent px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-white"
                  >
                    {plan.cta}
                  </button>
                ) : plan.name === 'Décodage' ? (
                  <Link
                    to="/#verifier"
                    className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-line-strong bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {plan.cta}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setNote(DEMO_NOTE)}
                    className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-line-strong bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {plan.cta}
                  </button>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <p role="status" aria-live="polite" className={`mx-auto mt-6 max-w-xl text-center text-sm text-muted ${note ? '' : 'sr-only'}`}>
          {note}
        </p>
      </div>
    </section>
  );
}
