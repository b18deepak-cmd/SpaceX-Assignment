import { useEffect, useState } from 'react';
import { STORAGE_KEY } from './constants';

export const useFavorites = () => {
  const getFavorites = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  };

  const [favorites, setFavorites] = useState<string[]>(getFavorites);

  const toggleFavorite = (id: string) => {
    const updated = favorites.includes(id)
      ? favorites.filter((fav) => fav !== id)
      : [...favorites, id];

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    setFavorites(updated);

    window.dispatchEvent(new Event('favoritesUpdated'));
  };

  const isFavorite = (id: string) => favorites.includes(id);

  useEffect(() => {
    const syncFavorites = () => {
      setFavorites(getFavorites());
    };

    window.addEventListener('favoritesUpdated', syncFavorites);

    return () => {
      window.removeEventListener('favoritesUpdated', syncFavorites);
    };
  }, []);

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
};
