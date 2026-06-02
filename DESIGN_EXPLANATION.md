# Brief Design Explanation

## Overview

The Flight Tracking & Operations Dashboard is designed for aviation operations personnel who need to monitor many flights quickly and act on exceptions such as delays. The interface follows an operations-control layout: KPI cards provide a summary at the top, filters and selected-flight details are grouped in a professional side panel, and the Leaflet map remains the primary visual focus.

## Layout and UX Decisions

The dashboard uses a two-column desktop layout. The left column contains operational controls, selected-flight information, and the filtered flight list. The right column contains the map, which is intentionally larger because route monitoring is the main task. On tablet-sized screens, the layout stacks into a single-column flow so the dashboard remains readable and usable without horizontal scrolling.

The KPI cards are placed above the map to give immediate context: total flights, active flights, delayed flights, and arrived flights. This helps operations users understand the current situation before inspecting individual flights.

The search and filter form uses Angular Reactive Forms. Callsign search is useful for fast lookup when an operations user already knows a flight callsign. Status, origin, and destination filters support broader monitoring workflows, such as checking all delayed flights from a specific airport.

## Map Interaction

Leaflet is used to render the interactive map. Each flight is shown as a marker at its mocked current position. Marker color represents status so users can visually identify active, delayed, and arrived flights. Every marker includes a popup with flight number, callsign, origin, destination, and status.

When a flight is selected, the route is highlighted using polylines. One polyline connects origin, current position, and destination to show the operational route path. Another subtle line connects origin and destination to make the full sector visible. Airport markers are shown for the selected route, and the map automatically fits the route bounds so the selected flight becomes the focus.

## Component Architecture

The app uses standalone Angular components for clarity and maintainability:

- `DashboardComponent` owns the page layout, filter form, selected-flight state, and observable composition.
- `FlightMapComponent` owns Leaflet map rendering, flight markers, route polylines, and marker selection events.
- `FlightDetailsPanelComponent` displays the selected flight's operational details.
- `KpiCardComponent` is a reusable card component for dashboard metrics.
- `FlightService` provides mocked flight data, KPIs, airport options, and filtering logic using RxJS observables.

This separation keeps the map logic independent from dashboard filtering and makes the UI easier to extend.

## Accessibility and Responsiveness

The interface includes semantic sections, visible labels, focus styles, aria labels, and a keyboard-selectable flight list. The map is supported by the flight list so users are not forced to rely only on mouse-based map interactions. Responsive CSS grid rules adjust the dashboard for desktop and tablet screens.

## Future Enhancements

The architecture is ready for bonus features such as marker clustering, dark mode, flight playback animation, live API integration, weather overlays, and more detailed unit tests. A backend or real flight API can later replace the mocked data by updating the `FlightService` without changing most UI components.

