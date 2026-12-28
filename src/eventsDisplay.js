import { getEvents } from './api/eventsApi.js';

// Get saved favourites
function getFavourites() {
  return JSON.parse(localStorage.getItem('favourites')) || [];
}

// Save or remove a favourite
function toggleFavourite(eventId, button) {
  let favourites = getFavourites();

  if (favourites.includes(eventId)) {
    favourites = favourites.filter(function(id) {
      return id !== eventId;
    });
    button.textContent = '♡ Add to Favourites';
  } else {
    favourites.push(eventId);
    button.textContent = '♥ Remove Favourite';
  }

  localStorage.setItem('favourites', JSON.stringify(favourites));
}

// Format event date
function formatDate(date) {
  const eventDate = new Date(date);

  return eventDate.toLocaleString('en-US', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: 'numeric',
    minute: '2-digit'
  }).toUpperCase();
}

// Create an event card
function createEventCard(event) {
  const card = document.createElement('article');
  card.className = 'event-card';

  const image = document.createElement('div');
  image.className = 'event-image';
  image.classList.add(event.category.toLowerCase() + '-image');

  const category = document.createElement('span');
  category.className = 'event-category';
  category.textContent = event.category;

  const ticket = document.createElement('span');
  ticket.className = 'ticket-icon';
  ticket.textContent = '🎟️';

  image.append(category, ticket);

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

  if (seatsLeft > 0) {
    seats.textContent = seatsLeft + ' seats left';
  } else {
    seats.textContent = 'Sold out';
    seats.className = 'sold-out';
  }

  // Favourite button
  const favouriteButton = document.createElement('button');
  const favourites = getFavourites();

  favouriteButton.type = 'button';
  favouriteButton.textContent = favourites.includes(event.id)
    ? '♥ Remove Favourite'
    : '♡ Add to Favourites';

  favouriteButton.addEventListener('click', function() {
    toggleFavourite(event.id, favouriteButton);
  });

  price.append(priceText, seats);
  info.append(date, title, venue, price, favouriteButton);
  card.append(image, info);

  return card;
}

// Search and filter events
function filterEvents(events) {
  const search = document.querySelector('#search-input')
    .value.toLowerCase();

  const category = document.querySelector('#category-select').value;
  const city = document.querySelector('#city-select').value;
  const dateFrom = document.querySelector('#date-from').value;
  const dateTo = document.querySelector('#date-to').value;

  const eventList = document.querySelector('.event-list');
  const status = document.querySelector('#event-status');

  if (dateFrom && dateTo && dateFrom > dateTo) {
    status.textContent = 'Please select a valid date range.';
    eventList.replaceChildren(status);
    return;
  }

  const filteredEvents = events.filter(function(event) {
    const titleMatches = event.title.toLowerCase().includes(search);

    const categoryMatches = category === 'all' ||
      event.category.toLowerCase() === category.toLowerCase();

    const cityMatches = city === 'all' ||
      event.city.toLowerCase() === city.toLowerCase();

    const eventDate = new Date(event.date);

    const fromMatches = !dateFrom ||
      eventDate >= new Date(dateFrom + 'T00:00:00');

    const toMatches = !dateTo ||
      eventDate <= new Date(dateTo + 'T23:59:59');

    return titleMatches && categoryMatches && cityMatches &&
      fromMatches && toMatches;
  });

  eventList.replaceChildren();

  if (filteredEvents.length === 0) {
    status.textContent = 'No events found.';
    eventList.appendChild(status);
    return;
  }

  filteredEvents.forEach(function(event) {
    const card = createEventCard(event);
    eventList.appendChild(card);
  });
}

// Load events from API
export async function showEvents() {
  const eventList = document.querySelector('.event-list');
  const status = document.querySelector('#event-status');

  status.textContent = 'Loading events...';

  try {
    const events = await getEvents();

    const form = document.querySelector('#search-form');

    form.addEventListener('submit', function(event) {
      event.preventDefault();
      filterEvents(events);
    });

    document.querySelector('#search-input')
      .addEventListener('input', function() {
        filterEvents(events);
      });

    document.querySelector('#category-select')
      .addEventListener('change', function() {
        filterEvents(events);
      });

    document.querySelector('#city-select')
      .addEventListener('change', function() {
        filterEvents(events);
      });

    document.querySelector('#date-from')
      .addEventListener('change', function() {
        filterEvents(events);
      });

    document.querySelector('#date-to')
      .addEventListener('change', function() {
        filterEvents(events);
      });

    filterEvents(events);

  } catch (error) {
    status.textContent = 'Unable to load events. Please try again.';
    eventList.replaceChildren(status);
  }
}