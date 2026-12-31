
import data from '../../../data/db.json';
import { notFound } from 'next/navigation';
import BookingForm from '../BookingForm';
import Image from 'next/image';
export const instant = false;
type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const event = data.events.find((item) => item.id === id);

  return {
    title: event ? `${event.title} | EventHub` : 'Event Not Found',
    description: event?.description || 'Event details on EventHub',
  };
}

export default async function EventDetail({ params }: Props) {
  const { id } = await params;

  const event = data.events.find((item) => item.id === id);

  if (!event) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
        <Image
  src="/file.svg"
  alt="EventHub event illustration"
  width={800}
  height={400}
  className="mb-6 h-48 w-full rounded-xl object-contain"
/>
      <a href="/" className="text-teal-700 hover:underline">
        ← Back to Events
      </a>

      <div className="mt-8 rounded-xl border p-6 shadow-sm">
        <p className="font-medium text-teal-700">{event.category}</p>

        <h1 className="mt-3 text-3xl font-bold">
          {event.title}
        </h1>

        <p className="mt-5 text-gray-600">
          {event.description}
        </p>

        <div className="mt-6 space-y-3">
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Venue:</strong> {event.venue}</p>
          <p><strong>City:</strong> {event.city}</p>
          <p><strong>Price:</strong> {event.currency} {event.price}</p>
          <p>
            <strong>Available seats:</strong>{' '}
            {event.seatsTotal - event.seatsBooked}
          </p>
        </div>
            </div>

      <BookingForm eventId={event.id} />
    </main>
  );
}
