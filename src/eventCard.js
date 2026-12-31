import {
  getFavourites,
  toggleFavourite
} from './favouritesStorage.js';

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
export function createEventCard(event) {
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