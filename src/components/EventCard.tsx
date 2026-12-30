
import { Link } from 'react-router-dom';
import type { Event } from '../types/event';

interface EventCardProps {
  event: Event;
}

function EventCard({ event }: EventCardProps) {
  const category = event.category.toLowerCase();

  const imageClass = category.includes('workshop')
    ? 'bg-workshop text-amber-800'
    : category.includes('music')
      ? 'bg-music text-indigo-800'
      : category.includes('business')
        ? 'bg-business text-slate-700'
        : category.includes('food')
          ? 'bg-food text-rose-800'
          : 'bg-primary-tint text-primary-dark';

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
const formattedTime = new Date(event.date).toLocaleTimeString('en-US', {
  hour: '2-digit',
  minute: '2-digit',
});
  return (
    <Link
      to={`/events/${event.id}`}
      className="block overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary"
    >
      <article>
        <div className={`relative flex h-32 items-center justify-center ${imageClass}`}>
          <span className="text-4xl" aria-hidden="true">🎟️</span>

          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold">
            {event.category}
          </span>
        </div>

        <div className="p-4">
          <p className="mb-2 text-xs font-bold text-primary">
            {formattedDate} · {formattedTime}
          </p>

          <h3 className="mb-2 text-base font-bold">{event.title}</h3>

          <p className="mb-3 text-sm text-muted">
            {event.venue}, {event.city}
          </p>

          <p className="mb-3 text-sm">{event.description}</p>

          <div className="text-sm font-bold">
            LKR {event.price}
          </div>
        </div>
      </article>
    </Link>
  );
}

export default EventCard;
