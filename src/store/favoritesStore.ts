import { useSyncExternalStore } from 'react';
import type { NewsItem } from '@/src/services/newsService';

// 统一字段契约：收藏项复用 NewsItem 的四字段，新闻卡片 / 详情页 / 个人页列表共用同一形状。
export type FavoriteItem = Pick<NewsItem, 'id' | 'title' | 'summary' | 'image'>;

// 单一数据源：按 id 存储，重复收藏天然去重，不写脏数据。
const items = new Map<number, FavoriteItem>();
const listeners = new Set<() => void>();

// 缓存快照，仅在发生变更时重建，保证未变更时引用稳定（useSyncExternalStore 的要求）。
let snapshot: FavoriteItem[] = [];

function emit() {
  snapshot = Array.from(items.values());
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): FavoriteItem[] {
  return snapshot;
}

export const favoritesStore = {
  isFavorite(id: number): boolean {
    return items.has(id);
  },
  getAll(): FavoriteItem[] {
    return snapshot;
  },
  add(item: FavoriteItem): void {
    if (items.has(item.id)) return; // 去重：重复收藏不写脏数据
    items.set(item.id, item);
    emit();
  },
  remove(id: number): void {
    if (!items.delete(id)) return; // 未收藏则不触发通知
    emit();
  },
  toggle(item: FavoriteItem): void {
    if (items.has(item.id)) {
      favoritesStore.remove(item.id);
    } else {
      favoritesStore.add(item);
    }
  },
  subscribe,
  getSnapshot,
};

// 所有入口通过这两个 hook 订阅同一个 store，任意一处 toggle 都会让全部订阅组件重渲染 → 多入口状态实时一致。
export function useFavorites(): FavoriteItem[] {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useIsFavorite(id: number): boolean {
  // 布尔值按值比较，无引用稳定性问题；第三参数用于 app/+html.tsx 的 web/SSR 渲染。
  const getter = () => items.has(id);
  return useSyncExternalStore(subscribe, getter, getter);
}
