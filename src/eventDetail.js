import { getEvent } from './api/eventsApi.js';

// Get the event ID from the URL
const params = new URLSearchParams(window.location.search);
const eventId = params.get('id');

// Find page elements
const status = document.querySelector('#event-status');
const details = document.querySelector('#event-details');

// Format the date
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

// Load and display the selected event
async function showEvent() {
  if (!eventId) {
    status.textContent = 'No event ID was provided.';
    return;
  }

  try {
    const event = await getEvent(eventId);

    document.querySelector('#event-category').textContent = event.category;
    document.querySelector('#event-title').textContent = event.title;
    document.querySelector('#event-description').textContent = event.description;
    document.querySelector('#event-about').textContent = event.description;
    document.querySelector('#event-date').textContent = formatDate(event.date);
    document.querySelector('#event-time').textContent = event.time;
    document.querySelector('#event-venue').textContent =
      event.venue + ', ' + event.city;
    document.querySelector('#event-category-detail').textContent =
      event.category;

    document.querySelector('#event-price').textContent =
      event.price === 0
        ? 'Free'
        : event.currency + ' ' + event.price.toLocaleString();

    const seatsLeft = event.seatsTotal - event.seatsBooked;

    document.querySelector('#event-seats').textContent =
      seatsLeft > 0 ? seatsLeft + ' seats left' : 'Sold out';

    document.querySelector('#tickets').max = Math.max(seatsLeft, 1);

    status.textContent = '';
    details.hidden = false;

    document.title = event.title + ' | EventHub';

  } catch (error) {
    status.textContent = 'Unable to load this event. Please try again.';
  }
}

showEvent();