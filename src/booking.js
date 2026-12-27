import { createBooking, getEvent } from './api/eventsApi.js';

// Get event ID from URL
const params = new URLSearchParams(window.location.search);
const eventId = params.get('id');

const form = document.querySelector('#booking-form');
const status = document.querySelector('#booking-status');
const ticketInput = document.querySelector('#tickets');

let currentEvent = null;

// Load available seats
async function loadBookingEvent() {
  try {
    currentEvent = await getEvent(eventId);

    const seatsLeft = currentEvent.seatsTotal - currentEvent.seatsBooked;

    ticketInput.max = seatsLeft;
    ticketInput.disabled = seatsLeft <= 0;

    if (seatsLeft <= 0) {
      status.textContent = 'Sorry, this event is sold out.';
    }
  } catch (error) {
    status.textContent = 'Unable to load booking information.';
    form.querySelector('button').disabled = true;
  }
}

// Submit booking
form.addEventListener('submit', async function(event) {
  event.preventDefault();

  const fullName = document.querySelector('#full-name').value.trim();
  const email = document.querySelector('#email').value.trim();
  const tickets = Number(ticketInput.value);

  if (!fullName || !email || !Number.isInteger(tickets) || tickets < 1) {
    status.textContent = 'Please enter valid booking details.';
    return;
  }

  try {
    // Get the latest event information
    currentEvent = await getEvent(eventId);

    const seatsLeft = currentEvent.seatsTotal - currentEvent.seatsBooked;

    if (tickets > seatsLeft) {
      status.textContent = 'Not enough seats available.';
      ticketInput.max = seatsLeft;
      return;
    }

    const booking = {
      eventId: currentEvent.id,
      fullName: fullName,
      email: email,
      tickets: tickets,
      bookingDate: new Date().toISOString()
    };

    await createBooking(booking);

    // Update available seats
    const response = await fetch(
      `http://localhost:3000/events/${eventId}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          seatsBooked: currentEvent.seatsBooked + tickets
        })
      }
    );

    if (!response.ok) {
      throw new Error('Unable to update seats');
    }

    status.textContent =
      'Booking successful! Your seats have been reserved.';

    form.reset();

    ticketInput.max = seatsLeft - tickets;

    form.querySelector('button').disabled = true;

  } catch (error) {
    status.textContent =
      'Booking failed. Please try again.';
  }
});

loadBookingEvent();