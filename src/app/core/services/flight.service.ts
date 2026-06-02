import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, of } from 'rxjs';
import { MOCK_FLIGHTS } from '../data/mock-flights';
import { Flight, FlightFilter, FlightKpis } from '../models/flight.model';

@Injectable({ providedIn: 'root' })
export class FlightService {
  private readonly flightsSubject = new BehaviorSubject<Flight[]>(MOCK_FLIGHTS);

  getFlights(): Observable<Flight[]> {
    return this.flightsSubject.asObservable();
  }

  getStatusOptions(): Observable<string[]> {
    return of(['All', 'Active', 'Delayed', 'Arrived']);
  }

  getOriginAirports(): Observable<string[]> {
    return this.getFlights().pipe(
      map((flights) => this.getUniqueSortedCodes(flights.map((flight) => flight.origin.code)))
    );
  }

  getDestinationAirports(): Observable<string[]> {
    return this.getFlights().pipe(
      map((flights) => this.getUniqueSortedCodes(flights.map((flight) => flight.destination.code)))
    );
  }

  getKpis(): Observable<FlightKpis> {
    return this.getFlights().pipe(
      map((flights) => ({
        total: flights.length,
        active: flights.filter((flight) => flight.status === 'Active').length,
        delayed: flights.filter((flight) => flight.status === 'Delayed').length,
        arrived: flights.filter((flight) => flight.status === 'Arrived').length
      }))
    );
  }

  filterFlights(flights: Flight[], filters: FlightFilter): Flight[] {
    const callsign = filters.callsign.trim().toLowerCase();

    return flights.filter((flight) => {
      const matchesCallsign = !callsign || flight.callsign.toLowerCase().includes(callsign);
      const matchesStatus = filters.status === 'All' || flight.status === filters.status;
      const matchesOrigin = !filters.origin || flight.origin.code === filters.origin;
      const matchesDestination = !filters.destination || flight.destination.code === filters.destination;

      return matchesCallsign && matchesStatus && matchesOrigin && matchesDestination;
    });
  }

  private getUniqueSortedCodes(codes: string[]): string[] {
    return Array.from(new Set(codes)).sort((a, b) => a.localeCompare(b));
  }
}
