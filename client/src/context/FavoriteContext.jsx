import React, { createContext, useContext, useEffect, useState } from 'react';

const FavoriteContext = createContext(null);
export const useFavorites = () => useContext(FavoriteContext);

const LS_KEY = 'campusgigs_favorites_v1';

export function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    if (typeof window === 'undefined') return []; // Prevent SSR issues
    try {
      const raw = localStorage.getItem(LS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(LS_KEY, JSON.stringify(favorites));
    }
  }, [favorites]);

  const toggleFavorite = (id) => {
    setFavorites((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id]
    );
  };

  const addFavorite = (id) => {
    setFavorites((list) => (list.includes(id) ? list : [...list, id]));
  };

  const removeFavorite = (id) => {
    setFavorites((list) => list.filter((x) => x !== id));
  };

  const isFavorite = (id) => favorites.includes(id);

  return (
    <FavoriteContext.Provider
      value={{ favorites, toggleFavorite, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}
