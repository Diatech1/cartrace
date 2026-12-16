import { Reveal } from './Reveal';
import { ScanLine, ShieldCheck, Smartphone } from './Icons';

const STEPS = [
  {
    number: '01',
    icon: ScanLine,
    title: 'Saisissez le VIN',
    text: "Les 17 caractères figurent sur la carte grise, la plaque constructeur ou au bas du pare-brise. Le décodage constructeur est immédiat et gratuit.",
  },
  {
    number: '02',
    icon: Smartphone,
    title: 'Débloquez le rapport complet',
    text: 'Payez par Wave ou Orange Money. Historique, kilométrage, gage et import : tout est réuni dans un document clair.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Décidez en confiance',
    text: 'Partagez le rapport au vendeur, à votre garagiste ou à votre assureur — et négociez avec les bons arguments.',
  },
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

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step.number} className="h-full">
              <Reveal delay={index * 100} className="h-full">
                <article className="relative flex h-full flex-col rounded-2xl border border-line bg-paper/60 p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-accent">
                      <step.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs text-muted">{step.number}</span>
                  </div>
                  <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
