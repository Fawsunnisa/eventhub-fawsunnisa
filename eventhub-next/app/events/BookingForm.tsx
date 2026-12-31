'use client';

import { useState } from 'react';

export default function BookingForm({ eventId }: { eventId: string }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, eventId }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Booking failed.');
      }

      setMessage('Booking successful!');
      setFullName('');
      setEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-4 rounded-xl border p-6">
      <h2 className="text-xl font-bold">Book Your Seat</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        required
        className="w-full rounded border p-3"
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full rounded border p-3"
      />

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-teal-700 px-5 py-3 text-white disabled:opacity-50"
      >
        {pending ? 'Booking...' : 'Confirm Booking'}
      </button>

      {message && (
  <p className="success-message font-medium text-green-700">
    {message}
  </p>
)}
      {error && <p className="text-red-600">{error}</p>}
    </form>
  );
}