import type { Event } from '../types/event';

interface EventCardProps {
  event: Event;
}

function EventCard({ event }: EventCardProps) {
  const category = event.category.toLowerCase();

  const imageClass = category.includes('workshop')
    ? 'workshop-image'
    : `${category}-image`;

  return (
    <article className="event-card">
      <div className={`event-image ${imageClass}`}>
        <span className="ticket-icon">🎟️</span>
        <span className="event-category">{event.category}</span>
      </div>

      <div className="event-info">
        <p className="event-date">{event.date} · {event.time}</p>
        <h3>{event.title}</h3>
        <p className="venue">{event.venue}, {event.city}</p>
        <p>{event.description}</p>

        <div className="event-price">
          <strong>LKR {event.price}</strong>
        </div>
      </div>
    </article>
  );
}

export default EventCard;