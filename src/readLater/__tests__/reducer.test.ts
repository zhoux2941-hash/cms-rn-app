import { readLaterReducer, initialState } from '../reducer';
import { ReadLaterState, ReadLaterItem } from '../types';

const makeItem = (id: number, status: 'unread' | 'read' = 'unread'): ReadLaterItem => ({
  id,
  title: `News ${id}`,
  summary: `Summary ${id}`,
  image: `https://picsum.photos/200/200?random=${id}`,
  status,
  addedAt: 1000,
});

const stateWith = (...items: ReadLaterItem[]): ReadLaterState => ({
  items: Object.fromEntries(items.map((i) => [i.id, i])),
  isHydrated: true,
});

describe('readLaterReducer', () => {
  describe('ADD_ITEM', () => {
    it('adds a new item with status "unread"', () => {
      const result = readLaterReducer(initialState, {
        type: 'ADD_ITEM',
        payload: { id: 1, title: 'News 1', summary: 'Sum 1', image: 'img1' },
      });
      expect(result.items[1]).toBeDefined();
      expect(result.items[1].status).toBe('unread');
    });

    it('records addedAt timestamp', () => {
      const before = Date.now();
      const result = readLaterReducer(initialState, {
        type: 'ADD_ITEM',
        payload: { id: 1, title: 'N', summary: 'S', image: 'I' },
      });
      expect(result.items[1].addedAt).toBeGreaterThanOrEqual(before);
    });

    it('is idempotent — does not overwrite existing item', () => {
      const existing = stateWith(makeItem(1, 'read'));
      const result = readLaterReducer(existing, {
        type: 'ADD_ITEM',
        payload: { id: 1, title: 'New title', summary: 'New', image: 'New' },
      });
      expect(result).toBe(existing); // same reference — no change
      expect(result.items[1].status).toBe('read');
    });
  });

  describe('REMOVE_ITEM', () => {
    it('removes an unread item', () => {
      const state = stateWith(makeItem(1, 'unread'));
      const result = readLaterReducer(state, { type: 'REMOVE_ITEM', payload: { id: 1 } });
      expect(result.items[1]).toBeUndefined();
    });

    it('removes a read item', () => {
      const state = stateWith(makeItem(1, 'read'));
      const result = readLaterReducer(state, { type: 'REMOVE_ITEM', payload: { id: 1 } });
      expect(result.items[1]).toBeUndefined();
    });

    it('is a no-op when item is not in list', () => {
      const result = readLaterReducer(initialState, { type: 'REMOVE_ITEM', payload: { id: 99 } });
      expect(result).toBe(initialState);
    });
  });

  describe('MARK_READ', () => {
    it('transitions unread → read', () => {
      const state = stateWith(makeItem(1, 'unread'));
      const result = readLaterReducer(state, { type: 'MARK_READ', payload: { id: 1 } });
      expect(result.items[1].status).toBe('read');
    });

    it('is a no-op when already read', () => {
      const state = stateWith(makeItem(1, 'read'));
      const result = readLaterReducer(state, { type: 'MARK_READ', payload: { id: 1 } });
      expect(result).toBe(state);
    });

    it('is a no-op when item is not in list', () => {
      const result = readLaterReducer(initialState, { type: 'MARK_READ', payload: { id: 99 } });
      expect(result).toBe(initialState);
    });
  });

  describe('MARK_UNREAD', () => {
    it('transitions read → unread', () => {
      const state = stateWith(makeItem(1, 'read'));
      const result = readLaterReducer(state, { type: 'MARK_UNREAD', payload: { id: 1 } });
      expect(result.items[1].status).toBe('unread');
    });

    it('is a no-op when already unread', () => {
      const state = stateWith(makeItem(1, 'unread'));
      const result = readLaterReducer(state, { type: 'MARK_UNREAD', payload: { id: 1 } });
      expect(result).toBe(state);
    });

    it('is a no-op when item is not in list', () => {
      const result = readLaterReducer(initialState, { type: 'MARK_UNREAD', payload: { id: 99 } });
      expect(result).toBe(initialState);
    });
  });

  describe('CLEAR_READ', () => {
    it('removes all read items', () => {
      const state = stateWith(makeItem(1, 'read'), makeItem(2, 'read'));
      const result = readLaterReducer(state, { type: 'CLEAR_READ' });
      expect(Object.keys(result.items)).toHaveLength(0);
    });

    it('preserves unread items', () => {
      const state = stateWith(makeItem(1, 'unread'), makeItem(2, 'read'), makeItem(3, 'unread'));
      const result = readLaterReducer(state, { type: 'CLEAR_READ' });
      expect(Object.keys(result.items)).toHaveLength(2);
      expect(result.items[1]).toBeDefined();
      expect(result.items[3]).toBeDefined();
      expect(result.items[2]).toBeUndefined();
    });

    it('handles empty list gracefully', () => {
      const result = readLaterReducer(initialState, { type: 'CLEAR_READ' });
      expect(Object.keys(result.items)).toHaveLength(0);
    });
  });

  describe('HYDRATE', () => {
    it('replaces items with hydrated data', () => {
      const items = { 1: makeItem(1), 2: makeItem(2, 'read') };
      const result = readLaterReducer(initialState, { type: 'HYDRATE', payload: { items } });
      expect(result.items).toBe(items);
    });

    it('sets isHydrated to true', () => {
      const result = readLaterReducer(initialState, { type: 'HYDRATE', payload: { items: {} } });
      expect(result.isHydrated).toBe(true);
    });
  });
});
