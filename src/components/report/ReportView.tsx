import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  buildOriginRows,
  buildSafetyRows,
  buildSpecRows,
  reportSubtitle,
  reportTitle,
  type SpecRow,
  type VehicleReport,
} from '../../lib/decode';
import { buildDemoAssessment, scoreTone } from '../../lib/checks';
import { FileText, Globe, Info, ShieldCheck } from '../Icons';
import { ScoreRing } from '../ScoreRing';
import { Stamp } from '../Stamp';
import { StatusChip } from '../StatusChip';
import { ReportActions } from './ReportActions';

interface ReportViewProps {
  report: VehicleReport;
  source: 'live' | 'demo';
}

function DataGrid({ rows }: { rows: SpecRow[] }) {
  return (
    <dl className="grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
      {rows.map((row) => (
        <div key={row.label} className="min-w-0 border-b border-dashed border-line pb-3.5 pt-1">
          <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">{row.label}</dt>
          <dd className="mt-1 break-words text-[15px] font-medium text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionCard({
  id,
  index,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  index: string;
  icon: typeof FileText;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="print-clean overflow-hidden rounded-[6px] border border-line-strong bg-surface">
      <header className="flex items-center justify-between gap-3 border-b border-line bg-paper/70 px-5 py-3.5 sm:px-6">
        <h2
          id={id}
          className="flex items-center gap-2.5 font-display text-base font-semibold tracking-tight text-ink sm:text-lg"
        >
          <Icon className="h-[18px] w-[18px] shrink-0 text-primary" />
          {title}
        </h2>
        <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
          Section {index}
        </span>
      </header>
      <div className="p-5 sm:p-6">{children}</div>
    </section>
  );
}

export function ReportView({ report, source }: ReportViewProps) {
  const title = reportTitle(report);
  const subtitle = reportSubtitle(report);
  const specRows = buildSpecRows(report);
  const safetyRows = buildSafetyRows(report);
  const originRows = buildOriginRows(report);
  const assessment = buildDemoAssessment(report.vin);
  const tone = scoreTone(assessment.score);

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {source === 'live' ? (
              <Stamp tone="primary">Décodage constructeur · NHTSA vPIC</Stamp>
            ) : (
              <Stamp tone="amber">Rapport de démonstration · hors ligne</Stamp>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && <p className="mt-2 text-base text-muted">{subtitle}</p>}

          <p className="mt-4 inline-flex items-center gap-2.5 rounded-[4px] border border-line-strong bg-surface px-3.5 py-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">VIN</span>
            <span className="font-mono text-sm tracking-[0.08em] text-ink">{report.vin}</span>
          </p>
        </div>

        <ReportActions title={title} vin={report.vin} />
      </div>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <SectionCard id="identite" index="01" icon={FileText} title="Identité & spécifications">
            {specRows.length > 0 ? (
              <DataGrid rows={specRows} />
            ) : (
              <p className="text-sm text-muted">Le constructeur n'a pas fourni de spécifications pour ce VIN.</p>
            )}
          </SectionCard>

          <SectionCard id="securite" index="02" icon={ShieldCheck} title="Sécurité & équipements">
            {safetyRows.length > 0 ? (
              <DataGrid rows={safetyRows} />
            ) : (
              <p className="text-sm text-muted">
                Le constructeur n'a pas fourni de détail sur les équipements de sécurité pour ce VIN.
              </p>
            )}
          </SectionCard>

          <SectionCard id="origine" index="03" icon={Globe} title="Origine & assemblage">
            {originRows.length > 0 ? (
              <DataGrid rows={originRows} />
            ) : (
              <p className="text-sm text-muted">Lieu d'assemblage non communiqué pour ce VIN.</p>
            )}
          </SectionCard>

          <p className="flex items-start gap-2 px-1 text-xs leading-relaxed text-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            Données constructeur fournies par la NHTSA (vPIC), base publique américaine. Les champs vides ne sont
            pas renseignés par le fabricant pour ce VIN.
          </p>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24">
          <section
            aria-labelledby="controles-title"
            className="overflow-hidden rounded-[6px] bg-ink text-paper shadow-[0_24px_48px_-30px_rgba(10,26,47,0.6)]"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-5 py-3.5">
              <h2 id="controles-title" className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-paper">
                Contrôles CarTrace
              </h2>
              <Stamp tone="accent">Démo</Stamp>
            </div>

            <div className="blueprint-grid p-5">
              <div className="flex items-center gap-4 border-b border-white/10 pb-5">
                <ScoreRing score={assessment.score} variant="dark" tone={tone} size={88} />
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Score de confiance
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    Synthèse simulée du dossier pour cette démonstration.
                  </p>
                </div>
              </div>

              <ul>
                {assessment.checks.map((check) => (
                  <li
                    key={check.id}
                    className="flex items-start justify-between gap-3 border-b border-white/10 py-3 last:border-b-0"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-paper">{check.label}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{check.detail}</p>
                    </div>
                    <StatusChip status={check.status} variant="dark" />
                  </li>
                ))}
              </ul>

              <p className="mt-2 rounded-[4px] border border-dashed border-white/15 bg-white/[0.03] p-3 text-[11px] leading-relaxed text-ink-muted">
                Les contrôles ci-dessus sont simulés à titre de démonstration : CarTrace n'accède pas encore aux
                registres d'assurance, de gage ou de douane.
              </p>
            </div>
          </section>

          <div className="no-print overflow-hidden rounded-[6px] border border-line-strong bg-surface">
            <div className="border-b border-line bg-paper/70 px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
              Étape suivante
            </div>
            <div className="p-5">
              <p className="font-display text-sm font-semibold text-ink">Un doute sur ce véhicule ?</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Le rapport complet ajoute l'historique, le kilométrage et l'import.
              </p>
              <Link
                to="/#tarifs"
                className="mt-4 inline-flex w-full items-center justify-center rounded-[4px] bg-ink px-4 py-3 text-sm font-semibold text-paper transition-colors hover:bg-primary"
              >
                Voir le rapport complet
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <div className="no-print mt-10 overflow-hidden rounded-[6px] bg-ink text-paper sm:flex sm:items-center sm:justify-between">
        <div className="px-6 py-6 sm:py-7">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">Nouveau contrôle</p>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">Vérifier un autre véhicule</h2>
          <p className="mt-1.5 text-sm text-ink-muted">Le décodage constructeur est gratuit et immédiat.</p>
        </div>
        <div className="px-6 pb-6 sm:py-7 sm:pr-7">
          <Link
            to="/#verifier"
            className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-accent px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft"
          >
            Saisir un autre VIN
          </Link>
        </div>
      </div>
    </div>
  );
}