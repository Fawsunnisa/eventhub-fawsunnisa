import type { Booking } from '../types/booking';
import type { Event } from '../types/event';

const API_URL = 'http://localhost:3000';

// Get all events
export async function getEvents(): Promise<Event[]> {
  const response = await fetch(`${API_URL}/events`);

  if (!response.ok) {
    throw new Error('Failed to load events');
  }

  return response.json();
}

// Get one event by ID
export async function getEvent(id: number | string): Promise<Event> {
  const response = await fetch(`${API_URL}/events/${id}`);

  if (!response.ok) {
    throw new Error('Event not found');
  }

  return response.json();
}

// Create a booking
export async function createBooking(booking: {
 eventId: string;
  fullName: string;
  email: string;
  tickets: number;
  bookingDate: string;
}) {
  const response = await fetch(`${API_URL}/bookings`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(booking)
  });

  if (!response.ok) {
    throw new Error('Booking failed');
  }

  return response.json();
}

// Update booked seats
export async function updateEventSeats(
  id: number | string,
  seatsBooked: number
) {
  const response = await fetch(`${API_URL}/events/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ seatsBooked })
  });

  if (!response.ok) {
    throw new Error('Unable to update seats');
  }
}
export async function getBookings(): Promise<Booking[]> {
  const response = await fetch(`${API_URL}/bookings`);

  if (!response.ok) {
    throw new Error('Failed to load bookings');
  }

  return response.json();
}