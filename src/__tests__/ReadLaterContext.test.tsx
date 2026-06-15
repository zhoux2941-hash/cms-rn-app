import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { ReadLaterProvider, useReadLater } from '../context/ReadLaterContext';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

import AsyncStorage from '@react-native-async-storage/async-storage';

const mockedStorage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

let hookResult: ReturnType<typeof useReadLater>;

function TestComponent() {
  hookResult = useReadLater();
  return null;
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe('ReadLaterProvider', () => {
  it('provides initial empty state on mount', async () => {
    mockedStorage.getItem.mockResolvedValue(null);

    await act(async () => {
      renderer.create(
        <ReadLaterProvider>
          <TestComponent />
        </ReadLaterProvider>
      );
    });

    expect(hookResult.items).toEqual([]);
    expect(hookResult.unreadCount).toBe(0);
    expect(hookResult.readCount).toBe(0);
    expect(hookResult.totalCount).toBe(0);
    expect(hookResult.isLoading).toBe(false);
  });

  it('hydrates from AsyncStorage on mount', async () => {
    const stored = [
      {
        newsId: 1,
        title: 'Stored',
        summary: 'S',
        image: 'I',
        status: 'unread',
        addedAt: '2026-06-15T10:00:00.000Z',
      },
    ];
    mockedStorage.getItem.mockResolvedValue(JSON.stringify(stored));

    await act(async () => {
      renderer.create(
        <ReadLaterProvider>
          <TestComponent />
        </ReadLaterProvider>
      );
    });

    expect(hookResult.items).toHaveLength(1);
    expect(hookResult.items[0].newsId).toBe(1);
    expect(hookResult.unreadCount).toBe(1);
  });

  it('toggleItem dispatches and persists', async () => {
    mockedStorage.getItem.mockResolvedValue(null);

    let tree: renderer.ReactTestRenderer;
    await act(async () => {
      tree = renderer.create(
        <ReadLaterProvider>
          <TestComponent />
        </ReadLaterProvider>
      );
    });

    await act(async () => {
      await hookResult.toggleItem({
        newsId: 10,
        title: 'New',
        summary: 'Sum',
        image: 'Img',
      });
    });

    expect(hookResult.items).toHaveLength(1);
    expect(hookResult.items[0].newsId).toBe(10);
    expect(mockedStorage.setItem).toHaveBeenCalled();
  });

  it('batchClearRead removes read items and persists', async () => {
    const stored = [
      {
        newsId: 1,
        title: 'Unread',
        summary: 'S',
        image: 'I',
        status: 'unread',
        addedAt: '2026-06-15T10:00:00.000Z',
      },
      {
        newsId: 2,
        title: 'Read',
        summary: 'S',
        image: 'I',
        status: 'read',
        addedAt: '2026-06-14T08:00:00.000Z',
        readAt: '2026-06-15T09:00:00.000Z',
      },
    ];
    mockedStorage.getItem.mockResolvedValue(JSON.stringify(stored));

    await act(async () => {
      renderer.create(
        <ReadLaterProvider>
          <TestComponent />
        </ReadLaterProvider>
      );
    });

    expect(hookResult.items).toHaveLength(2);

    await act(async () => {
      await hookResult.batchClearRead();
    });

    expect(hookResult.items).toHaveLength(1);
    expect(hookResult.items[0].newsId).toBe(1);
    expect(mockedStorage.setItem).toHaveBeenCalled();
  });
});
