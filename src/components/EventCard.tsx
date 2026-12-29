import type { Event } from '../types/event';

interface EventCardProps {
  event: Event;
}

function EventCard({ event }: EventCardProps) {
  return (
    <article className="event-card">
      <img src={event.image} alt={event.title} />

      <div className="event-card-content">
        <h2>{event.title}</h2>
        <p>{event.description}</p>
        <p>{event.date}</p>
        <p>{event.venue}, {event.city}</p>
        <p>{event.category}</p>
        <p>Price: LKR {event.price}</p>
      </div>
    </article>
  );
}

export default EventCard;