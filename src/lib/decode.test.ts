import { describe, expect, it } from 'vitest';
import {
  buildOriginRows,
  buildSafetyRows,
  buildSpecRows,
  cleanField,
  engineSummary,
  isUsableReport,
  mapVpicResult,
  reportSubtitle,
  reportTitle,
  type VpicResult,
} from './decode';

const FULL_RESULT: VpicResult = {
  Make: 'HONDA',
  Model: 'Accord',
  ModelYear: '2003',
  Series: '',
  Trim: 'EX-V6',
  BodyClass: 'Coupe',
  DriveType: '4x2',
  EngineCylinders: '6',
  DisplacementL: '2.998832712',
  EngineHP: '240',
  FuelTypePrimary: 'Gasoline',
  TransmissionStyle: 'Automatic',
  Doors: '2',
  Manufacturer: 'AMERICAN HONDA MOTOR CO., INC.',
  PlantCity: 'MARYSVILLE',
  PlantCountry: 'UNITED STATES (USA)',
  VehicleType: 'PASSENGER CAR',
  GVWR: 'Class 1C',
  ABS: 'Yes',
  ESC: 'No',
  AirBagLocFront: '1st Row (Driver and Passenger)',
  SeatBeltsAll: 'Manual',
  ErrorCode: '0',
  ErrorText: 'VIN decoded clean',
};

const report = mapVpicResult('1HGCM82633A004352', FULL_RESULT);

describe('cleanField', () => {
  it('treats blank and placeholder values as empty', () => {
    expect(cleanField('  ')).toBe('');
    expect(cleanField('Not Applicable')).toBe('');
    expect(cleanField('not available')).toBe('');
    expect(cleanField('Unknown')).toBe('');
    expect(cleanField(null)).toBe('');
    expect(cleanField(undefined)).toBe('');
  });

  it('keeps real values trimmed', () => {
    expect(cleanField('  HONDA ')).toBe('HONDA');
    expect(cleanField('Yes')).toBe('Yes');
  });
});

describe('mapVpicResult', () => {
  it('maps API fields onto the vehicle report', () => {
    expect(report.vin).toBe('1HGCM82633A004352');
    expect(report.make).toBe('HONDA');
    expect(report.model).toBe('Accord');
    expect(report.year).toBe('2003');
    expect(report.series).toBe('');
    expect(report.trim).toBe('EX-V6');
    expect(report.engineCylinders).toBe('6');
    expect(report.abs).toBe('Yes');
    expect(report.errorCode).toBe('0');
  });
});

describe('isUsableReport', () => {
  it('requires both make and model', () => {
    expect(isUsableReport(report)).toBe(true);
    expect(isUsableReport({ ...report, model: '' })).toBe(false);
    expect(isUsableReport({ ...report, make: '' })).toBe(false);
  });
});

describe('reportTitle & reportSubtitle', () => {
  it('builds a title-cased title', () => {
    expect(reportTitle(report)).toBe('2003 Honda Accord');
    expect(reportTitle({ ...report, make: '', model: '', year: '' })).toBe('Véhicule');
  });

  it('joins only available subtitle parts', () => {
    expect(reportSubtitle(report)).toBe('EX-V6 · Coupe');
    expect(reportSubtitle({ ...report, trim: '', series: '', bodyClass: '' })).toBe('');
  });
});

describe('engineSummary', () => {
  it('combines cylinders, displacement and power', () => {
    expect(engineSummary(report)).toBe('6 cyl. · 3,0 L · 240 ch');
  });

  it('returns an empty string when nothing is provided', () => {
    expect(engineSummary({ ...report, engineCylinders: '', displacementL: '', engineHp: '' })).toBe('');
    expect(engineSummary({ ...report, displacementL: '', engineHp: '' })).toBe('6 cyl.');
  });
});

describe('buildSpecRows', () => {
  it('filters empty fields and translates common values', () => {
    const rows = buildSpecRows(report);
    const labels = rows.map((row) => row.label);
    expect(labels).toContain('Marque');
    expect(labels).toContain('Énergie');
    expect(labels).not.toContain('Série');
    expect(rows.find((row) => row.label === 'Énergie')?.value).toBe('Essence');
    expect(rows.find((row) => row.label === 'Boîte de vitesses')?.value).toBe('Automatique');
    expect(rows.find((row) => row.label === 'Carrosserie')?.value).toBe('Coupé');
    expect(rows.find((row) => row.label === 'Marque')?.value).toBe('Honda');
  });

  it('keeps unknown translations as-is', () => {
    const rows = buildSpecRows({ ...report, fuelType: 'Hydrogène', bodyClass: 'Tricycle' });
    expect(rows.find((row) => row.label === 'Énergie')?.value).toBe('Hydrogène');
    expect(rows.find((row) => row.label === 'Carrosserie')?.value).toBe('Tricycle');
  });
});

describe('buildSafetyRows', () => {
  it('translates yes/no, airbags and seat belts', () => {
    const rows = buildSafetyRows(report);
    expect(rows.find((row) => row.label === 'Freins ABS')?.value).toBe('Oui');
    expect(rows.find((row) => row.label === 'Antipatinage (ESC)')?.value).toBe('Non');
    expect(rows.find((row) => row.label === 'Airbags frontaux')?.value).toBe('1re rangée — conducteur et passager');
    expect(rows.find((row) => row.label === 'Ceintures')?.value).toBe('Manuelles');
  });

  it('handles driver-only, passenger-only and unknown airbag values', () => {
    expect(buildSafetyRows({ ...report, airbags: 'Driver Seat Only' })[2].value).toBe('Conducteur');
    expect(buildSafetyRows({ ...report, airbags: 'Passenger Seat Only' })[2].value).toBe('Passager');
    expect(buildSafetyRows({ ...report, airbags: 'Side Curtain' })[2].value).toBe('Side Curtain');
    const automatic = buildSafetyRows({ ...report, airbags: '', seatBelts: 'Automatic' });
    expect(automatic.find((row) => row.label === 'Ceintures')?.value).toBe('Automatiques');
  });

  it('omits empty rows', () => {
    const rows = buildSafetyRows({ ...report, abs: '', esc: '', airbags: '', seatBelts: '' });
    expect(rows).toEqual([]);
  });
});

describe('buildOriginRows', () => {
  it('includes manufacturer, country and city', () => {
    const rows = buildOriginRows(report);
    expect(rows).toEqual([
      { label: 'Constructeur', value: 'American Honda Motor Co., Inc.' },
      { label: "Pays d'assemblage", value: 'UNITED STATES (USA)' },
      { label: 'Usine', value: 'MARYSVILLE, UNITED STATES (USA)' },
    ]);
  });

  it('omits the city when it is missing or repeats the country', () => {
    const noCity = buildOriginRows({ ...report, plantCity: '' });
    expect(noCity.map((row) => row.label)).toEqual(['Constructeur', "Pays d'assemblage"]);

    const allEmpty = buildOriginRows({ ...report, manufacturer: '', plantCity: '', plantCountry: '' });
    expect(allEmpty).toEqual([]);
  });
});
