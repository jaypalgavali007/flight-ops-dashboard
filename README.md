# Flight Tracking & Operations Dashboard

A responsive Angular 16+ assessment project for aviation operations teams. The dashboard uses Leaflet maps, mocked flight data, reactive filters, RxJS services, reusable components, and routing.

## Features

- Interactive Leaflet map with 20 mocked flights
- Flight markers with popup information: flight number, callsign, origin, destination, and status
- Route visualization when a flight is selected
- Origin-to-destination polyline with current-position route highlight
- Map auto-centering and bounds fitting for the selected flight
- Flight details panel with aircraft, route, status, ETD, and ETA
- KPI cards for total, active, delayed, and arrived flights
- Reactive search and filters for callsign, status, origin, and destination
- Responsive dashboard layout for desktop and tablet screens
- Accessible labels, focus states, clear contrast, and keyboard-selectable flight list
- Unit tests for the flight service filtering and KPI logic

## Tech Stack

- Angular 16+
- TypeScript
- Angular Reactive Forms
- Angular Router
- RxJS
- Leaflet Maps
- Mocked TypeScript data, no backend required

## Project Structure

```text
src/app
├── app.component.ts
├── app.routes.ts
├── core
│   ├── data
│   │   └── mock-flights.ts
│   ├── models
│   │   └── flight.model.ts
│   └── services
│       ├── flight.service.ts
│       └── flight.service.spec.ts
├── features
│   └── dashboard
│       ├── dashboard.component.css
│       ├── dashboard.component.html
│       └── dashboard.component.ts
└── shared
    └── components
        ├── flight-details-panel
        ├── flight-map
        └── kpi-card
```

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Run locally

```bash
npm start
```

Open the local URL shown by Angular CLI, usually:

```text
http://localhost:4200
```

### 3. Run tests

```bash
npm test
```

### 4. Build production bundle

```bash
npm run build
```

The production output will be generated in:

```text
dist/flight-ops-dashboard
```

## How to Use

1. Open the dashboard.
2. Review KPI cards at the top for total, active, delayed, and arrived flights.
3. Use the callsign search box to search flights such as `AIC101`, `IGO215`, or `BAW138`.
4. Use the status, origin, and destination dropdowns to narrow results.
5. Select a flight marker on the map or a flight from the list.
6. The selected flight route is highlighted and the details panel updates.

## Assessment Requirement Mapping

| Requirement | Implementation |
|---|---|
| Angular 16+ | Angular 16 dependencies and standalone components |
| Leaflet map | `FlightMapComponent` initializes Leaflet map and tile layer |
| 15-20 mocked flights | `MOCK_FLIGHTS` includes 20 flights |
| Marker popup details | Marker popup shows flight number, callsign, route, status |
| Route visualization | Selected flight draws route polylines and airport markers |
| Details panel | `FlightDetailsPanelComponent` displays selected flight details |
| KPI cards | `KpiCardComponent` displays operational metrics |
| Search and filters | Reactive form in `DashboardComponent` |
| Routing | `app.routes.ts` defines dashboard route |
| Services and RxJS | `FlightService` exposes observables and filtering logic |
| Responsive UI | CSS grid layout adapts for desktop and tablet screens |
| Accessibility | Labels, aria attributes, focus states, keyboard-selectable list |

## Suggested Screenshots for Submission

Capture these screens after running the app:

1. Full dashboard with KPI cards and map.
2. Selected flight showing highlighted route and details panel.
3. Filtered view after searching by callsign or status.
4. Tablet-width responsive layout.

## Design Summary

The dashboard is designed as a control-room interface where the map is the primary focus. KPI cards provide immediate operational context, while the left side panel contains search, filtering, selected-flight details, and a compact results list. This keeps the user's attention on flight movement and exceptions, especially delayed flights.

