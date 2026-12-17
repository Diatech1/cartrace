import { useNavigate } from 'react-router-dom';
import { Reveal } from './Reveal';
import { SampleReportCard } from './SampleReportCard';
import { VinForm } from './VinForm';
import { Check } from './Icons';

const ASSURANCES = ['Sans carte bancaire', 'Décodage immédiat', 'Source : NHTSA vPIC'];

const STATS = [
  { value: '0 FCFA', label: 'pour le décodage' },
  { value: '8', label: 'points de contrôle' },
  { value: '5 min', label: 'pour faire le point' },
];

export function Hero() {
  const navigate = useNavigate();

  return (
    <section id="verifier" className="relative overflow-hidden pb-20 pt-10 sm:pt-16 lg:pb-28 lg:pt-20">
      <div className="dot-grid pointer-events-none absolute -right-24 -top-24 hidden h-[420px] w-[520px] opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)] md:block" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-accent/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-[2px] border border-line-strong bg-surface px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            <span className="h-1.5 w-1.5 rounded-[1px] bg-primary-bright" aria-hidden="true" />
            Rapport véhicule · Sénégal
          </p>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-[3.6rem]">
            Un VIN.
            <br />
            Toute{' '}
            <span className="relative inline-block">
              <span className="relative z-10">l'histoire</span>
              <span className="absolute inset-x-0 bottom-1.5 z-0 h-3 -rotate-1 rounded-[2px] bg-accent" aria-hidden="true" />
            </span>{' '}
            du véhicule.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            CarTrace décode le numéro de châssis d'une voiture et rassemble, en un rapport clair, ce
            qu'un acheteur au Sénégal doit savoir avant de payer.
          </p>

          <div className="mt-8 overflow-hidden rounded-[6px] border border-ink/15 bg-surface shadow-[5px_5px_0_rgba(0,90,156,0.12)]">
            <div className="flex items-center justify-between gap-3 border-b border-line bg-paper px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              <span>Dossier VIN · Décodage constructeur</span>
              <span className="text-primary">Gratuit</span>
            </div>
            <div className="p-5 sm:p-6">
              <VinForm onValid={(vin) => navigate(`/rapport/${vin}`)} />
            </div>
          </div>

          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {ASSURANCES.map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-primary" />
                {item}
              </li>
            ))}
          </ul>

          <dl className="mt-10 grid max-w-lg grid-cols-3 border-y border-line-strong">
            {STATS.map((stat, index) => (
              <div
                key={stat.label}
                className={`py-4 ${index > 0 ? 'border-l border-line pl-4 sm:pl-5' : 'pr-4'}`}
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl font-semibold tracking-tight text-ink">{stat.value}</dd>
                <dd className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative isolate">
            <div className="relative z-10">
              <SampleReportCard />
            </div>
            <img
              src="/vehicle-cutout.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none relative z-0 mx-auto -mt-8 w-[86%] max-w-[440px] select-none lg:-mt-5 lg:ml-auto lg:mr-[-16px] lg:w-[84%] lg:max-w-none"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}