
import type { Event } from '../types/event';
import EventCard from './EventCard';

interface EventListProps {
  events: Event[];
}

function EventList({ events }: EventListProps) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </section>
  );
}

export default EventList;
