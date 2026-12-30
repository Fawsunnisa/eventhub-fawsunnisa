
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
    <div className="min-h-screen bg-surface text-ink">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-white px-[8%] py-4">
        <a href="/" className="text-xl font-bold text-ink">EventHub</a>

        <nav>
          <ul className="flex gap-6 text-sm font-semibold text-muted">
            <li><a href="/">Events</a></li>
            <li><a href="event.html">My bookings</a></li>
            <li><a href="/">Favourites</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section className="bg-primary px-[8%] py-14 text-white">
          <p className="text-xs font-bold tracking-widest text-primary-tint">
            WORKSHOPS · CONCERTS · MEETUPS ACROSS SRI LANKA
          </p>

          <h1 className="my-5 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
            Find something worth showing up for this weekend.
          </h1>

          <p className="mb-6 max-w-xl text-primary-tint">
            Browse local events, save the ones you like and book a seat in under a minute.
          </p>

          <div className="grid max-w-3xl gap-3 rounded-xl bg-white p-4 sm:grid-cols-2">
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

        <section className="px-[8%] py-10">
          <h2 className="mb-5 text-xl font-bold">Upcoming events</h2>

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

      <footer className="border-t border-border bg-white px-[8%] py-6 text-sm text-muted">
        <p>© 2026 EventHub. Discover your next experience.</p>
      </footer>
    </div>
  );
}

export default App;
