export type ReadLaterStatus = 'none' | 'unread' | 'read';

export interface ReadLaterItem {
  id: number;
  title: string;
  summary: string;
  image: string;
  status: 'unread' | 'read';
  addedAt: number;
}

export interface ReadLaterState {
  items: Record<number, ReadLaterItem>;
  isHydrated: boolean;
}

export type ReadLaterAction =
  | { type: 'ADD_ITEM'; payload: { id: number; title: string; summary: string; image: string } }
  | { type: 'REMOVE_ITEM'; payload: { id: number } }
  | { type: 'MARK_READ'; payload: { id: number } }
  | { type: 'MARK_UNREAD'; payload: { id: number } }
  | { type: 'CLEAR_READ' }
  | { type: 'HYDRATE'; payload: { items: Record<number, ReadLaterItem> } };
