import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface FavoritesContextValue {
  /** 已收藏文章 ID 集合（只读快照） */
  favorites: ReadonlySet<number>;
  /** 收藏数量 */
  favoritesCount: number;
  /** 切换收藏状态（幂等：重复调用不会产生脏数据） */
  toggleFavorite: (id: number) => void;
  /** 判断某篇文章是否已收藏 */
  isFavorited: (id: number) => boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isFavorited = useCallback(
    (id: number) => favorites.has(id),
    [favorites],
  );

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      favoritesCount: favorites.size,
      toggleFavorite,
      isFavorited,
    }),
    [favorites, toggleFavorite, isFavorited],
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used inside <FavoritesProvider>');
  }
  return ctx;
}
