import { useEffect, useState } from 'react';
import type { Event } from '../types/event';
import { getEvent } from '../services/eventService';

function useEvent(id: string) {
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEvent(id)
      .then((data) => setEvent(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { event, loading, error };
}

export default useEvent;