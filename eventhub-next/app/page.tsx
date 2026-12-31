
import data from '../data/db.json';
export const instant = false;
type Props = {
  searchParams: Promise<{
    search?: string;
    category?: string;
    city?: string;
  }>;
};

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;

  const search = params.search?.toLowerCase() || '';
  const category = params.category || '';
  const city = params.city || '';

  const events = data.events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search) ||
      event.venue.toLowerCase().includes(search) ||
      event.city.toLowerCase().includes(search);

    const matchesCategory =
      !category || event.category === category;

    const matchesCity =
      !city || event.city === city;

    return matchesSearch && matchesCategory && matchesCity;
  });

  const categories = [...new Set(data.events.map((event) => event.category))];
  const cities = [...new Set(data.events.map((event) => event.city))];

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-4xl font-bold text-teal-700">
        EventHub
      </h1>

      <p className="mt-2 text-gray-600">
        Find something worth showing up for.
      </p>

      <form action="/" method="GET" className="my-8 flex flex-wrap gap-3">
        <label htmlFor="search" className="sr-only">
  Search events, venues or cities
</label>
        <input
        id="search"
          type="text"
          name="search"
          placeholder="Search events, venues or cities"
          defaultValue={params.search}
          className="rounded-lg border p-3"
        />
<label htmlFor="category" className="sr-only">Category</label>
        <select
        id="category"
          name="category"
          defaultValue={category}
          className="rounded-lg border p-3"
        >
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
<label htmlFor="city" className="sr-only">City</label>
        <select
        id="city"
          name="city"
          defaultValue={city}
          className="rounded-lg border p-3"
        >
          <option value="">All cities</option>
          {cities.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-6 py-3 text-white"
        >
          Search
        </button>
      </form>

      <h2 className="mb-5 text-2xl font-semibold">
        Upcoming Events ({events.length})
      </h2>

      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {events.map((event) => (
    <article
      key={event.id}
      className="event-card rounded-xl border p-5 shadow-sm"
    >
      <h3 className="text-xl font-semibold">{event.title}</h3>
      <p className="mt-2 text-sm text-teal-700">{event.category}</p>
      <p className="mt-2 text-gray-600">
        {event.venue}, {event.city}
      </p>
      <p className="mt-2 text-gray-600">{event.date}</p>
      <p className="mt-3 font-semibold">
        {event.currency} {event.price}
      </p>
    </article>
  ))}
</section>

      {events.length === 0 && (
        <p className="mt-6 text-gray-600">
          No events found. Try another search.
        </p>
      )}
    </main>
  );
}
