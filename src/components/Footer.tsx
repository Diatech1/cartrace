import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { TricoloreRail } from './Tricolore';

const SERVICE_LINKS = [
  { to: '/#verifier', label: 'Vérifier un VIN' },
  { to: '/#tarifs', label: 'Tarifs' },
  { to: '/#apercu', label: "Aperçu du rapport" },
  { to: '/#faq', label: 'FAQ' },
];

export function Footer() {
  return (
    <footer className="no-print relative bg-ink pb-10 pt-16 text-paper">
      <TricoloreRail className="pointer-events-none absolute inset-x-0 top-0 h-[2px]" />
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" aria-label="CarTrace — accueil" className="inline-flex">
              <Logo inverted />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              CarTrace aide les acheteurs et importateurs au Sénégal à lire le numéro de châssis d'un
              véhicule avant de s'engager.
            </p>
          </div>

          <nav aria-label="Liens du service">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Service</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-paper/85 transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">Contact</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/85">
              <li>Dakar, Sénégal</li>
              <li>
                <a href="mailto:contact@cartrace.sn" className="transition-colors hover:text-accent">
                  contact@cartrace.sn
                </a>
              </li>
              <li className="text-ink-muted">Support WhatsApp — bientôt disponible</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-ink-muted sm:flex-row">
          <p>© 2026 CarTrace — Dakar, Sénégal.</p>
          <p>Données constructeur : NHTSA vPIC. Site de démonstration : les contrôles marqués « Démo » sont simulés.</p>
        </div>
      </div>
    </footer>
  );
}
