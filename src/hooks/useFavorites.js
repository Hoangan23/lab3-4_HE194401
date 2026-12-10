import { useEffect, useState } from 'react';

const STORAGE_KEY = 'lab3.favoriteStudentIds';

function readFavorites() {
  try {
    const storedIds = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(storedIds)) {
      return [...new Set(storedIds.filter((id) => typeof id === 'string'))];
    }
  } catch {
    // An unreadable saved list is treated as empty.
  }
  return [];
}

export default function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState(readFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Favorites remain usable for the current session if storage is unavailable.
    }
  }, [favoriteIds]);

  function toggleFavorite(studentId) {
    setFavoriteIds((currentIds) => currentIds.includes(studentId)
      ? currentIds.filter((id) => id !== studentId)
      : [...currentIds, studentId]
    );
  }

  return { favoriteIds, toggleFavorite };
}
