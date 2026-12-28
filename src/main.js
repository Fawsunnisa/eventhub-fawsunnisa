import './tokens.css';
import './events.css';
import './responsive.css';
import { showEvents } from './eventsDisplay.js';
import { updateFavouritesCount } from './favouritesStorage.js';
// Display events on the homepage
if (document.querySelector('.event-list')) {
  showEvents();
}
updateFavouritesCount();