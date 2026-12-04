import { useCallback, useEffect, useState } from 'react';
import './App.css';
import { EventList } from './components/EventList';
import { EventMap } from './components/EventMap';
import { fetchEvents } from './services/eventsApi';

import type { EventFeature } from './types/event';

interface MapBounds {
  west: number;
  south: number;
  east: number;
  north: number;
}

function App() {
  const [events, setEvents] = useState<EventFeature[]>([]);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [bounds, setBounds] = useState<MapBounds | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleBoundsChange = useCallback((newBounds: MapBounds) => {
    setBounds(newBounds);
  }, []);

  useEffect(() => {
    if (!bounds) {
      return;
    }

    let cancelled = false;

    setLoading(true);
    setError(null);

    fetchEvents(bounds)
      .then((data) => {
        if (!cancelled) {
          setEvents(data.features);

          setSelectedEventId((currentId) => {
            if (data.features.some((event) => event.id === currentId)) {
              return currentId;
            }

            return null;
          });
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Не удалось загрузить события',
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [bounds]);

  return (
    <main className="app">
      <header className="app-header">
        <h1>Карта событий Москвы</h1>
        <p>Находите интересные мероприятия на карте города</p>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <div className="sidebar-status">
            {loading && <span>Загрузка событий...</span>}

            {error && <span className="error-message">{error}</span>}

            {!loading && !error && (
              <span>Найдено событий: {events.length}</span>
            )}
          </div>

          <EventList
            events={events}
            selectedEventId={selectedEventId}
            onSelectEvent={setSelectedEventId}
          />
        </aside>

        <section className="map-container">
          <EventMap
            events={events}
            selectedEventId={selectedEventId}
            onSelectEvent={setSelectedEventId}
            onBoundsChange={handleBoundsChange}
          />
        </section>
      </div>
    </main>
  );
}

export default App;
