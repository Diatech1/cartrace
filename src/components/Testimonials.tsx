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

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <li key={item.name} className="h-full">
              <Reveal delay={index * 90} className="h-full">
                <figure className="flex h-full flex-col justify-between rounded-2xl border border-line bg-paper/60 p-6">
                  <blockquote className="text-[15px] leading-relaxed text-ink">« {item.quote} »</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 font-display text-xs font-semibold text-primary">
                      {item.initials}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-ink">{item.name}</span>
                      <span className="block text-xs text-muted">{item.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-xs text-muted">
          Témoignages illustratifs — CarTrace est un produit en démonstration.
        </p>
      </div>
    </section>
  );
}
