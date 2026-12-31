import { createEventCard } from './eventCard.js';

// Search and filter events
export function filterEvents(events) {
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