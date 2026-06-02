import { Airport, Flight } from '../models/flight.model';

const DEL: Airport = { code: 'DEL', name: 'Indira Gandhi International Airport', city: 'Delhi', country: 'India', lat: 28.5562, lng: 77.1 };
const BOM: Airport = { code: 'BOM', name: 'Chhatrapati Shivaji Maharaj International Airport', city: 'Mumbai', country: 'India', lat: 19.0896, lng: 72.8656 };
const BLR: Airport = { code: 'BLR', name: 'Kempegowda International Airport', city: 'Bengaluru', country: 'India', lat: 13.1986, lng: 77.7066 };
const MAA: Airport = { code: 'MAA', name: 'Chennai International Airport', city: 'Chennai', country: 'India', lat: 12.9941, lng: 80.1709 };
const HYD: Airport = { code: 'HYD', name: 'Rajiv Gandhi International Airport', city: 'Hyderabad', country: 'India', lat: 17.2403, lng: 78.4294 };
const CCU: Airport = { code: 'CCU', name: 'Netaji Subhas Chandra Bose International Airport', city: 'Kolkata', country: 'India', lat: 22.6547, lng: 88.4467 };
const DXB: Airport = { code: 'DXB', name: 'Dubai International Airport', city: 'Dubai', country: 'UAE', lat: 25.2532, lng: 55.3657 };
const SIN: Airport = { code: 'SIN', name: 'Singapore Changi Airport', city: 'Singapore', country: 'Singapore', lat: 1.3644, lng: 103.9915 };
const LHR: Airport = { code: 'LHR', name: 'London Heathrow Airport', city: 'London', country: 'United Kingdom', lat: 51.47, lng: -0.4543 };
const JFK: Airport = { code: 'JFK', name: 'John F. Kennedy International Airport', city: 'New York', country: 'USA', lat: 40.6413, lng: -73.7781 };
const FRA: Airport = { code: 'FRA', name: 'Frankfurt Airport', city: 'Frankfurt', country: 'Germany', lat: 50.0379, lng: 8.5622 };
const CDG: Airport = { code: 'CDG', name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France', lat: 49.0097, lng: 2.5479 };
const NRT: Airport = { code: 'NRT', name: 'Narita International Airport', city: 'Tokyo', country: 'Japan', lat: 35.772, lng: 140.3929 };
const HKG: Airport = { code: 'HKG', name: 'Hong Kong International Airport', city: 'Hong Kong', country: 'Hong Kong', lat: 22.308, lng: 113.9185 };
const DOH: Airport = { code: 'DOH', name: 'Hamad International Airport', city: 'Doha', country: 'Qatar', lat: 25.2731, lng: 51.6081 };

const SFO_AIRPORT: Airport = { code: 'SFO', name: 'San Francisco International Airport', city: 'San Francisco', country: 'USA', lat: 37.6213, lng: -122.379 };
const SYD_AIRPORT: Airport = { code: 'SYD', name: 'Sydney Kingsford Smith Airport', city: 'Sydney', country: 'Australia', lat: -33.9399, lng: 151.1753 };
const IST_AIRPORT: Airport = { code: 'IST', name: 'Istanbul Airport', city: 'Istanbul', country: 'Turkey', lat: 41.2753, lng: 28.7519 };
const AUH_AIRPORT: Airport = { code: 'AUH', name: 'Zayed International Airport', city: 'Abu Dhabi', country: 'UAE', lat: 24.433, lng: 54.6511 };

export const MOCK_FLIGHTS: Flight[] = [
  {
    id: 'flt-001',
    flightNumber: 'AI 101',
    callsign: 'AIC101',
    aircraftType: 'Boeing 777-300ER',
    origin: DEL,
    destination: JFK,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T02:20:00+05:30',
    estimatedArrivalTime: '2026-06-02T14:35:00-04:00',
    currentPosition: { lat: 45.1, lng: 32.4 }
  },
  {
    id: 'flt-002',
    flightNumber: 'EK 507',
    callsign: 'UAE507',
    aircraftType: 'Airbus A380-800',
    origin: BOM,
    destination: DXB,
    status: 'Delayed',
    estimatedDepartureTime: '2026-06-02T15:25:00+05:30',
    estimatedArrivalTime: '2026-06-02T17:10:00+04:00',
    currentPosition: { lat: 21.6, lng: 65.5 }
  },
  {
    id: 'flt-003',
    flightNumber: '6E 215',
    callsign: 'IGO215',
    aircraftType: 'Airbus A320neo',
    origin: DEL,
    destination: BLR,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T09:30:00+05:30',
    estimatedArrivalTime: '2026-06-02T12:15:00+05:30',
    currentPosition: { lat: 22.3, lng: 77.1 }
  },
  {
    id: 'flt-004',
    flightNumber: 'UK 822',
    callsign: 'VTI822',
    aircraftType: 'Airbus A321neo',
    origin: MAA,
    destination: DEL,
    status: 'Arrived',
    estimatedDepartureTime: '2026-06-02T06:45:00+05:30',
    estimatedArrivalTime: '2026-06-02T09:30:00+05:30',
    currentPosition: { lat: 28.5562, lng: 77.1 }
  },
  {
    id: 'flt-005',
    flightNumber: 'SQ 423',
    callsign: 'SIA423',
    aircraftType: 'Airbus A350-900',
    origin: BOM,
    destination: SIN,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T23:35:00+05:30',
    estimatedArrivalTime: '2026-06-03T07:40:00+08:00',
    currentPosition: { lat: 8.4, lng: 88.1 }
  },
  {
    id: 'flt-006',
    flightNumber: 'BA 138',
    callsign: 'BAW138',
    aircraftType: 'Boeing 787-9 Dreamliner',
    origin: BOM,
    destination: LHR,
    status: 'Delayed',
    estimatedDepartureTime: '2026-06-02T13:05:00+05:30',
    estimatedArrivalTime: '2026-06-02T18:20:00+01:00',
    currentPosition: { lat: 35.7, lng: 34.2 }
  },
  {
    id: 'flt-007',
    flightNumber: 'LH 757',
    callsign: 'DLH757',
    aircraftType: 'Boeing 747-8',
    origin: BOM,
    destination: FRA,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T02:45:00+05:30',
    estimatedArrivalTime: '2026-06-02T08:20:00+02:00',
    currentPosition: { lat: 42.2, lng: 28.6 }
  },
  {
    id: 'flt-008',
    flightNumber: 'AF 225',
    callsign: 'AFR225',
    aircraftType: 'Boeing 777-200LR',
    origin: DEL,
    destination: CDG,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T00:35:00+05:30',
    estimatedArrivalTime: '2026-06-02T06:15:00+02:00',
    currentPosition: { lat: 43.8, lng: 27.2 }
  },
  {
    id: 'flt-009',
    flightNumber: 'QR 571',
    callsign: 'QTR571',
    aircraftType: 'Boeing 787-8 Dreamliner',
    origin: DEL,
    destination: DOH,
    status: 'Arrived',
    estimatedDepartureTime: '2026-06-02T03:25:00+05:30',
    estimatedArrivalTime: '2026-06-02T05:00:00+03:00',
    currentPosition: { lat: 25.2731, lng: 51.6081 }
  },
  {
    id: 'flt-010',
    flightNumber: 'CX 694',
    callsign: 'CPA694',
    aircraftType: 'Airbus A330-300',
    origin: DEL,
    destination: HKG,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T01:25:00+05:30',
    estimatedArrivalTime: '2026-06-02T09:05:00+08:00',
    currentPosition: { lat: 23.5, lng: 96.8 }
  },
  {
    id: 'flt-011',
    flightNumber: 'JL 740',
    callsign: 'JAL740',
    aircraftType: 'Boeing 787-9 Dreamliner',
    origin: DEL,
    destination: NRT,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T19:05:00+05:30',
    estimatedArrivalTime: '2026-06-03T07:30:00+09:00',
    currentPosition: { lat: 29.3, lng: 102.5 }
  },
  {
    id: 'flt-012',
    flightNumber: 'AI 342',
    callsign: 'AIC342',
    aircraftType: 'Boeing 787-8 Dreamliner',
    origin: MAA,
    destination: SIN,
    status: 'Delayed',
    estimatedDepartureTime: '2026-06-02T10:10:00+05:30',
    estimatedArrivalTime: '2026-06-02T17:05:00+08:00',
    currentPosition: { lat: 8.9, lng: 94.3 }
  },
  {
    id: 'flt-013',
    flightNumber: '6E 6215',
    callsign: 'IGO6215',
    aircraftType: 'Airbus A321neo',
    origin: HYD,
    destination: CCU,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T12:10:00+05:30',
    estimatedArrivalTime: '2026-06-02T14:15:00+05:30',
    currentPosition: { lat: 19.8, lng: 83.4 }
  },
  {
    id: 'flt-014',
    flightNumber: 'UK 876',
    callsign: 'VTI876',
    aircraftType: 'Airbus A320neo',
    origin: HYD,
    destination: DEL,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T17:25:00+05:30',
    estimatedArrivalTime: '2026-06-02T19:35:00+05:30',
    currentPosition: { lat: 21.9, lng: 77.9 }
  },
  {
    id: 'flt-015',
    flightNumber: 'I5 1562',
    callsign: 'IAD1562',
    aircraftType: 'Airbus A320ceo',
    origin: BLR,
    destination: BOM,
    status: 'Arrived',
    estimatedDepartureTime: '2026-06-02T07:10:00+05:30',
    estimatedArrivalTime: '2026-06-02T08:55:00+05:30',
    currentPosition: { lat: 19.0896, lng: 72.8656 }
  },
  {
    id: 'flt-016',
    flightNumber: 'AI 173',
    callsign: 'AIC173',
    aircraftType: 'Boeing 777-300ER',
    origin: DEL,
    destination: SFO_AIRPORT,
    status: 'Delayed',
    estimatedDepartureTime: '2026-06-02T04:00:00+05:30',
    estimatedArrivalTime: '2026-06-02T07:10:00-07:00',
    currentPosition: { lat: 55.2, lng: 95.7 }
  },
  {
    id: 'flt-017',
    flightNumber: 'QF 68',
    callsign: 'QFA68',
    aircraftType: 'Airbus A330-200',
    origin: BLR,
    destination: SYD_AIRPORT,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T18:45:00+05:30',
    estimatedArrivalTime: '2026-06-03T10:25:00+10:00',
    currentPosition: { lat: -10.5, lng: 109.2 }
  },
  {
    id: 'flt-018',
    flightNumber: 'TK 721',
    callsign: 'THY721',
    aircraftType: 'Airbus A330-300',
    origin: BOM,
    destination: IST_AIRPORT,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T06:40:00+05:30',
    estimatedArrivalTime: '2026-06-02T10:55:00+03:00',
    currentPosition: { lat: 35.3, lng: 51.1 }
  },
  {
    id: 'flt-019',
    flightNumber: 'EY 203',
    callsign: 'ETD203',
    aircraftType: 'Boeing 787-10 Dreamliner',
    origin: BOM,
    destination: AUH_AIRPORT,
    status: 'Delayed',
    estimatedDepartureTime: '2026-06-02T13:50:00+05:30',
    estimatedArrivalTime: '2026-06-02T15:25:00+04:00',
    currentPosition: { lat: 23.8, lng: 58.3 }
  },
  {
    id: 'flt-020',
    flightNumber: '6E 987',
    callsign: 'IGO987',
    aircraftType: 'Airbus A320neo',
    origin: CCU,
    destination: MAA,
    status: 'Active',
    estimatedDepartureTime: '2026-06-02T21:15:00+05:30',
    estimatedArrivalTime: '2026-06-02T23:45:00+05:30',
    currentPosition: { lat: 18.0, lng: 84.0 }
  }
];

