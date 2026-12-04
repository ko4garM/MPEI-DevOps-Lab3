import type { EventFeature } from '../types/event';

interface EventCardProps {
  event: EventFeature;
  selected: boolean;
  onClick: () => void;
}

export function EventCard({
  event,
  selected,
  onClick,
}: EventCardProps) {
  const properties = event.properties;

  const eventDate = new Date(properties.starts_at);

  const formattedDate = eventDate.toLocaleString('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  });

  const address =
    properties.venue.formatted_address ??
    properties.venue.name;

  const price =
    properties.price_rub === null
      ? 'Цена не указана'
      : properties.price_rub === 0
        ? 'Бесплатно'
        : `${properties.price_rub.toLocaleString('ru-RU')} ₽`;

  return (
    <button
      className={`event-card ${selected ? 'event-card-selected' : ''}`}
      onClick={onClick}
      type="button"
    >
      <div className="event-card-date">{formattedDate}</div>

      <h3 className="event-card-title">
        {properties.title}
      </h3>

      <p className="event-card-address">
        {address}
      </p>

      <div className="event-card-footer">
        <span>{price}</span>
        <span>{properties.age_rating ?? 0}+</span>
      </div>
    </button>
  );
}
