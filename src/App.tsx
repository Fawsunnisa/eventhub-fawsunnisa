import { useState } from 'react';
import type { EventFilters } from './types/filters';
import useEvents from './hooks/useEvents';

import EventList from './components/EventList';
import SearchInput from './components/SearchInput';
import FilterBar from './components/FilterBar';
import EmptyState from './components/EmptyState';
import ErrorState from './components/ErrorState';

function App() {
  const [filters, setFilters] = useState<EventFilters>({
    search: '',
    category: '',
    city: '',
  });

  const {
    events: filteredEvents,
    loading,
    error,
  } = useEvents(filters);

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
          <p className="hero-small">
            WORKSHOPS · CONCERTS · MEETUPS ACROSS SRI LANKA
          </p>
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