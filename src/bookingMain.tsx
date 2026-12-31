
import React from 'react';
import ReactDOM from 'react-dom/client';
import BookingForm from './components/BookingForm';

const params = new URLSearchParams(window.location.search);
const eventId = params.get('id');

const root = document.getElementById('booking-root');

if (root && eventId) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <BookingForm eventId={eventId} />
    </React.StrictMode>
  );
}
