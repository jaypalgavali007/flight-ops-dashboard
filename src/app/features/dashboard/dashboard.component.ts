import { AsyncPipe, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, debounceTime, map, shareReplay, startWith } from 'rxjs';
import { FlightService } from '../../core/services/flight.service';
import { Flight, FlightFilter, FlightStatus } from '../../core/models/flight.model';
import { FlightMapComponent } from '../../shared/components/flight-map/flight-map.component';
import { FlightDetailsPanelComponent } from '../../shared/components/flight-details-panel/flight-details-panel.component';
import { KpiCardComponent } from '../../shared/components/kpi-card/kpi-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    AsyncPipe,
    CommonModule,
    FlightDetailsPanelComponent,
    FlightMapComponent,
    KpiCardComponent,
    ReactiveFormsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  readonly filterForm = this.fb.nonNullable.group({
    callsign: [''],
    status: ['All' as FlightStatus | 'All'],
    origin: [''],
    destination: ['']
  });

  readonly flights$ = this.flightService.getFlights().pipe(shareReplay(1));
  readonly kpis$ = this.flightService.getKpis();
  readonly statusOptions$ = this.flightService.getStatusOptions();
  readonly originAirports$ = this.flightService.getOriginAirports();
  readonly destinationAirports$ = this.flightService.getDestinationAirports();

  readonly filters$ = this.filterForm.valueChanges.pipe(
    startWith(this.filterForm.getRawValue()),
    debounceTime(160),
    map((filters) => filters as FlightFilter)
  );

  readonly filteredFlights$ = combineLatest([this.flights$, this.filters$]).pipe(
    map(([flights, filters]) => this.flightService.filterFlights(flights, filters)),
    shareReplay(1)
  );

  selectedFlight: Flight | null = null;

  constructor(private readonly fb: FormBuilder, private readonly flightService: FlightService) {}

  selectFlight(flight: Flight): void {
    this.selectedFlight = flight;
  }

  trackFlight(_: number, flight: Flight): string {
    return flight.id;
  }

  clearFilters(): void {
    this.filterForm.reset({ callsign: '', status: 'All', origin: '', destination: '' });
    this.selectedFlight = null;
  }
}
