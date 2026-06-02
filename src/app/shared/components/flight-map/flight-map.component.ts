import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges
} from '@angular/core';
import * as L from 'leaflet';
import { Flight } from '../../../core/models/flight.model';

@Component({
  selector: 'app-flight-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './flight-map.component.html',
  styleUrls: ['./flight-map.component.css']
})
export class FlightMapComponent implements AfterViewInit, OnChanges, OnDestroy {
  @Input() flights: Flight[] = [];
  @Input() selectedFlight: Flight | null = null;
  @Output() flightSelected = new EventEmitter<Flight>();

  private map: L.Map | null = null;
  private markersLayer = L.layerGroup();
  private routeLayer: L.LayerGroup = L.layerGroup();
  private airportLayer: L.LayerGroup = L.layerGroup();

  ngAfterViewInit(): void {
    this.map = L.map('flight-map', {
      center: [22.5, 78.9],
      zoom: 4,
      zoomControl: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(this.map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 12
    }).addTo(this.map);

    this.markersLayer.addTo(this.map);
    this.routeLayer.addTo(this.map);
    this.airportLayer.addTo(this.map);

    this.renderMarkers();
    this.renderSelectedRoute();

    setTimeout(() => this.map?.invalidateSize(), 250);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.map) {
      return;
    }

    if (changes['flights']) {
      this.renderMarkers();
    }

    if (changes['selectedFlight']) {
      this.renderMarkers();
      this.renderSelectedRoute();
    }
  }

  ngOnDestroy(): void {
    this.map?.remove();
  }

  private renderMarkers(): void {
    this.markersLayer.clearLayers();

    this.flights.forEach((flight) => {
      const marker = L.marker([flight.currentPosition.lat, flight.currentPosition.lng], {
        icon: this.createFlightIcon(flight)
      });

      marker.bindPopup(this.getPopupTemplate(flight));
      marker.on('click', () => this.flightSelected.emit(flight));
      marker.addTo(this.markersLayer);
    });
  }

  private renderSelectedRoute(): void {
    this.routeLayer.clearLayers();
    this.airportLayer.clearLayers();

    if (!this.selectedFlight || !this.map) {
      return;
    }

    const { origin, destination, currentPosition } = this.selectedFlight;
    const originLatLng: L.LatLngExpression = [origin.lat, origin.lng];
    const destinationLatLng: L.LatLngExpression = [destination.lat, destination.lng];
    const currentLatLng: L.LatLngExpression = [currentPosition.lat, currentPosition.lng];

    L.polyline([originLatLng, currentLatLng, destinationLatLng], {
      color: '#38bdf8',
      dashArray: '8, 10',
      lineCap: 'round',
      opacity: 0.95,
      weight: 4
    }).addTo(this.routeLayer);

    L.polyline([originLatLng, destinationLatLng], {
      color: '#0f172a',
      opacity: 0.28,
      weight: 2
    }).addTo(this.routeLayer);

    [origin, destination].forEach((airport) => {
      L.circleMarker([airport.lat, airport.lng], {
        color: '#0f172a',
        fillColor: '#ffffff',
        fillOpacity: 1,
        radius: 7,
        weight: 3
      })
        .bindTooltip(`${airport.code} - ${airport.city}`)
        .addTo(this.airportLayer);
    });

    const bounds = L.latLngBounds([originLatLng, currentLatLng, destinationLatLng]);
    this.map.fitBounds(bounds, { padding: [40, 40], maxZoom: 5 });
  }

  private createFlightIcon(flight: Flight): L.DivIcon {
    const statusClass = flight.status.toLowerCase();
    const selectedClass = this.selectedFlight?.id === flight.id ? 'is-selected' : '';

    return L.divIcon({
      className: 'flight-marker-shell',
      html: `<span class="flight-marker ${statusClass} ${selectedClass}" aria-hidden="true">✈</span>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });
  }

  private getPopupTemplate(flight: Flight): string {
    return `
      <div class="flight-popup">
        <strong>${flight.flightNumber}</strong>
        <span>${flight.callsign}</span>
        <p>${flight.origin.code} → ${flight.destination.code}</p>
        <em>${flight.status}</em>
      </div>
    `;
  }
}
