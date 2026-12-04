import { useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
  useMapEvents,
  useMap,
} from 'react-leaflet';

import type { EventFeature } from '../types/event';

interface EventMapProps {
  events: EventFeature[];
  selectedEventId: string | null;
  onSelectEvent: (eventId: string) => void;
  onBoundsChange: (bounds: {
    west: number;
    south: number;
    east: number;
    north: number;
  }) => void;
}

function MapBoundsWatcher({
  onBoundsChange,
}: {
  onBoundsChange: EventMapProps['onBoundsChange'];
}) {
  const map = useMapEvents({
    moveend: () => {
      const bounds = map.getBounds();

      onBoundsChange({
        west: bounds.getWest(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        north: bounds.getNorth(),
      });
    },
  });

  useEffect(() => {
    const bounds = map.getBounds();

    onBoundsChange({
      west: bounds.getWest(),
      south: bounds.getSouth(),
      east: bounds.getEast(),
      north: bounds.getNorth(),
    });
  }, [map, onBoundsChange]);

  return null;
}

function SelectedEventWatcher({
  events,
  selectedEventId,
}: {
  events: EventFeature[];
  selectedEventId: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedEventId) {
      return;
    }

    const selectedEvent = events.find(
      (event) => event.id === selectedEventId,
    );

    if (!selectedEvent) {
      return;
    }

    const [longitude, latitude] =
      selectedEvent.geometry.coordinates;

    map.flyTo(
      [latitude, longitude],
      Math.max(map.getZoom(), 13),
      { duration: 0.8 },
    );
  }, [selectedEventId, events, map]);

  return null;
}

export function EventMap({
  events,
  selectedEventId,
  onSelectEvent,
  onBoundsChange,
}: EventMapProps) {
  return (
    <MapContainer
      center={[55.751244, 37.618423]}
      zoom={11}
      className="event-map"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapBoundsWatcher onBoundsChange={onBoundsChange} />

      <SelectedEventWatcher
        events={events}
        selectedEventId={selectedEventId}
      />

      {events.map((event) => {
        const [longitude, latitude] = event.geometry.coordinates;

        const selected = event.id === selectedEventId;

        return (
          <CircleMarker
            key={event.id}
            center={[latitude, longitude]}
            radius={selected ? 10 : 7}
            pathOptions={{
              color: selected ? '#ffffff' : '#1d4ed8',
              fillColor: selected ? '#f97316' : '#3b82f6',
              fillOpacity: 0.9,
              weight: selected ? 3 : 2,
            }}
            eventHandlers={{
              click: () => onSelectEvent(event.id),
            }}
          >
            <Popup>
              <strong>{event.properties.title}</strong>
              <br />
              {event.properties.venue.name}
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
