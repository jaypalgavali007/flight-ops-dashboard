import { TestBed } from '@angular/core/testing';
import { take } from 'rxjs';
import { FlightService } from './flight.service';

describe('FlightService', () => {
  let service: FlightService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FlightService);
  });

  it('should calculate operational KPIs from mock flights', (done) => {
    service.getKpis().pipe(take(1)).subscribe((kpis) => {
      expect(kpis.total).toBe(20);
      expect(kpis.active).toBeGreaterThan(0);
      expect(kpis.delayed).toBeGreaterThan(0);
      expect(kpis.arrived).toBeGreaterThan(0);
      done();
    });
  });

  it('should filter flights by callsign and status', (done) => {
    service.getFlights().pipe(take(1)).subscribe((flights) => {
      const filtered = service.filterFlights(flights, {
        callsign: 'AIC',
        status: 'Active',
        origin: '',
        destination: ''
      });

      expect(filtered.length).toBeGreaterThan(0);
      expect(filtered.every((flight) => flight.callsign.includes('AIC') && flight.status === 'Active')).toBeTrue();
      done();
    });
  });
});
