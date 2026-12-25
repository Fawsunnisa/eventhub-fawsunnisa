const API_URL = 'http://localhost:3000';

// Get all events
export async function getEvents() {
  try {
    const response = await fetch(`${API_URL}/events`);

    if (!response.ok) {
      throw new Error('Failed to load events');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Something went wrong');
  }
}

// Get one event by ID
export async function getEvent(id) {
  try {
    const response = await fetch(`${API_URL}/events/${id}`);

    if (!response.ok) {
      throw new Error('Event not found');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Unable to load event');
  }
}

// Create a booking
export async function createBooking(booking) {
  try {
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

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Unable to create booking');
  }
}