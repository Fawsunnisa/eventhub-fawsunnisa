import { getEvents } from './api/eventsApi.js';
import { filterEvents } from './eventFilters.js';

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