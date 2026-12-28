// Get saved favourite IDs
export function getFavourites() {
  return JSON.parse(localStorage.getItem('favourites')) || [];
}

// Save or remove a favourite
export function toggleFavourite(eventId, button) {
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

  localStorage.setItem(
    'favourites',
    JSON.stringify(favourites)
  );
  updateFavouritesCount();
}
// Update the favourites count in the navigation
export function updateFavouritesCount() {
  const count = document.querySelector('#favourites-count');

  if (count) {
    count.textContent = getFavourites().length;
  }
}