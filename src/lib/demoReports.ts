import { type VpicResult } from './decode';

/**
 * Offline snapshots of real NHTSA vPIC responses, captured for demo fallback
 * when the live API is unreachable. Never used to replace a successful live decode.
 */
export const DEMO_VPIC_RESULTS: Record<string, VpicResult> = {
  '1HGCM82633A004352': {
    Make: 'HONDA',
    Model: 'Accord',
    ModelYear: '2003',
    Series: '',
    Trim: 'EX-V6',
    BodyClass: 'Coupe',
    DriveType: '',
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
    GVWR: 'Class 1C: 4,001 - 5,000 lb (1,814 - 2,268 kg)',
    ABS: '',
    ESC: '',
    AirBagLocFront: '1st Row (Driver and Passenger)',
    SeatBeltsAll: 'Manual',
    ErrorCode: '0',
    ErrorText: '0 - VIN decoded clean. Check Digit (9th position) is correct',
  },
  '2T1BURHE0JC123456': {
    Make: 'TOYOTA',
    Model: 'Corolla',
    ModelYear: '2018',
    Series: 'ZRE172L',
    Trim: 'L/LE/SE/XLE/XSE',
    BodyClass: 'Sedan/Saloon',
    DriveType: '4x2',
    EngineCylinders: '4',
    DisplacementL: '1.8',
    EngineHP: '132',
    FuelTypePrimary: 'Gasoline',
    TransmissionStyle: '',
    Doors: '4',
    Manufacturer: 'TOYOTA MOTOR MANUFACTURING CANADA',
    PlantCity: 'CAMBRIDGE',
    PlantCountry: 'CANADA',
    VehicleType: 'PASSENGER CAR',
    GVWR: 'Class 1B: 3,001 - 4,000 lb (1,360 - 1,814 kg)',
    ABS: 'Standard',
    ESC: 'Standard',
    AirBagLocFront: '1st Row (Driver and Passenger)',
    SeatBeltsAll: 'Manual',
    ErrorCode: '1',
    ErrorText: '1 - Check Digit (9th position) does not calculate properly',
  },
};

export const DEMO_VINS = Object.keys(DEMO_VPIC_RESULTS);

export function hasDemoReport(vin: string): boolean {
  return Boolean(DEMO_VPIC_RESULTS[vin]);
}
