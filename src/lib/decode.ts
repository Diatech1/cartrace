import { formatDisplacement, toTitleCase } from './format';

export type VpicResult = Record<string, string | null | undefined>;

export interface VehicleReport {
  vin: string;
  make: string;
  model: string;
  year: string;
  series: string;
  trim: string;
  bodyClass: string;
  driveType: string;
  engineCylinders: string;
  displacementL: string;
  engineHp: string;
  fuelType: string;
  transmission: string;
  doors: string;
  manufacturer: string;
  plantCity: string;
  plantCountry: string;
  vehicleType: string;
  gvwr: string;
  abs: string;
  esc: string;
  airbags: string;
  seatBelts: string;
  errorCode: string;
  errorText: string;
}

export interface SpecRow {
  label: string;
  value: string;
}

const EMPTY_MARKERS = new Set(['', 'not applicable', 'not available', 'null', 'undefined', 'unknown']);

export function cleanField(value: string | null | undefined): string {
  if (value == null) return '';
  const trimmed = value.trim();
  if (EMPTY_MARKERS.has(trimmed.toLowerCase())) return '';
  return trimmed;
}

function pick(result: VpicResult, ...keys: string[]): string {
  for (const key of keys) {
    const value = cleanField(result[key]);
    if (value) return value;
  }
  return '';
}

export function mapVpicResult(vin: string, result: VpicResult): VehicleReport {
  return {
    vin,
    make: pick(result, 'Make'),
    model: pick(result, 'Model'),
    year: pick(result, 'ModelYear'),
    series: pick(result, 'Series'),
    trim: pick(result, 'Trim'),
    bodyClass: pick(result, 'BodyClass'),
    driveType: pick(result, 'DriveType'),
    engineCylinders: pick(result, 'EngineCylinders'),
    displacementL: pick(result, 'DisplacementL'),
    engineHp: pick(result, 'EngineHP'),
    fuelType: pick(result, 'FuelTypePrimary'),
    transmission: pick(result, 'TransmissionStyle'),
    doors: pick(result, 'Doors'),
    manufacturer: pick(result, 'Manufacturer'),
    plantCity: pick(result, 'PlantCity'),
    plantCountry: pick(result, 'PlantCountry'),
    vehicleType: pick(result, 'VehicleType'),
    gvwr: pick(result, 'GVWR'),
    abs: pick(result, 'ABS'),
    esc: pick(result, 'ESC'),
    airbags: pick(result, 'AirBagLocFront'),
    seatBelts: pick(result, 'SeatBeltsAll'),
    errorCode: cleanField(result.ErrorCode),
    errorText: cleanField(result.ErrorText),
  };
}

export function isUsableReport(report: VehicleReport): boolean {
  return Boolean(report.make && report.model);
}

export function reportTitle(report: VehicleReport): string {
  const parts = [report.year, toTitleCase(report.make), toTitleCase(report.model)].filter(Boolean);
  return parts.join(' ') || 'Véhicule';
}

export function reportSubtitle(report: VehicleReport): string {
  return [report.trim, report.series, report.bodyClass].filter(Boolean).join(' · ');
}

const FUEL_LABELS: Record<string, string> = {
  gasoline: 'Essence',
  diesel: 'Diesel',
  electric: 'Électrique',
  'hybrid electric': 'Hybride',
  'natural gas': 'Gaz naturel',
};

const TRANSMISSION_LABELS: Record<string, string> = {
  automatic: 'Automatique',
  manual: 'Manuelle',
};

const BODY_LABELS: Record<string, string> = {
  'sedan/saloon': 'Berline',
  'coupe': 'Coupé',
  'sport utility vehicle (suv)': 'SUV',
  'hatchback/liftback/notchback': 'Compacte',
  'pickup': 'Pick-up',
  'van': 'Fourgon',
};

function translate(map: Record<string, string>, value: string): string {
  if (!value) return '';
  return map[value.toLowerCase()] ?? value;
}

export function engineSummary(report: VehicleReport): string {
  const parts: string[] = [];
  if (report.engineCylinders) parts.push(`${report.engineCylinders} cyl.`);
  if (report.displacementL) parts.push(formatDisplacement(report.displacementL));
  if (report.engineHp) parts.push(`${report.engineHp} ch`);
  return parts.join(' · ');
}

function yesNo(value: string): string {
  const lower = value.toLowerCase();
  if (lower === 'yes') return 'Oui';
  if (lower === 'no') return 'Non';
  return value;
}

function formatAirbags(value: string): string {
  if (!value) return '';
  const lower = value.toLowerCase();
  const hasDriver = lower.includes('driver');
  const hasPassenger = lower.includes('passenger');
  if (hasDriver && hasPassenger) return '1re rangée — conducteur et passager';
  if (hasDriver) return 'Conducteur';
  if (hasPassenger) return 'Passager';
  return value;
}

function formatSeatBelts(value: string): string {
  const lower = value.toLowerCase();
  if (lower === 'manual') return 'Manuelles';
  if (lower === 'automatic') return 'Automatiques';
  return value;
}

export function buildSpecRows(report: VehicleReport): SpecRow[] {
  const rows: Array<[string, string]> = [
    ['Marque', toTitleCase(report.make)],
    ['Modèle', toTitleCase(report.model)],
    ['Année', report.year],
    ['Série', report.series],
    ['Finition', report.trim],
    ['Carrosserie', translate(BODY_LABELS, report.bodyClass)],
    ['Motorisation', engineSummary(report)],
    ['Énergie', translate(FUEL_LABELS, report.fuelType)],
    ['Boîte de vitesses', translate(TRANSMISSION_LABELS, report.transmission)],
    ['Transmission', report.driveType],
    ['Portes', report.doors],
    ['Type de véhicule', report.vehicleType],
    ['PNBV', report.gvwr],
  ];
  return rows.filter(([, value]) => Boolean(value)).map(([label, value]) => ({ label, value }));
}

export function buildSafetyRows(report: VehicleReport): SpecRow[] {
  const rows: Array<[string, string]> = [
    ['Freins ABS', yesNo(report.abs)],
    ['Antipatinage (ESC)', yesNo(report.esc)],
    ['Airbags frontaux', formatAirbags(report.airbags)],
    ['Ceintures', formatSeatBelts(report.seatBelts)],
  ];
  return rows.filter(([, value]) => Boolean(value)).map(([label, value]) => ({ label, value }));
}

export function buildOriginRows(report: VehicleReport): SpecRow[] {
  const assembly = [report.plantCity, report.plantCountry].filter(Boolean).join(', ');
  const rows: Array<[string, string]> = [
    ['Constructeur', toTitleCase(report.manufacturer)],
    ['Pays d\'assemblage', report.plantCountry],
    ['Usine', assembly],
  ];
  return rows
    .filter(([label, value]) => Boolean(value) && !(label === 'Usine' && value === report.plantCountry))
    .map(([label, value]) => ({ label, value }));
}
