import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import {
  ReadLaterItem,
  ReadLaterState,
  ReadLaterStatus,
  readLaterReducer,
  initialState,
} from '../types/readLater';
import { readLaterService } from '../services/readLaterService';

interface NewsPayload {
  newsId: number;
  title: string;
  summary: string;
  image: string;
}

interface ReadLaterContextValue {
  items: ReadLaterItem[];
  unreadCount: number;
  readCount: number;
  totalCount: number;
  isLoading: boolean;
  toggleItem: (news: NewsPayload) => Promise<void>;
  markRead: (newsId: number) => Promise<void>;
  removeItem: (newsId: number) => Promise<void>;
  batchClearRead: () => Promise<void>;
  getItem: (newsId: number) => ReadLaterItem | undefined;
  isInList: (newsId: number) => boolean;
  getStatus: (newsId: number) => ReadLaterStatus | null;
}

const ReadLaterContext = createContext<ReadLaterContextValue | null>(null);

export function ReadLaterProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(readLaterReducer, initialState);

  useEffect(() => {
    readLaterService.loadItems().then((items) => {
      dispatch({ type: 'HYDRATE', payload: items });
    });
  }, []);

  const persist = useCallback(async (items: ReadLaterItem[]) => {
    await readLaterService.saveItems(items);
  }, []);

  const toggleItem = useCallback(
    async (news: NewsPayload) => {
      const existing = state.items.find((i) => i.newsId === news.newsId);

      let nextItems: ReadLaterItem[];
      if (!existing) {
        const newItem: ReadLaterItem = {
          ...news,
          status: 'unread',
          addedAt: new Date().toISOString(),
        };
        nextItems = [newItem, ...state.items];
      } else if (existing.status === 'unread') {
        nextItems = state.items.map((i) =>
          i.newsId === news.newsId
            ? { ...i, status: 'read' as const, readAt: new Date().toISOString() }
            : i
        );
      } else {
        nextItems = state.items.filter((i) => i.newsId !== news.newsId);
      }

      dispatch({ type: 'TOGGLE', payload: news });
      await persist(nextItems);
    },
    [state.items, persist]
  );

  const markRead = useCallback(
    async (newsId: number) => {
      const nextItems = state.items.map((i) =>
        i.newsId === newsId && i.status === 'unread'
          ? { ...i, status: 'read' as const, readAt: new Date().toISOString() }
          : i
      );
      dispatch({ type: 'MARK_READ', payload: { newsId } });
      await persist(nextItems);
    },
    [state.items, persist]
  );

  const removeItem = useCallback(
    async (newsId: number) => {
      const nextItems = state.items.filter((i) => i.newsId !== newsId);
      dispatch({ type: 'REMOVE', payload: { newsId } });
      await persist(nextItems);
    },
    [state.items, persist]
  );

  const batchClearRead = useCallback(async () => {
    const nextItems = state.items.filter((i) => i.status !== 'read');
    dispatch({ type: 'BATCH_CLEAR_READ' });
    await persist(nextItems);
  }, [state.items, persist]);

  const getItem = useCallback(
    (newsId: number) => state.items.find((i) => i.newsId === newsId),
    [state.items]
  );

  const isInList = useCallback(
    (newsId: number) => state.items.some((i) => i.newsId === newsId),
    [state.items]
  );

  const getStatus = useCallback(
    (newsId: number): ReadLaterStatus | null => {
      const item = state.items.find((i) => i.newsId === newsId);
      return item ? item.status : null;
    },
    [state.items]
  );

  const value = useMemo<ReadLaterContextValue>(
    () => ({
      items: state.items,
      unreadCount: state.items.filter((i) => i.status === 'unread').length,
      readCount: state.items.filter((i) => i.status === 'read').length,
      totalCount: state.items.length,
      isLoading: state.isLoading,
      toggleItem,
      markRead,
      removeItem,
      batchClearRead,
      getItem,
      isInList,
      getStatus,
    }),
    [
      state.items,
      state.isLoading,
      toggleItem,
      markRead,
      removeItem,
      batchClearRead,
      getItem,
      isInList,
      getStatus,
    ]
  );

  return (
    <ReadLaterContext.Provider value={value}>
      {children}
    </ReadLaterContext.Provider>
  );
}

export function useReadLater(): ReadLaterContextValue {
  const context = useContext(ReadLaterContext);
  if (!context) {
    throw new Error('useReadLater must be used within a ReadLaterProvider');
  }
  return context;
}
