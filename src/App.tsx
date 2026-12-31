
import { useEffect, useState } from 'react';
import { Link, Routes, Route, useParams } from 'react-router-dom';

import type { EventFilters } from './types/filters';
import type { Booking } from './types/booking';
import type { Event } from './types/event';

import useEvents from './hooks/useEvents';
import useEvent from './hooks/useEvent';

import { getBookings, getEvents } from './services/eventService';

import EventList from './components/EventList';
import SearchInput from './components/SearchInput';
import FilterBar from './components/FilterBar';
import EmptyState from './components/EmptyState';
import ErrorState from './components/ErrorState';
import BookingForm from './components/BookingForm';
import FavouritesPage from './pages/FavouritesPage';
import { useFavourites } from './context/FavouriteContext';

function EventsPage({ showHero = false }: { showHero?: boolean }) {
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
    <main>
      {showHero && (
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
      )}

      <section className="px-[8%] py-10">
        <h1 className="mb-5 text-xl font-bold">Upcoming events</h1>

        {!showHero && (
          <div className="mb-5 grid max-w-3xl gap-3 rounded-xl bg-white p-4 sm:grid-cols-2">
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
        )}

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
  );
}

function EventDetailPage() {
  const { id } = useParams();
  const { event, loading, error } = useEvent(id || '');

  if (loading) return <p className="px-[8%] py-10">Loading event...</p>;

  if (error || !event) {
    return <p className="px-[8%] py-10">Event not found.</p>;
  }

  return (
    <main className="px-[8%] py-10">
      <Link to="/events" className="text-primary font-semibold">
        ← Back to events
      </Link>

      <section className="mt-6 max-w-3xl rounded-xl border border-border bg-white p-6">
        <p className="mb-2 text-sm font-bold text-primary">
          {event.category}
        </p>

        <h1 className="mb-4 text-3xl font-bold">{event.title}</h1>

        <p className="mb-3 text-muted">{event.description}</p>

        <p className="mb-2">{event.venue}, {event.city}</p>

        <p className="mb-2">
          {new Date(event.date).toLocaleString()}
        </p>

        <p className="mb-2 font-bold">
          {event.currency} {event.price}
        </p>

        <p className="mb-6">
          Available seats: {event.seatsTotal - event.seatsBooked}
        </p>

        <h2 className="mb-4 text-xl font-bold">Book your tickets</h2>

        <BookingForm eventId={event.id} />
      </section>
    </main>
  );
}

function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getBookings(), getEvents()])
      .then(([bookingData, eventData]) => {
        setBookings(bookingData);
        setEvents(eventData);
      })
      .catch(() => setError('Unable to load bookings.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="px-[8%] py-10">
      <h1 className="mb-6 text-2xl font-bold">My bookings</h1>

      {loading && <p>Loading bookings...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && bookings.length === 0 && (
        <p>You have no bookings yet.</p>
      )}

      {!loading && !error && bookings.map((booking) => {
        const bookedEvent = events.find(
          (event) => event.id === booking.eventId
        );

        return (
          <article
            key={booking.id || booking.bookingDate}
            className="mb-4 max-w-2xl rounded-xl border border-border bg-white p-5"
          >
            <h2 className="font-bold">
              {bookedEvent?.title || 'Event'}
            </h2>

            <p>Name: {booking.fullName}</p>
            <p>Email: {booking.email}</p>
            <p>Tickets: {booking.tickets}</p>
            <p>
              Booking date:{' '}
              {new Date(booking.bookingDate).toLocaleDateString()}
            </p>
          </article>
        );
      })}
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="px-[8%] py-20 text-center">
      <h1 className="mb-4 text-4xl font-bold">404</h1>
      <p className="mb-6">Sorry, this page could not be found.</p>
      <Link to="/" className="font-bold text-primary">
        Return to homepage
      </Link>
    </main>
  );
}

function App() {
  const { favourites } = useFavourites();

  return (
    <div className="min-h-screen bg-surface text-ink">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-white px-[8%] py-4">
        <Link to="/" className="text-xl font-bold text-ink">
          EventHub
        </Link>

        <nav>
          <ul className="flex gap-6 text-sm font-semibold text-muted">
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/bookings">My bookings</Link></li>
            <li><Link to="/favourites">Favourites ({favourites.length})</Link></li>
          </ul>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<EventsPage showHero />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/bookings" element={<BookingsPage />} />`r`n        <Route path="/favourites" element={<FavouritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <footer className="border-t border-border bg-white px-[8%] py-6 text-sm text-muted">
        <p>© 2026 EventHub. Discover your next experience.</p>
      </footer>
    </div>
  );
}

export default App;

