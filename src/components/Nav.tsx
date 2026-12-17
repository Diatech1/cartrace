import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { TricoloreRail } from './Tricolore';
import { Menu, X } from './Icons';

const LINKS = [
  { to: '/#comment', label: 'Comment ça marche' },
  { to: '/#verifications', label: 'Vérifications' },
  { to: '/#tarifs', label: 'Tarifs' },
  { to: '/#faq', label: 'FAQ' },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur-md">
      <TricoloreRail className="pointer-events-none absolute inset-x-0 top-0 h-[2px]" />
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="CarTrace — accueil" onClick={() => setOpen(false)}>
          <Logo inverted />
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-ink-muted transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/#verifier"
            className="hidden rounded-[4px] bg-accent px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft sm:inline-flex"
          >
            Vérifier un VIN
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-[4px] border border-white/15 bg-white/[0.06] text-paper transition-colors hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Navigation mobile" className="border-t border-white/10 bg-ink px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className="block rounded-[4px] px-3 py-3 text-[15px] font-medium text-paper transition-colors hover:bg-white/10 hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                to="/#verifier"
                onClick={() => setOpen(false)}
                className="block rounded-[4px] bg-accent px-4 py-3 text-center text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
              >
                Vérifier un VIN
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
