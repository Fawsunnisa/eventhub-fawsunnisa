import { getEvents } from './api/eventsApi.js';

// Format event date
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'short',
    day: '2-digit',
    month: 'short'
  });
}

// Create an event card
function createEventCard(event) {
  const card = document.createElement('article');
  card.className = 'event-card';

  const image = document.createElement('div');
  image.className = 'event-image';

  const category = document.createElement('span');
  category.className = 'event-category';
  category.textContent = event.category;

  const info = document.createElement('div');
  info.className = 'event-info';

  const date = document.createElement('p');
  date.className = 'event-date';
  date.textContent = formatDate(event.date);

  const title = document.createElement('h3');
  const link = document.createElement('a');
  link.href = `event.html?id=${event.id}`;
  link.textContent = event.title;
  title.appendChild(link);

  const venue = document.createElement('p');
  venue.className = 'venue';
  venue.textContent = event.venue + ', ' + event.city;

  const price = document.createElement('div');
  price.className = 'event-price';

  const priceText = document.createElement('span');

  if (event.price === 0) {
    priceText.textContent = 'Free';
  } else {
    priceText.textContent = event.currency + ' ' +
      event.price.toLocaleString();
  }

  const seats = document.createElement('span');
  const seatsLeft = event.seatsTotal - event.seatsBooked;

  seats.textContent = seatsLeft > 0
    ? seatsLeft + ' seats left'
    : 'Sold out';

  price.append(priceText, seats);
  info.append(date, title, venue, price);
  card.append(image, category, info);

  return card;
}

// Display events from API
export async function showEvents() {
  const eventList = document.querySelector('.event-list');
  const status = document.querySelector('#event-status');

  status.textContent = 'Loading events...';

  try {
    const events = await getEvents();

    eventList.replaceChildren();

    if (events.length === 0) {
      status.textContent = 'No events available.';
      eventList.appendChild(status);
      return;
    }

    events.forEach(function(event) {
      const card = createEventCard(event);
      eventList.appendChild(card);
    });

  } catch (error) {
    status.textContent = 'Unable to load events. Please try again.';
    eventList.replaceChildren(status);
  }
}