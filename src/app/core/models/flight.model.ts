export type FlightStatus = 'Active' | 'Delayed' | 'Arrived';

export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export interface GeoPosition {
  lat: number;
  lng: number;
}

export interface Flight {
  id: string;
  flightNumber: string;
  callsign: string;
  aircraftType: string;
  origin: Airport;
  destination: Airport;
  status: FlightStatus;
  estimatedDepartureTime: string;
  estimatedArrivalTime: string;
  currentPosition: GeoPosition;
}

export interface FlightFilter {
  callsign: string;
  status: FlightStatus | 'All';
  origin: string;
  destination: string;
}

export interface FlightKpis {
  total: number;
  active: number;
  delayed: number;
  arrived: number;
}
