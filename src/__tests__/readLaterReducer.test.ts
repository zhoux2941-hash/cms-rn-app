import {
  readLaterReducer,
  initialState,
  ReadLaterState,
  ReadLaterItem,
} from '../types/readLater';

const makeItem = (overrides: Partial<ReadLaterItem> = {}): ReadLaterItem => ({
  newsId: 1,
  title: 'Test',
  summary: 'Summary',
  image: 'https://example.com/img.jpg',
  status: 'unread',
  addedAt: '2026-06-15T10:00:00.000Z',
  ...overrides,
});

describe('readLaterReducer', () => {
  describe('HYDRATE', () => {
    it('replaces items with payload', () => {
      const items = [makeItem({ newsId: 1 }), makeItem({ newsId: 2 })];
      const result = readLaterReducer(initialState, {
        type: 'HYDRATE',
        payload: items,
      });
      expect(result.items).toEqual(items);
    });

    it('sets isLoading to false', () => {
      const result = readLaterReducer(initialState, {
        type: 'HYDRATE',
        payload: [],
      });
      expect(result.isLoading).toBe(false);
    });
  });

  describe('SET_LOADING', () => {
    it('updates isLoading flag', () => {
      const result = readLaterReducer(initialState, {
        type: 'SET_LOADING',
        payload: false,
      });
      expect(result.isLoading).toBe(false);
    });
  });

  describe('TOGGLE', () => {
    it('adds new item as unread when not in list', () => {
      const result = readLaterReducer(initialState, {
        type: 'TOGGLE',
        payload: { newsId: 1, title: 'A', summary: 'B', image: 'C' },
      });
      expect(result.items).toHaveLength(1);
      expect(result.items[0].status).toBe('unread');
      expect(result.items[0].newsId).toBe(1);
    });

    it('sets addedAt timestamp on add', () => {
      const before = new Date().toISOString();
      const result = readLaterReducer(initialState, {
        type: 'TOGGLE',
        payload: { newsId: 1, title: 'A', summary: 'B', image: 'C' },
      });
      const after = new Date().toISOString();
      expect(result.items[0].addedAt >= before).toBe(true);
      expect(result.items[0].addedAt <= after).toBe(true);
    });

    it('prepends new items (newest first)', () => {
      const state1 = readLaterReducer(initialState, {
        type: 'TOGGLE',
        payload: { newsId: 1, title: 'First', summary: '', image: '' },
      });
      const state2 = readLaterReducer(state1, {
        type: 'TOGGLE',
        payload: { newsId: 2, title: 'Second', summary: '', image: '' },
      });
      expect(state2.items[0].newsId).toBe(2);
      expect(state2.items[1].newsId).toBe(1);
    });

    it('marks unread item as read and sets readAt', () => {
      const state = readLaterReducer(initialState, {
        type: 'TOGGLE',
        payload: { newsId: 1, title: 'A', summary: 'B', image: 'C' },
      });
      expect(state.items[0].status).toBe('unread');

      const result = readLaterReducer(state, {
        type: 'TOGGLE',
        payload: { newsId: 1, title: 'A', summary: 'B', image: 'C' },
      });
      expect(result.items[0].status).toBe('read');
      expect(result.items[0].readAt).toBeDefined();
    });

    it('removes read item from list', () => {
      const state: ReadLaterState = {
        items: [makeItem({ newsId: 1, status: 'read' })],
        isLoading: false,
      };
      const result = readLaterReducer(state, {
        type: 'TOGGLE',
        payload: { newsId: 1, title: 'A', summary: 'B', image: 'C' },
      });
      expect(result.items).toHaveLength(0);
    });

    it('cycles through full lifecycle: not-in-list → unread → read → removed', () => {
      const payload = { newsId: 42, title: 'X', summary: 'Y', image: 'Z' };

      // not in list → add as unread
      const s1 = readLaterReducer(initialState, { type: 'TOGGLE', payload });
      expect(s1.items).toHaveLength(1);
      expect(s1.items[0].status).toBe('unread');

      // unread → mark read
      const s2 = readLaterReducer(s1, { type: 'TOGGLE', payload });
      expect(s2.items).toHaveLength(1);
      expect(s2.items[0].status).toBe('read');

      // read → remove
      const s3 = readLaterReducer(s2, { type: 'TOGGLE', payload });
      expect(s3.items).toHaveLength(0);
    });
  });

  describe('MARK_READ', () => {
    it('marks unread item as read', () => {
      const state: ReadLaterState = {
        items: [makeItem({ newsId: 1, status: 'unread' })],
        isLoading: false,
      };
      const result = readLaterReducer(state, {
        type: 'MARK_READ',
        payload: { newsId: 1 },
      });
      expect(result.items[0].status).toBe('read');
      expect(result.items[0].readAt).toBeDefined();
    });

    it('is no-op for already-read item', () => {
      const state: ReadLaterState = {
        items: [
          makeItem({ newsId: 1, status: 'read', readAt: '2026-06-15T09:00:00.000Z' }),
        ],
        isLoading: false,
      };
      const result = readLaterReducer(state, {
        type: 'MARK_READ',
        payload: { newsId: 1 },
      });
      expect(result.items[0].readAt).toBe('2026-06-15T09:00:00.000Z');
    });

    it('is no-op for item not in list', () => {
      const result = readLaterReducer(initialState, {
        type: 'MARK_READ',
        payload: { newsId: 999 },
      });
      expect(result.items).toHaveLength(0);
    });
  });

  describe('REMOVE', () => {
    it('removes item regardless of status', () => {
      const state: ReadLaterState = {
        items: [
          makeItem({ newsId: 1, status: 'unread' }),
          makeItem({ newsId: 2, status: 'read' }),
        ],
        isLoading: false,
      };

      const r1 = readLaterReducer(state, {
        type: 'REMOVE',
        payload: { newsId: 1 },
      });
      expect(r1.items).toHaveLength(1);
      expect(r1.items[0].newsId).toBe(2);

      const r2 = readLaterReducer(state, {
        type: 'REMOVE',
        payload: { newsId: 2 },
      });
      expect(r2.items).toHaveLength(1);
      expect(r2.items[0].newsId).toBe(1);
    });

    it('is no-op for item not in list', () => {
      const state: ReadLaterState = {
        items: [makeItem({ newsId: 1 })],
        isLoading: false,
      };
      const result = readLaterReducer(state, {
        type: 'REMOVE',
        payload: { newsId: 999 },
      });
      expect(result.items).toHaveLength(1);
    });
  });

  describe('BATCH_CLEAR_READ', () => {
    it('removes all read items, keeps all unread items', () => {
      const state: ReadLaterState = {
        items: [
          makeItem({ newsId: 1, status: 'unread' }),
          makeItem({ newsId: 2, status: 'read' }),
          makeItem({ newsId: 3, status: 'unread' }),
          makeItem({ newsId: 4, status: 'read' }),
        ],
        isLoading: false,
      };
      const result = readLaterReducer(state, { type: 'BATCH_CLEAR_READ' });
      expect(result.items).toHaveLength(2);
      expect(result.items.map((i) => i.newsId)).toEqual([1, 3]);
    });

    it('is no-op when no read items exist', () => {
      const state: ReadLaterState = {
        items: [
          makeItem({ newsId: 1, status: 'unread' }),
          makeItem({ newsId: 2, status: 'unread' }),
        ],
        isLoading: false,
      };
      const result = readLaterReducer(state, { type: 'BATCH_CLEAR_READ' });
      expect(result.items).toHaveLength(2);
    });

    it('clears everything when all items are read', () => {
      const state: ReadLaterState = {
        items: [
          makeItem({ newsId: 1, status: 'read' }),
          makeItem({ newsId: 2, status: 'read' }),
        ],
        isLoading: false,
      };
      const result = readLaterReducer(state, { type: 'BATCH_CLEAR_READ' });
      expect(result.items).toHaveLength(0);
    });
  });

  describe('ordering', () => {
    it('MARK_READ preserves item position in list', () => {
      const state: ReadLaterState = {
        items: [
          makeItem({ newsId: 1, status: 'unread' }),
          makeItem({ newsId: 2, status: 'unread' }),
          makeItem({ newsId: 3, status: 'unread' }),
        ],
        isLoading: false,
      };
      const result = readLaterReducer(state, {
        type: 'MARK_READ',
        payload: { newsId: 2 },
      });
      expect(result.items.map((i) => i.newsId)).toEqual([1, 2, 3]);
      expect(result.items[1].status).toBe('read');
    });
  });
});
