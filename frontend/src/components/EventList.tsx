import type { EventFeature } from '../types/event';
import { EventCard } from './EventCard';

interface EventListProps {
  events: EventFeature[];
  selectedEventId: string | null;
  onSelectEvent: (eventId: string) => void;
}

export function EventList({
  events,
  selectedEventId,
  onSelectEvent,
}: EventListProps) {
  return (
    <section className="event-list">
      <div className="event-list-header">
        <h2>События рядом</h2>
        <span className="event-list-count">
          {events.length}
        </span>
      </div>

      {events.length === 0 ? (
        <div className="event-list-empty">
          В этой области событий не найдено.
          Попробуйте изменить масштаб или переместить карту.
        </div>
      ) : (
        <div className="event-list-items">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              selected={event.id === selectedEventId}
              onClick={() => onSelectEvent(event.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
