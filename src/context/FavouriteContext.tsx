import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Event } from '../types/event';

interface FavouriteContextType {
  favourites: Event['id'][];
  toggleFavourite: (id: Event['id']) => void;
  isFavourite: (id: Event['id']) => boolean;
}

const FavouriteContext = createContext<FavouriteContextType | undefined>(undefined);

function FavouriteProvider({ children }: { children: ReactNode }) {
  const [favourites, setFavourites] = useState<Event['id'][]>(() => {
    try {
      return JSON.parse(localStorage.getItem('favourites') || '[]');
    } catch {
      return [];
    }
  });

  function toggleFavourite(id: Event['id']) {
    setFavourites((current) => {
      const updated = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];

      localStorage.setItem('favourites', JSON.stringify(updated));
      return updated;
    });
  }

  function isFavourite(id: Event['id']) {
    return favourites.includes(id);
  }

  return (
    <FavouriteContext.Provider value={{ favourites, toggleFavourite, isFavourite }}>
      {children}
    </FavouriteContext.Provider>
  );
}

function useFavourites() {
  const context = useContext(FavouriteContext);

  if (!context) {
    throw new Error('useFavourites must be used inside FavouriteProvider');
  }

  return context;
}

export { FavouriteProvider, useFavourites };
