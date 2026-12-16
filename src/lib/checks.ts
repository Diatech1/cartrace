export type CheckStatus = 'ok' | 'warn' | 'danger' | 'neutral';

export interface VehicleCheck {
  id: string;
  label: string;
  status: CheckStatus;
  detail: string;
}

export interface DemoAssessment {
  score: number;
  checks: VehicleCheck[];
}

/** Deterministic 32-bit FNV-1a hash so a VIN always yields the same demo profile. */
export function hashVin(vin: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < vin.length; i += 1) {
    hash ^= vin.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

const PROFILES: VehicleCheck[][] = [
  [
    { id: 'accidents', label: 'Historique sinistres', status: 'ok', detail: 'Aucun signalement' },
    { id: 'mileage', label: 'Kilométrage', status: 'ok', detail: 'Cohérent · 84 200 km' },
    { id: 'theft', label: 'Vol & recherche', status: 'ok', detail: 'Aucune déclaration' },
    { id: 'lien', label: 'Gage & crédit', status: 'ok', detail: 'Aucun gage enregistré' },
    { id: 'import', label: 'Import & douane', status: 'ok', detail: 'Import déclaré · Dakar' },
    { id: 'recalls', label: 'Rappels constructeur', status: 'ok', detail: 'Aucun rappel actif' },
  ],
  [
    { id: 'accidents', label: 'Historique sinistres', status: 'ok', detail: 'Aucun signalement' },
    { id: 'mileage', label: 'Kilométrage', status: 'warn', detail: 'Écart relevé · 112 400 km' },
    { id: 'theft', label: 'Vol & recherche', status: 'ok', detail: 'Aucune déclaration' },
    { id: 'lien', label: 'Gage & crédit', status: 'ok', detail: 'Aucun gage enregistré' },
    { id: 'import', label: 'Import & douane', status: 'ok', detail: 'Import déclaré · États-Unis' },
    { id: 'recalls', label: 'Rappels constructeur', status: 'ok', detail: 'Aucun rappel actif' },
  ],
  [
    { id: 'accidents', label: 'Historique sinistres', status: 'danger', detail: 'Sinistre déclaré · 2022' },
    { id: 'mileage', label: 'Kilométrage', status: 'ok', detail: 'Cohérent · 96 800 km' },
    { id: 'theft', label: 'Vol & recherche', status: 'ok', detail: 'Aucune déclaration' },
    { id: 'lien', label: 'Gage & crédit', status: 'warn', detail: 'Gage enregistré' },
    { id: 'import', label: 'Import & douane', status: 'neutral', detail: 'Non vérifié' },
    { id: 'recalls', label: 'Rappels constructeur', status: 'warn', detail: '1 rappel actif' },
  ],
];

export const ASSESSMENT_SCORES = [88, 73, 61] as const;

export function buildDemoAssessment(vin: string): DemoAssessment {
  const index = hashVin(vin) % PROFILES.length;
  return {
    score: ASSESSMENT_SCORES[index],
    checks: PROFILES[index].map((check) => ({ ...check })),
  };
}

export function scoreTone(score: number): 'ok' | 'warn' | 'danger' {
  if (score >= 80) return 'ok';
  if (score >= 65) return 'warn';
  return 'danger';
}
