import { getEvents } from './api/eventsApi.js';

// Get saved favourite IDs
function getFavourites() {
  return JSON.parse(localStorage.getItem('favourites')) || [];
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

// Create a favourite event card
function createFavouriteCard(event) {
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

  priceText.textContent = event.price === 0
    ? 'Free'
    : event.currency + ' ' + event.price.toLocaleString();

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'remove-favourite';
  removeButton.textContent = '♥ Remove Favourite';

  removeButton.addEventListener('click', function() {
    const updatedFavourites = getFavourites().filter(function(id) {
      return id !== event.id;
    });

    localStorage.setItem(
      'favourites',
      JSON.stringify(updatedFavourites)
    );

    showFavourites();
  });

  price.append(priceText, removeButton);
  info.append(date, title, venue, price);
  card.append(image, info);

  return card;
}

// Display favourite events
async function showFavourites() {
  const list = document.querySelector('#favourites-list');
  const status = document.querySelector('#favourites-status');

  try {
    const events = await getEvents();
    const favourites = getFavourites();

    const savedEvents = events.filter(function(event) {
      return favourites.includes(event.id);
    });

    list.replaceChildren();

    if (savedEvents.length === 0) {
      status.textContent = 'You have no favourite events yet.';
      return;
    }

    status.textContent = '';

    savedEvents.forEach(function(event) {
      list.appendChild(createFavouriteCard(event));
    });

  } catch (error) {
    status.textContent = 'Unable to load favourite events.';
  }
}

showFavourites();