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

          <div className="mt-8 overflow-hidden rounded-[6px] border border-line-strong bg-paper">
            <div className="flex items-center justify-between gap-3 border-b border-line-strong/70 px-5 py-3">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">Moyens de paiement</p>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">Bientôt</span>
            </div>
            <div className="p-5">
              <ul className="flex flex-wrap gap-2">
                {PAYMENTS.map((payment) => (
                  <li
                    key={payment}
                    className="rounded-[3px] border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-xs font-medium text-ink"
                  >
                    {payment}
                  </li>
                ))}
              </ul>
              <p className="mt-3.5 text-xs leading-relaxed text-muted">
                Paiement en ligne bientôt disponible — en attendant, la commande est assistée par WhatsApp ou e-mail.
              </p>
            </div>
          </div>
        </Reveal>

        <ol className="border-t border-line-strong">
          {ITEMS.map((item, index) => (
            <li key={item.title}>
              <Reveal delay={(index % 2) * 60}>
                <article className="group grid grid-cols-[auto_1fr] gap-5 border-b border-line-strong py-6 sm:gap-6">
                  <div className="flex w-12 flex-col items-start gap-3 sm:w-14">
                    <span className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, '0')}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-[4px] border border-line-strong bg-paper text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-paper">
                      <item.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="pt-0.5">
                    <h3 className="font-display text-base font-semibold tracking-tight text-ink sm:text-lg">{item.title}</h3>
                    <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}