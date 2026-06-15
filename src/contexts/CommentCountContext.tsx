import React, { createContext, useContext, useState, useCallback } from 'react';

interface CommentCountContextValue {
  getCommentCount: (articleId: number) => number;
  incrementCount: (articleId: number) => void;
  setCount: (articleId: number, count: number) => void;
}

interface ProviderProps {
  children: React.ReactNode;
  initialCounts?: Record<number, number>;
}

const CommentCountContext = createContext<CommentCountContextValue | undefined>(undefined);

export function CommentCountProvider({ children, initialCounts = {} }: ProviderProps) {
  const [counts, setCounts] = useState<Map<number, number>>(
    () => new Map(Object.entries(initialCounts).map(([k, v]) => [Number(k), v]))
  );

  const getCommentCount = useCallback(
    (articleId: number) => counts.get(articleId) ?? 0,
    [counts]
  );

  const incrementCount = useCallback((articleId: number) => {
    setCounts(prev => {
      const next = new Map(prev);
      next.set(articleId, (next.get(articleId) ?? 0) + 1);
      return next;
    });
  }, []);

  const setCount = useCallback((articleId: number, count: number) => {
    setCounts(prev => {
      const next = new Map(prev);
      next.set(articleId, count);
      return next;
    });
  }, []);

  return (
    <CommentCountContext.Provider value={{ getCommentCount, incrementCount, setCount }}>
      {children}
    </CommentCountContext.Provider>
  );
}

export function useCommentCount(): CommentCountContextValue {
  const ctx = useContext(CommentCountContext);
  if (!ctx) throw new Error('useCommentCount must be used within CommentCountProvider');
  return ctx;
}
