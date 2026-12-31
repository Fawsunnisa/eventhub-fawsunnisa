import { useEffect, useState } from 'react';
import type { Event } from '../types/event';
import { getEvents } from '../services/eventService';
import { useFavourites } from '../context/FavouriteContext';
import EventList from '../components/EventList';

function FavouritesPage() {
  const { favourites } = useFavourites();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEvents()
      .then(setEvents)
      .catch(() => setError('Unable to load favourite events.'))
      .finally(() => setLoading(false));
  }, []);

  const savedEvents = events.filter((event) => favourites.includes(event.id));

  return (
    <main className="px-[8%] py-10">
      <h1 className="mb-6 text-2xl font-bold">My favourites</h1>

      {loading && <p>Loading favourites...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && savedEvents.length === 0 && (
        <p>You have no favourite events yet.</p>
      )}

      {!loading && !error && savedEvents.length > 0 && (
        <EventList events={savedEvents} />
      )}
    </main>
  );
}

export default FavouritesPage;
