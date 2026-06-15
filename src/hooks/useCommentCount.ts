import { useState, useEffect } from 'react';
import { getCommentCount, subscribe } from '@/src/services/commentStore';

export function useCommentCount(articleId: number): number {
  const [count, setCount] = useState(() => getCommentCount(articleId));

  useEffect(() => {
    setCount(getCommentCount(articleId));
    const unsubscribe = subscribe((changedArticleId) => {
      if (changedArticleId === articleId) {
        setCount(getCommentCount(articleId));
      }
    });
    return unsubscribe;
  }, [articleId]);

  return count;
}
