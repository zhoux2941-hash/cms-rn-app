import { readLaterService } from '../services/readLaterService';
import { ReadLaterItem } from '../types/readLater';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

import AsyncStorage from '@react-native-async-storage/async-storage';

const mockedStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

const sampleItems: ReadLaterItem[] = [
  {
    newsId: 1,
    title: 'Article 1',
    summary: 'Summary 1',
    image: 'https://example.com/1.jpg',
    status: 'unread',
    addedAt: '2026-06-15T10:00:00.000Z',
  },
  {
    newsId: 2,
    title: 'Article 2',
    summary: 'Summary 2',
    image: 'https://example.com/2.jpg',
    status: 'read',
    addedAt: '2026-06-14T08:00:00.000Z',
    readAt: '2026-06-15T09:00:00.000Z',
  },
];

beforeEach(() => {
  jest.clearAllMocks();
});

describe('readLaterService', () => {
  describe('loadItems', () => {
    it('returns parsed items from stored JSON', async () => {
      mockedStorage.getItem.mockResolvedValue(JSON.stringify(sampleItems));
      const result = await readLaterService.loadItems();
      expect(result).toEqual(sampleItems);
    });

    it('returns empty array when storage is empty (null)', async () => {
      mockedStorage.getItem.mockResolvedValue(null);
      const result = await readLaterService.loadItems();
      expect(result).toEqual([]);
    });

    it('returns empty array on parse error (corrupt data)', async () => {
      mockedStorage.getItem.mockResolvedValue('not-valid-json{');
      const result = await readLaterService.loadItems();
      expect(result).toEqual([]);
    });

    it('calls getItem with correct key', async () => {
      mockedStorage.getItem.mockResolvedValue(null);
      await readLaterService.loadItems();
      expect(mockedStorage.getItem).toHaveBeenCalledWith('@readLaterItems');
    });
  });

  describe('saveItems', () => {
    it('calls setItem with correct key and JSON-stringified items', async () => {
      await readLaterService.saveItems(sampleItems);
      expect(mockedStorage.setItem).toHaveBeenCalledWith(
        '@readLaterItems',
        JSON.stringify(sampleItems)
      );
    });

    it('handles empty array', async () => {
      await readLaterService.saveItems([]);
      expect(mockedStorage.setItem).toHaveBeenCalledWith(
        '@readLaterItems',
        '[]'
      );
    });
  });

  describe('clearAll', () => {
    it('calls removeItem with correct key', async () => {
      await readLaterService.clearAll();
      expect(mockedStorage.removeItem).toHaveBeenCalledWith('@readLaterItems');
    });
  });
});
