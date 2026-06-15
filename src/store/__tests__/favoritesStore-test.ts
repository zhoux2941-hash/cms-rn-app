import { describe, it, expect, beforeEach, jest } from '@jest/globals';
import { favoritesStore } from '../favoritesStore';
import type { FavoriteItem } from '../favoritesStore';

const itemA: FavoriteItem = { id: 1, title: 'A', summary: 'sa', image: 'ia' };
const itemB: FavoriteItem = { id: 2, title: 'B', summary: 'sb', image: 'ib' };

beforeEach(() => {
  // store 是模块级单例，逐条清空，避免引入 test-only API
  favoritesStore
    .getAll()
    .slice()
    .forEach((i) => favoritesStore.remove(i.id));
});

describe('favoritesStore', () => {
  it('收藏后 isFavorite 为 true 且进入列表', () => {
    favoritesStore.add(itemA);
    expect(favoritesStore.isFavorite(1)).toBe(true);
    expect(favoritesStore.getAll()).toHaveLength(1);
  });

  it('重复收藏同一 id 不写脏数据（去重）', () => {
    favoritesStore.add(itemA);
    favoritesStore.add(itemA);
    favoritesStore.add({ ...itemA, title: '同 id 不同对象' });
    expect(favoritesStore.getAll()).toHaveLength(1);
    // 首次写入保留，后续重复写入被忽略
    expect(favoritesStore.getAll()[0].title).toBe('A');
  });

  it('取消收藏后 isFavorite 为 false 且移出列表', () => {
    favoritesStore.add(itemA);
    favoritesStore.remove(1);
    expect(favoritesStore.isFavorite(1)).toBe(false);
    expect(favoritesStore.getAll()).toHaveLength(0);
  });

  it('toggle 两次回到未收藏', () => {
    favoritesStore.toggle(itemA);
    expect(favoritesStore.isFavorite(1)).toBe(true);
    favoritesStore.toggle(itemA);
    expect(favoritesStore.isFavorite(1)).toBe(false);
  });

  it('订阅者在增删时各收到一次通知，取消订阅后不再收到（多入口同步的机制）', () => {
    const listener = jest.fn();
    const unsubscribe = favoritesStore.subscribe(listener);

    favoritesStore.add(itemA); // 通知 +1
    favoritesStore.add(itemA); // 去重，不通知
    favoritesStore.remove(1); // 通知 +1
    favoritesStore.remove(1); // 已无，不通知
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    favoritesStore.add(itemB);
    expect(listener).toHaveBeenCalledTimes(2); // 取消订阅后不再触发
  });

  it('快照引用未变更时稳定，变更后改变（useSyncExternalStore 前提）', () => {
    const s1 = favoritesStore.getSnapshot();
    const s2 = favoritesStore.getSnapshot();
    expect(s2).toBe(s1); // 未变更 → 同一引用，避免无限重渲染

    favoritesStore.add(itemA);
    const s3 = favoritesStore.getSnapshot();
    expect(s3).not.toBe(s1); // 变更 → 新引用，驱动各入口同步更新
  });
});
