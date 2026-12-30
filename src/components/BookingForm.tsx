
import { useState } from 'react';
import type { FormEvent } from 'react';
import type { Booking } from '../types/booking';
import {
  createBooking,
  getEvent,
  updateEventSeats
} from '../services/eventService';

interface BookingFormProps {
eventId: string;
}

function BookingForm({ eventId }: BookingFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [tickets, setTickets] = useState(1);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!fullName.trim() || !email.trim() ||
        !Number.isInteger(tickets) || tickets < 1) {
      setMessage('Please enter valid booking details.');
      return;
    }

    try {
      setLoading(true);
      setMessage('');

      const currentEvent = await getEvent(eventId);
      const seatsLeft = currentEvent.seatsTotal - currentEvent.seatsBooked;

      if (tickets > seatsLeft) {
        setMessage('Not enough seats available.');
        return;
      }

      const booking: Booking = {
        fullName: fullName.trim(),
        email: email.trim(),
        eventId,
        tickets,
        bookingDate: new Date().toISOString()
      };

      await createBooking(booking);

      await updateEventSeats(
        eventId,
        currentEvent.seatsBooked + tickets
      );

      setMessage('Booking successful! Your seats have been reserved.');
      setFullName('');
      setEmail('');
      setTickets(1);

    } catch {
      setMessage('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="full-name">Full Name</label>
        <input
          id="full-name"
          type="text"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="tickets">Number of Tickets</label>
        <input
          id="tickets"
          type="number"
          min="1"
          step="1"
          value={tickets}
          onChange={(event) => setTickets(Number(event.target.value))}
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? 'Booking...' : 'Confirm Booking'}
      </button>

      <p role="status" aria-live="polite">{message}</p>
    </form>
  );
}

export default BookingForm;
