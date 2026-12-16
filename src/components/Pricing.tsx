import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from './Reveal';
import { Check } from './Icons';
import { Stamp } from './Stamp';
import { formatFCFA } from '../lib/format';

const PLANS = [
  {
    name: 'Décodage',
    meta: 'Sans compte',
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
    meta: 'Le plus choisi',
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
    meta: 'Mensuel',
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
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-primary" aria-hidden="true" />
            Tarifs de lancement
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {PLANS.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 90} className="h-full">
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-[6px] border ${
                  plan.featured
                    ? 'border-ink bg-ink text-paper shadow-[6px_6px_0_var(--color-accent)] lg:-translate-y-2'
                    : 'border-line-strong bg-surface text-ink'
                }`}
              >
                <div
                  className={`flex items-center justify-between gap-3 border-b px-6 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    plan.featured ? 'border-white/10 text-ink-muted' : 'border-line text-muted'
                  }`}
                >
                  <span>Formule {String(index + 1).padStart(2, '0')}</span>
                  {plan.featured ? <Stamp tone="accent">{plan.meta}</Stamp> : <span>{plan.meta}</span>}
                </div>

                <div className="flex flex-1 flex-col p-6 pt-5 sm:p-7 sm:pt-6">
                  <h3 className={`font-display text-base font-semibold tracking-tight ${plan.featured ? 'text-paper' : 'text-ink'}`}>
                    {plan.name}
                  </h3>

                  <p className="mt-3 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-semibold tracking-tight">{plan.price}</span>
                    {plan.period && (
                      <span className={`font-mono text-xs ${plan.featured ? 'text-ink-muted' : 'text-muted'}`}>{plan.period}</span>
                    )}
                  </p>

                  <p className={`mt-3 text-sm leading-relaxed ${plan.featured ? 'text-ink-muted' : 'text-muted'}`}>
                    {plan.description}
                  </p>

                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm">
                        <span
                          className={`mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-[2px] ${
                            plan.featured ? 'bg-accent/15 text-accent' : 'bg-ok-soft text-primary'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span className={plan.featured ? 'text-paper/90' : 'text-ink'}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={`mt-7 border-t border-dashed pt-6 ${plan.featured ? 'border-white/20' : 'border-line-strong'}`}>
                    {plan.featured ? (
                      <button
                        type="button"
                        onClick={() => setNote(DEMO_NOTE)}
                        className="inline-flex w-full items-center justify-center rounded-[4px] bg-accent px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
                      >
                        {plan.cta}
                      </button>
                    ) : plan.name === 'Décodage' ? (
                      <Link
                        to="/#verifier"
                        className="inline-flex w-full items-center justify-center rounded-[4px] border border-line-strong bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper"
                      >
                        {plan.cta}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setNote(DEMO_NOTE)}
                        className="inline-flex w-full items-center justify-center rounded-[4px] border border-line-strong bg-surface px-5 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-paper"
                      >
                        {plan.cta}
                      </button>
                    )}
                  </div>
                </div>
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