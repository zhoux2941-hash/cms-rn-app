import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { NewsItem } from '@/src/types/news';
import { newsService } from '@/src/services/newsService';

// ── State ──

interface SearchState {
  query: string;
  results: NewsItem[];
  page: number;
  hasMore: boolean;
  total: number;
  isLoading: boolean;
  hasSearched: boolean;
}

const initialState: SearchState = {
  query: '',
  results: [],
  page: 0,
  hasMore: false,
  total: 0,
  isLoading: false,
  hasSearched: false,
};

// ── Actions ──

type SearchAction =
  | { type: 'SET_QUERY_TEXT'; payload: string }
  | { type: 'SEARCH_START' }
  | { type: 'SEARCH_SUCCESS'; payload: { items: NewsItem[]; total: number; hasMore: boolean; page: number } }
  | { type: 'LOAD_MORE_SUCCESS'; payload: { items: NewsItem[]; total: number; hasMore: boolean; page: number } }
  | { type: 'CLEAR' };

function searchReducer(state: SearchState, action: SearchAction): SearchState {
  switch (action.type) {
    case 'SET_QUERY_TEXT':
      return { ...state, query: action.payload };
    case 'SEARCH_START':
      return { ...state, isLoading: true };
    case 'SEARCH_SUCCESS':
      return {
        ...state,
        results: action.payload.items,
        total: action.payload.total,
        hasMore: action.payload.hasMore,
        page: action.payload.page,
        isLoading: false,
        hasSearched: true,
      };
    case 'LOAD_MORE_SUCCESS':
      return {
        ...state,
        results: [...state.results, ...action.payload.items],
        total: action.payload.total,
        hasMore: action.payload.hasMore,
        page: action.payload.page,
        isLoading: false,
      };
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
}

// ── Context ──

interface SearchContextValue {
  state: SearchState;
  search: (query: string) => Promise<void>;
  loadMore: () => Promise<void>;
  clearSearch: () => void;
  setQueryText: (text: string) => void;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

// ── Provider ──

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(searchReducer, initialState);

  const search = useCallback(async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    dispatch({ type: 'SEARCH_START' });
    try {
      const response = await newsService.searchNews(trimmed, 1);
      dispatch({
        type: 'SEARCH_SUCCESS',
        payload: {
          items: response.items,
          total: response.total,
          hasMore: response.hasMore,
          page: 1,
        },
      });
    } catch (error) {
      console.error('搜索失败:', error);
      dispatch({
        type: 'SEARCH_SUCCESS',
        payload: { items: [], total: 0, hasMore: false, page: 1 },
      });
    }
  }, []);

  const loadMore = useCallback(async () => {
    if (state.isLoading || !state.hasMore) return;

    dispatch({ type: 'SEARCH_START' });
    try {
      const nextPage = state.page + 1;
      const response = await newsService.searchNews(state.query, nextPage);
      dispatch({
        type: 'LOAD_MORE_SUCCESS',
        payload: {
          items: response.items,
          total: response.total,
          hasMore: response.hasMore,
          page: nextPage,
        },
      });
    } catch (error) {
      console.error('加载更多失败:', error);
      dispatch({ type: 'LOAD_MORE_SUCCESS', payload: { items: [], total: state.total, hasMore: false, page: state.page } });
    }
  }, [state.isLoading, state.hasMore, state.page, state.query, state.total]);

  const clearSearch = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  const setQueryText = useCallback((text: string) => {
    dispatch({ type: 'SET_QUERY_TEXT', payload: text });
  }, []);

  return (
    <SearchContext.Provider value={{ state, search, loadMore, clearSearch, setQueryText }}>
      {children}
    </SearchContext.Provider>
  );
}

// ── Hook ──

export function useSearch(): SearchContextValue {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}

// Export for testing
export { searchReducer, initialState };
export type { SearchState, SearchAction };
