import './tokens.css';
import './events.css';
import './responsive.css';
import { showEvents } from './eventsDisplay.js';

// Display events on the homepage
if (document.querySelector('.event-list')) {
  showEvents();
}