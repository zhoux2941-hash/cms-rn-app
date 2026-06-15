export type ReadLaterStatus = 'unread' | 'read';

export interface ReadLaterItem {
  newsId: number;
  title: string;
  summary: string;
  image: string;
  status: ReadLaterStatus;
  addedAt: string;
  readAt?: string;
}

export interface ReadLaterState {
  items: ReadLaterItem[];
  isLoading: boolean;
}

export type ReadLaterAction =
  | { type: 'HYDRATE'; payload: ReadLaterItem[] }
  | {
      type: 'TOGGLE';
      payload: { newsId: number; title: string; summary: string; image: string };
    }
  | { type: 'MARK_READ'; payload: { newsId: number } }
  | { type: 'REMOVE'; payload: { newsId: number } }
  | { type: 'BATCH_CLEAR_READ' }
  | { type: 'SET_LOADING'; payload: boolean };

export const initialState: ReadLaterState = {
  items: [],
  isLoading: true,
};

export function readLaterReducer(
  state: ReadLaterState,
  action: ReadLaterAction
): ReadLaterState {
  switch (action.type) {
    case 'HYDRATE':
      return { items: action.payload, isLoading: false };

    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'TOGGLE': {
      const { newsId, title, summary, image } = action.payload;
      const existing = state.items.find((i) => i.newsId === newsId);

      if (!existing) {
        const newItem: ReadLaterItem = {
          newsId,
          title,
          summary,
          image,
          status: 'unread',
          addedAt: new Date().toISOString(),
        };
        return { ...state, items: [newItem, ...state.items] };
      }

      if (existing.status === 'unread') {
        return {
          ...state,
          items: state.items.map((i) =>
            i.newsId === newsId
              ? { ...i, status: 'read' as const, readAt: new Date().toISOString() }
              : i
          ),
        };
      }

      // status === 'read' → remove
      return {
        ...state,
        items: state.items.filter((i) => i.newsId !== newsId),
      };
    }

    case 'MARK_READ': {
      const { newsId } = action.payload;
      return {
        ...state,
        items: state.items.map((i) =>
          i.newsId === newsId && i.status === 'unread'
            ? { ...i, status: 'read' as const, readAt: new Date().toISOString() }
            : i
        ),
      };
    }

    case 'REMOVE': {
      const { newsId } = action.payload;
      return {
        ...state,
        items: state.items.filter((i) => i.newsId !== newsId),
      };
    }

    case 'BATCH_CLEAR_READ':
      return {
        ...state,
        items: state.items.filter((i) => i.status !== 'read'),
      };

    default:
      return state;
  }
}
