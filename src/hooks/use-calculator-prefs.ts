"use client";

import { useCallback } from "react";
import { useLocalStorage } from "./use-local-storage";

const FAVORITES_KEY = "mc:favorites";
const RECENTS_KEY = "mc:recents";
const MAX_RECENTS = 8;

/** Favorite calculators (by slug). */
export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<string[]>(FAVORITES_KEY, []);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites],
  );

  const toggleFavorite = useCallback(
    (slug: string) => {
      setFavorites((prev) =>
        prev.includes(slug)
          ? prev.filter((s) => s !== slug)
          : [slug, ...prev],
      );
    },
    [setFavorites],
  );

  return { favorites, isFavorite, toggleFavorite };
}

/** Recently used calculators (by slug, most-recent first). */
export function useRecents() {
  const [recents, setRecents] = useLocalStorage<string[]>(RECENTS_KEY, []);

  const addRecent = useCallback(
    (slug: string) => {
      setRecents((prev) =>
        [slug, ...prev.filter((s) => s !== slug)].slice(0, MAX_RECENTS),
      );
    },
    [setRecents],
  );

  return { recents, addRecent };
}
