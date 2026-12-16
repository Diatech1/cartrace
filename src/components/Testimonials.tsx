import { Reveal } from './Reveal';

const TESTIMONIALS = [
  {
    quote: "J'ai failli acheter une voiture au compteur trafiqué. Le rapport m'a fait changer d'avis en cinq minutes.",
    name: 'Awa Diop',
    role: 'Acheteuse · Dakar',
    initials: 'AD',
  },
  {
    quote: "Je vérifie chaque châssis avant le dédouanement. Ça m'a évité deux mauvaises affaires ce trimestre.",
    name: 'Moussa Sow',
    role: 'Importateur · Diamniadio',
    initials: 'MS',
  },
  {
    quote: 'Je joins le rapport à chaque annonce. Mes clients me font confiance plus vite.',
    name: 'Fatou Ndiaye',
    role: 'Courtière automobile · Thiès',
    initials: 'FN',
  },
];

const CELL_PADDING = ['md:pl-0', 'md:px-7', 'md:pr-0 md:pl-7'];

export function Testimonials() {
  return (
    <section id="temoignages" className="border-y border-line bg-surface py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Ils vérifient avant d'acheter</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            La confiance se lit noir sur blanc.
          </h2>
        </Reveal>

        <Reveal delay={80} className="mt-12">
          <div className="border-y border-line-strong">
            <ul className="grid md:grid-cols-3 md:divide-x md:divide-line-strong">
              {TESTIMONIALS.map((item, index) => (
                <li
                  key={item.name}
                  className="h-full border-b border-line-strong last:border-b-0 md:border-b-0"
                >
                  <Reveal delay={index * 90} className="h-full">
                    <figure className={`flex h-full flex-col justify-between py-7 md:py-8 ${CELL_PADDING[index]}`}>
                      <div>
                        <p className="flex items-center justify-between gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                          <span>Témoignage {String(index + 1).padStart(2, '0')}</span>
                          <span>Illustratif</span>
                        </p>
                        <blockquote className="mt-4 text-[15px] leading-relaxed text-ink">
                          « {item.quote} »
                        </blockquote>
                      </div>
                      <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[3px] bg-ink font-mono text-[11px] font-semibold tracking-[0.06em] text-accent">
                          {item.initials}
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-ink">{item.name}</span>
                          <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                            {item.role}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <p className="mt-6 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
          Témoignages illustratifs — CarTrace est un produit en démonstration.
        </p>
      </div>
    </section>
  );
}