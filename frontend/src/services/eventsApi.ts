
import type { EventsGeoJSON } from '../types/event';

export async function fetchEvents(
  bounds: {
    west: number;
    south: number;
    east: number;
    north: number;
  }
): Promise<EventsGeoJSON> {
  const params = new URLSearchParams({
    bbox: [
      bounds.west,
      bounds.south,
      bounds.east,
      bounds.north,
    ].join(','),
    limit: '1000',
  });

  const response = await fetch(
    `/api/v1/events/geojson?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error(`Ошибка загрузки событий: ${response.status}`);
  }

  return response.json() as Promise<EventsGeoJSON>;
}
