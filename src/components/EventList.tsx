import type { Event } from '../types/event';
import EventCard from './EventCard';

interface EventListProps {
  events: Event[];
}

function EventList({ events }: EventListProps) {
  return (
    <section className="event-list">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </section>
  );
}

export default EventList;