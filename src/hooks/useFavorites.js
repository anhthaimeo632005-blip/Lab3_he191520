import { useState, useEffect } from 'react';

const FAVORITES_KEY = 'favoriteStudents';

export default function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (student) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === student.id);
      if (exists) {
        return prev.filter((item) => item.id !== student.id);
      }
      return [...prev, student];
    });
  };

  const isFavorite = (id) => favorites.some((item) => item.id === id);

  return { favorites, toggleFavorite, isFavorite };
}
