import { useEffect, useState } from 'react';
import type { Event } from './types/event';
import type { EventFilters } from './types/filters';
// @ts-ignore
import { getEvents } from './api/eventsApi.js';
import EventList from './components/EventList';
import SearchInput from './components/SearchInput';
import FilterBar from './components/FilterBar';
import EmptyState from './components/EmptyState';
import ErrorState from './components/ErrorState';

function App() {
  const [events, setEvents] = useState<Event[]>([]);
  const [filters, setFilters] = useState<EventFilters>({
    search: '',
    category: '',
    city: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getEvents()
      .then((data: Event[]) => setEvents(data))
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

  return (
    <>
      <header className="header">
        <a href="/" className="logo">EventHub</a>
        <nav>
          <ul className="nav-links">
            <li><a href="/">Events</a></li>
            <li><a href="event.html">My bookings</a></li>
            <li><a href="/">Favourites</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="hero-small">WORKSHOPS · CONCERTS · MEETUPS ACROSS SRI LANKA</p>
          <h1>Find something worth showing up for this weekend.</h1>
          <p className="hero-text">
            Browse local events, save the ones you like and book a seat in under a minute.
          </p>

          <div className="search-form">
            <SearchInput
              search={filters.search}
              onSearchChange={(value) =>
                setFilters({ ...filters, search: value })
              }
            />
            <FilterBar
              filters={filters}
              onFilterChange={setFilters}
            />
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <h2>Upcoming events</h2>
          </div>

          {loading && <p>Loading events...</p>}
          {error && <ErrorState message={error} />}

          {!loading && !error && filteredEvents.length === 0 && (
            <EmptyState />
          )}

          {!loading && !error && filteredEvents.length > 0 && (
            <EventList events={filteredEvents} />
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 EventHub. Discover your next experience.</p>
      </footer>
    </>
  );
}

export default App;