import { useState } from 'react';
import { Reveal } from './Reveal';
import { ChevronDown } from './Icons';

const QUESTIONS = [
  {
    question: 'Où trouver le numéro de châssis (VIN) ?',
    answer:
      "Sur la carte grise (case E), sur la plaque constructeur dans l'encadrement de la portière, ou au bas du pare-brise côté conducteur. C'est toujours une suite de 17 caractères.",
  },
  {
    question: "Qu'est-ce qu'un VIN valide ?",
    answer:
      "17 caractères, lettres et chiffres uniquement, sans les lettres I, O ni Q pour éviter les confusions avec 1 et 0. Tous les véhicules mis en circulation depuis 1981 en sont équipés.",
  },
  {
    question: 'Le décodage est-il gratuit ?',
    answer:
      "Oui. L'identité constructeur (marque, modèle, année, motorisation, pays d'assemblage) est décodée gratuitement depuis la base publique NHTSA vPIC. Le rapport complet avec les contrôles CarTrace est payant.",
  },
  {
    question: 'Combien de temps prend un rapport ?',
    answer:
      "Le décodage constructeur est instantané. Le rapport complet est généré en quelques minutes après paiement.",
  },
  {
    question: 'Comment payer ?',
    answer:
      "Par Wave ou Orange Money. Le paiement en ligne arrive bientôt : en attendant, la commande est assistée par WhatsApp ou e-mail.",
  },
  {
    question: 'Les données sont-elles fiables ?',
    answer:
      "Les champs constructeur proviennent de la base publique NHTSA vPIC. Les contrôles CarTrace sont en cours de déploiement : sur ce site de démonstration, ils sont simulés et toujours signalés « Démo ».",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Questions fréquentes.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Tout ce qu'il faut savoir avant de vérifier un VIN.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 border-t border-line-strong">
            {QUESTIONS.map((item, index) => {
              const open = openIndex === index;
              const buttonId = `faq-button-${index}`;
              const panelId = `faq-panel-${index}`;
              return (
                <div key={item.question} className="border-b border-line-strong">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-5 text-left sm:gap-6"
                    >
                      <span
                        aria-hidden="true"
                        className={`font-mono text-[11px] font-semibold ${open ? 'text-primary' : 'text-muted'}`}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-base font-medium transition-colors group-hover:text-primary ${
                          open ? 'text-primary' : 'text-ink'
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        className={`grid h-7 w-7 place-items-center rounded-[3px] border transition-colors ${
                          open
                            ? 'border-primary bg-primary text-paper'
                            : 'border-line-strong bg-surface text-muted group-hover:border-ink group-hover:text-ink'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!open}
                    className="pb-5 pr-8 sm:pl-[38px]"
                  >
                    <p className="border-l-2 border-primary/30 pl-4 text-[15px] leading-relaxed text-muted">{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}