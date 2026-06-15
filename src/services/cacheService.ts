import AsyncStorage from '@react-native-async-storage/async-storage';
import { CACHE_PREFIX, CURRENT_SCHEMA_VERSION } from './config';

/** 缓存条目结构 */
export interface CacheEntry<T> {
  data: T;
  schemaVersion: number;
  timestamp: number;
}

/**
 * 缓存服务 — AsyncStorage 封装
 * 所有 key 自动添加 @cms: 前缀
 */
export const cacheService = {
  /** 写入缓存（自动附加 schema 版本和时间戳） */
  async set<T>(key: string, data: T): Promise<void> {
    const entry: CacheEntry<T> = {
      data,
      schemaVersion: CURRENT_SCHEMA_VERSION,
      timestamp: Date.now(),
    };
    await AsyncStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(entry));
  },

  /**
   * 读取缓存
   * @returns 有效条目返回 data，版本不匹配或不存在返回 null
   */
  async get<T>(key: string, ttl?: number): Promise<T | null> {
    const raw = await AsyncStorage.getItem(`${CACHE_PREFIX}${key}`);
    if (!raw) return null;

    try {
      const entry: CacheEntry<T> = JSON.parse(raw);

      // 版本不匹配 → 无效
      if (entry.schemaVersion !== CURRENT_SCHEMA_VERSION) {
        await AsyncStorage.removeItem(`${CACHE_PREFIX}${key}`);
        return null;
      }

      // TTL 过期检查
      if (ttl && Date.now() - entry.timestamp > ttl) {
        return null;
      }

      return entry.data;
    } catch {
      return null;
    }
  },

  /**
   * 读取过期缓存（离线回退用）
   * 忽略 TTL，仅检查 schema 版本
   */
  async getStale<T>(key: string): Promise<T | null> {
    const raw = await AsyncStorage.getItem(`${CACHE_PREFIX}${key}`);
    if (!raw) return null;

    try {
      const entry: CacheEntry<T> = JSON.parse(raw);
      if (entry.schemaVersion !== CURRENT_SCHEMA_VERSION) return null;
      return entry.data;
    } catch {
      return null;
    }
  },

  /** 删除指定缓存 */
  async remove(key: string): Promise<void> {
    await AsyncStorage.removeItem(`${CACHE_PREFIX}${key}`);
  },

  /** 清除所有 @cms: 开头的缓存 */
  async clearAll(): Promise<void> {
    const allKeys = await AsyncStorage.getAllKeys();
    const cmsKeys = allKeys.filter((k) => k.startsWith(CACHE_PREFIX));
    if (cmsKeys.length > 0) {
      await AsyncStorage.multiRemove(cmsKeys);
    }
  },

  /** 计算缓存大小（返回人类可读字符串） */
  async getSize(): Promise<string> {
    const allKeys = await AsyncStorage.getAllKeys();
    const cmsKeys = allKeys.filter((k) => k.startsWith(CACHE_PREFIX));

    let totalBytes = 0;
    for (const key of cmsKeys) {
      const value = await AsyncStorage.getItem(key);
      if (value) {
        // 粗略估算: UTF-16 每字符 2 字节
        totalBytes += (key.length + value.length) * 2;
      }
    }

    if (totalBytes < 1024) return `${totalBytes} B`;
    if (totalBytes < 1024 * 1024) return `${(totalBytes / 1024).toFixed(1)} KB`;
    return `${(totalBytes / (1024 * 1024)).toFixed(1)} MB`;
  },

  /** 获取缓存条目数量 */
  async getCount(): Promise<number> {
    const allKeys = await AsyncStorage.getAllKeys();
    return allKeys.filter((k) => k.startsWith(CACHE_PREFIX)).length;
  },
};
