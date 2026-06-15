import React, { createContext, useReducer, useEffect, useCallback, useRef } from 'react';
import { ReadLaterState, ReadLaterAction, ReadLaterStatus } from './types';
import { readLaterReducer, initialState } from './reducer';
import { loadReadLaterItems, saveReadLaterItems } from './storage';

interface ReadLaterContextValue {
  state: ReadLaterState;
  dispatch: React.Dispatch<ReadLaterAction>;
  addItem: (item: { id: number; title: string; summary: string; image: string }) => void;
  removeItem: (id: number) => void;
  markRead: (id: number) => void;
  markUnread: (id: number) => void;
  clearRead: () => void;
  getStatus: (id: number) => ReadLaterStatus;
}

export const ReadLaterContext = createContext<ReadLaterContextValue | null>(null);

export function ReadLaterProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(readLaterReducer, initialState);
  const isHydratedRef = useRef(false);

  // Hydrate from AsyncStorage on mount
  useEffect(() => {
    loadReadLaterItems().then((items) => {
      dispatch({ type: 'HYDRATE', payload: { items } });
      isHydratedRef.current = true;
    });
  }, []);

  // Persist to AsyncStorage after every change (skip if not yet hydrated)
  useEffect(() => {
    if (isHydratedRef.current) {
      saveReadLaterItems(state.items);
    }
  }, [state.items]);

  const addItem = useCallback(
    (item: { id: number; title: string; summary: string; image: string }) => {
      dispatch({ type: 'ADD_ITEM', payload: item });
    },
    [],
  );

  const removeItem = useCallback((id: number) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  }, []);

  const markRead = useCallback((id: number) => {
    dispatch({ type: 'MARK_READ', payload: { id } });
  }, []);

  const markUnread = useCallback((id: number) => {
    dispatch({ type: 'MARK_UNREAD', payload: { id } });
  }, []);

  const clearRead = useCallback(() => {
    dispatch({ type: 'CLEAR_READ' });
  }, []);

  const getStatus = useCallback(
    (id: number): ReadLaterStatus => {
      const item = state.items[id];
      return item ? item.status : 'none';
    },
    [state.items],
  );

  return (
    <ReadLaterContext.Provider
      value={{ state, dispatch, addItem, removeItem, markRead, markUnread, clearRead, getStatus }}
    >
      {children}
    </ReadLaterContext.Provider>
  );
}
