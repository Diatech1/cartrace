import { Reveal } from './Reveal';
import { FileText, Gauge, Globe, ShieldCheck } from './Icons';

const ITEMS = [
  {
    icon: Globe,
    title: 'Import & dédouanement',
    text: "Vérifiez la cohérence entre le VIN, le pays d'origine et le pays d'assemblage avant de payer la douane à Dakar.",
  },
  {
    icon: FileText,
    title: 'Carte grise & mutation',
    text: 'Les références du châssis à contrôler avant toute signature ou démarche de mutation.',
  },
  {
    icon: Gauge,
    title: 'Contrôle technique',
    text: "Le VIN est le fil conducteur de l'historique d'entretien et des passages au centre de contrôle.",
  },
  {
    icon: ShieldCheck,
    title: 'Assurance',
    text: 'Transmettez un rapport clair à votre assureur pour une couverture ajustée au véhicule réel.',
  },
];

const PAYMENTS = ['Wave', 'Orange Money', 'Espèces en agence'];

export function SenegalSection() {
  return (
    <section id="senegal" className="border-y border-line bg-surface py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Ancré au Sénégal</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Pensé pour le marché sénégalais.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            D'une importation au Port de Dakar à une revente à Thiès, le châssis est la seule référence qui
            ne mente pas. CarTrace vous aide à la lire.
          </p>

          <div className="mt-8 rounded-2xl border border-line bg-paper p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Paiement mobile</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {PAYMENTS.map((payment) => (
                <li
                  key={payment}
                  className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-ink"
                >
                  {payment}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Paiement en ligne bientôt disponible — en attendant, la commande est assistée par WhatsApp ou e-mail.
            </p>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {ITEMS.map((item, index) => (
            <li key={item.title} className="h-full">
              <Reveal delay={(index % 2) * 90} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-paper/60 p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface text-primary shadow-sm">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
