import {
  createBooking,
  getEvent,
  updateEventSeats
} from './services/eventService.ts';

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

    await updateEventSeats(
      eventId,
      currentEvent.seatsBooked + tickets
    );

    status.textContent =
      'Booking successful! Your seats have been reserved.';

    form.reset();
    ticketInput.max = seatsLeft - tickets;
    form.querySelector('button').disabled = true;

  } catch (error) {
    status.textContent = 'Booking failed. Please try again.';
  }
});

loadBookingEvent();