import { useEffect, useState } from 'react';
import type { Event } from '../types/event';
import type { EventFilters } from '../types/filters';
import { getEvents } from '../services/eventService';

function useEvents(filters: EventFilters) {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEvents()
      .then((data) => setEvents(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredEvents = events.filter((event) => {
    const search = filters.search.toLowerCase();

    return (
      (event.title.toLowerCase().includes(search) ||
        event.venue.toLowerCase().includes(search) ||
        event.city.toLowerCase().includes(search)) &&
      (!filters.category || event.category === filters.category) &&
      (!filters.city || event.city === filters.city)
    );
  });

  return { events: filteredEvents, loading, error };
}

export default useEvents;