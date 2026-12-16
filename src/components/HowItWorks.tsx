import { Reveal } from './Reveal';
import { ScanLine, ShieldCheck, Smartphone } from './Icons';

const STEPS = [
  {
    number: '01',
    icon: ScanLine,
    kicker: 'Repérage',
    title: 'Saisissez le VIN',
    text: "Les 17 caractères figurent sur la carte grise, la plaque constructeur ou au bas du pare-brise. Le décodage constructeur est immédiat et gratuit.",
  },
  {
    number: '02',
    icon: Smartphone,
    kicker: 'Déblocage',
    title: 'Débloquez le rapport complet',
    text: 'Payez par Wave ou Orange Money. Historique, kilométrage, gage et import : tout est réuni dans un document clair.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    kicker: 'Décision',
    title: 'Décidez en confiance',
    text: 'Partagez le rapport au vendeur, à votre garagiste ou à votre assureur — et négociez avec les bons arguments.',
  },
];

const COLUMN_CLASS = [
  'md:block md:pr-8',
  'md:block md:border-l md:border-line md:px-8',
  'md:block md:border-l md:border-line md:pl-8',
];

export function HowItWorks() {
  return (
    <section id="comment" className="border-y border-line bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Comment ça marche</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Trois étapes, cinq minutes.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Du numéro de châssis au rapport complet, sans créer de compte ni passer par un garage.
          </p>
        </Reveal>

        <ol className="relative mt-14 grid gap-8 md:grid-cols-3 md:gap-0">
          <span
            className="pointer-events-none absolute left-0 right-[calc(33.333%_-_54px)] top-[21px] hidden border-t border-dashed border-line-strong md:block"
            aria-hidden="true"
          />
          {STEPS.map((step, index) => (
            <li key={step.number} className={`relative flex gap-5 ${COLUMN_CLASS[index]}`}>
              {index < STEPS.length - 1 && (
                <span
                  className="pointer-events-none absolute left-[21px] top-11 -bottom-8 border-l border-dashed border-line-strong md:hidden"
                  aria-hidden="true"
                />
              )}
              <Reveal delay={index * 100}>
                <div className="flex gap-5 md:block">
                  <div className="relative z-10 shrink-0 md:mb-6">
                    <span className="grid h-11 w-11 place-items-center rounded-[4px] bg-ink text-accent">
                      <step.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="pt-0.5 md:pt-0">
                    <p className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
                      Étape {step.number}
                      <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                      {step.kicker}
                    </p>
                    <h3 className="mt-2.5 font-display text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}