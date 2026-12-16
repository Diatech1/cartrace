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
import { StatusChip } from '../StatusChip';
import { ReportActions } from './ReportActions';

interface ReportViewProps {
  report: VehicleReport;
  source: 'live' | 'demo';
}

function DataGrid({ rows }: { rows: SpecRow[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
      {rows.map((row) => (
        <div key={row.label} className="min-w-0">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{row.label}</dt>
          <dd className="mt-1 break-words text-[15px] font-medium text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function SectionCard({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: typeof FileText;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="print-clean rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-7">
      <h2 id={id} className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-ink">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-paper text-primary">
          <Icon className="h-5 w-5" />
        </span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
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
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-3 py-1 text-[11px] font-semibold text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                Décodage constructeur · NHTSA vPIC
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-soft px-3 py-1 text-[11px] font-semibold text-amber">
                <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
                Rapport de démonstration · hors ligne
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && <p className="mt-2 text-base text-muted">{subtitle}</p>}

          <p className="mt-4 inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">VIN</span>
            <span className="font-mono text-sm tracking-[0.08em] text-ink">{report.vin}</span>
          </p>
        </div>

        <ReportActions title={title} vin={report.vin} />
      </div>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <SectionCard id="identite" icon={FileText} title="Identité & spécifications">
            {specRows.length > 0 ? (
              <DataGrid rows={specRows} />
            ) : (
              <p className="text-sm text-muted">Le constructeur n'a pas fourni de spécifications pour ce VIN.</p>
            )}
          </SectionCard>

          <SectionCard id="securite" icon={ShieldCheck} title="Sécurité & équipements">
            {safetyRows.length > 0 ? (
              <DataGrid rows={safetyRows} />
            ) : (
              <p className="text-sm text-muted">
                Le constructeur n'a pas fourni de détail sur les équipements de sécurité pour ce VIN.
              </p>
            )}
          </SectionCard>

          <SectionCard id="origine" icon={Globe} title="Origine & assemblage">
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
            className="rounded-3xl bg-ink p-6 text-paper shadow-lift"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 id="controles-title" className="font-display text-base font-semibold tracking-tight">
                Contrôles CarTrace
              </h2>
              <span className="rounded-full border border-accent/25 bg-accent/10 px-2.5 py-1 text-[10px] font-semibold text-accent">
                Démo
              </span>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <ScoreRing score={assessment.score} variant="dark" tone={tone} size={88} />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                  Score de confiance
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  Synthèse simulée du dossier pour cette démonstration.
                </p>
              </div>
            </div>

            <ul className="mt-5 space-y-3">
              {assessment.checks.map((check) => (
                <li key={check.id} className="flex items-start justify-between gap-3 border-t border-white/10 pt-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-paper">{check.label}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{check.detail}</p>
                  </div>
                  <StatusChip status={check.status} variant="dark" />
                </li>
              ))}
            </ul>

            <p className="mt-4 rounded-xl bg-white/5 p-3 text-[11px] leading-relaxed text-ink-muted">
              Les contrôles ci-dessus sont simulés à titre de démonstration : CarTrace n'accède pas encore aux
              registres d'assurance, de gage ou de douane.
            </p>
          </section>

          <div className="no-print rounded-2xl border border-line bg-surface p-5">
            <p className="text-sm font-semibold text-ink">Un doute sur ce véhicule ?</p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Le rapport complet ajoute l'historique, le kilométrage et l'import.
            </p>
            <Link
              to="/#tarifs"
              className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-paper transition-colors hover:bg-primary"
            >
              Voir le rapport complet
            </Link>
          </div>
        </aside>
      </div>

      <div className="no-print mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-display text-xl font-semibold tracking-tight text-ink">Vérifier un autre véhicule</h2>
          <p className="mt-1.5 text-sm text-muted">Le décodage constructeur est gratuit et immédiat.</p>
        </div>
        <Link
          to="/#verifier"
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-primary"
        >
          Saisir un autre VIN
        </Link>
      </div>
    </div>
  );
}
