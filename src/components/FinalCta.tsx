import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons';

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-primary-deep py-16 text-paper sm:py-20">
      <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 rounded-full border border-accent/20" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-10 -top-14 h-72 w-72 rounded-full border border-accent/10" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Prêt à vérifier ?</p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Ne signez pas avant d'avoir lu le VIN.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-paper/75">
          Le décodage constructeur est gratuit et immédiat. Il vous faut juste les 17 caractères.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/#verifier"
            className="inline-flex items-center gap-2 rounded-[4px] bg-accent px-6 py-3.5 text-sm font-semibold text-ink shadow-[4px_4px_0_rgba(10,26,47,0.35)] transition-colors hover:bg-white"
          >
            Vérifier un VIN gratuitement
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/#tarifs"
            className="inline-flex items-center rounded-[4px] px-5 py-3.5 text-sm font-semibold text-paper underline-offset-4 transition-colors hover:underline"
          >
            Voir les tarifs
          </Link>
        </div>
      </div>
    </section>
  );
}
