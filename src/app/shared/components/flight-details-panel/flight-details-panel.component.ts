import { CommonModule, DatePipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Flight } from '../../../core/models/flight.model';

@Component({
  selector: 'app-flight-details-panel',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './flight-details-panel.component.html',
  styleUrls: ['./flight-details-panel.component.css']
})
export class FlightDetailsPanelComponent {
  @Input() flight: Flight | null = null;
}
