import { ReadLaterState, ReadLaterAction } from './types';

export const initialState: ReadLaterState = {
  items: {},
  isHydrated: false,
};

export function readLaterReducer(state: ReadLaterState, action: ReadLaterAction): ReadLaterState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { id, title, summary, image } = action.payload;
      if (state.items[id]) return state; // idempotent
      return {
        ...state,
        items: {
          ...state.items,
          [id]: { id, title, summary, image, status: 'unread', addedAt: Date.now() },
        },
      };
    }
    case 'REMOVE_ITEM': {
      const { id } = action.payload;
      if (!state.items[id]) return state;
      const { [id]: _, ...rest } = state.items;
      return { ...state, items: rest };
    }
    case 'MARK_READ': {
      const { id } = action.payload;
      const item = state.items[id];
      if (!item || item.status === 'read') return state;
      return {
        ...state,
        items: { ...state.items, [id]: { ...item, status: 'read' } },
      };
    }
    case 'MARK_UNREAD': {
      const { id } = action.payload;
      const item = state.items[id];
      if (!item || item.status === 'unread') return state;
      return {
        ...state,
        items: { ...state.items, [id]: { ...item, status: 'unread' } },
      };
    }
    case 'CLEAR_READ': {
      const filtered: Record<number, typeof state.items[number]> = {};
      for (const [key, item] of Object.entries(state.items)) {
        if (item.status === 'unread') {
          filtered[Number(key)] = item;
        }
      }
      return { ...state, items: filtered };
    }
    case 'HYDRATE': {
      return { items: action.payload.items, isHydrated: true };
    }
    default:
      return state;
  }
}
