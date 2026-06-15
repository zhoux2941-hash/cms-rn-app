import AsyncStorage from '@react-native-async-storage/async-storage';
import { CacheEntry, CacheInfo } from '../types/version';

const PREFIX = '@cms_cache:';

export const CACHE_KEYS = {
  SCHEMA_VERSION: `${PREFIX}schema_version`,
  BANNER_DISMISSED: `${PREFIX}banner_dismissed_version`,
  NEWS_LIST: `${PREFIX}news_list`,
  CATEGORIES: `${PREFIX}categories`,
  NEWS_DETAIL_PREFIX: `${PREFIX}news_detail:`,
} as const;

const META_KEYS: Set<string> = new Set([CACHE_KEYS.SCHEMA_VERSION, CACHE_KEYS.BANNER_DISMISSED]);

export const cacheService = {
  async getSchemaVersion(): Promise<number | null> {
    try {
      const val = await AsyncStorage.getItem(CACHE_KEYS.SCHEMA_VERSION);
      return val !== null ? parseInt(val, 10) : null;
    } catch (e) {
      console.warn('cacheService.getSchemaVersion failed:', e);
      return null;
    }
  },

  async setSchemaVersion(version: number): Promise<void> {
    try {
      await AsyncStorage.setItem(CACHE_KEYS.SCHEMA_VERSION, String(version));
    } catch (e) {
      console.warn('cacheService.setSchemaVersion failed:', e);
    }
  },

  async getCachedData<T>(key: string): Promise<CacheEntry<T> | null> {
    try {
      const raw = await AsyncStorage.getItem(key);
      if (raw === null) return null;
      return JSON.parse(raw) as CacheEntry<T>;
    } catch (e) {
      console.warn('cacheService.getCachedData failed:', e);
      return null;
    }
  },

  async setCachedData<T>(key: string, data: T, schemaVersion: number): Promise<void> {
    try {
      const entry: CacheEntry<T> = { data, schemaVersion, cachedAt: Date.now() };
      await AsyncStorage.setItem(key, JSON.stringify(entry));
    } catch (e) {
      console.warn('cacheService.setCachedData failed:', e);
    }
  },

  async clearAllContent(): Promise<void> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const contentKeys = allKeys.filter(
        (k) => k.startsWith(PREFIX) && !META_KEYS.has(k)
      );
      if (contentKeys.length > 0) {
        await AsyncStorage.multiRemove(contentKeys);
      }
    } catch (e) {
      console.warn('cacheService.clearAllContent failed:', e);
    }
  },

  async clearEverything(): Promise<void> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter((k) => k.startsWith(PREFIX));
      if (cacheKeys.length > 0) {
        await AsyncStorage.multiRemove(cacheKeys);
      }
    } catch (e) {
      console.warn('cacheService.clearEverything failed:', e);
    }
  },

  async getCacheInfo(): Promise<CacheInfo> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const contentKeys = allKeys.filter(
        (k) => k.startsWith(PREFIX) && !META_KEYS.has(k)
      );
      const schemaVersion = await cacheService.getSchemaVersion();

      let lastUpdated: number | null = null;
      const pairs = await AsyncStorage.multiGet(contentKeys);
      for (const [, val] of pairs) {
        if (val) {
          try {
            const entry = JSON.parse(val) as CacheEntry<unknown>;
            if (entry.cachedAt && (lastUpdated === null || entry.cachedAt > lastUpdated)) {
              lastUpdated = entry.cachedAt;
            }
          } catch { /* skip unparseable entries */ }
        }
      }

      return { schemaVersion, entryCount: contentKeys.length, lastUpdated };
    } catch (e) {
      console.warn('cacheService.getCacheInfo failed:', e);
      return { schemaVersion: null, entryCount: 0, lastUpdated: null };
    }
  },

  async getBannerDismissedVersion(): Promise<number | null> {
    try {
      const val = await AsyncStorage.getItem(CACHE_KEYS.BANNER_DISMISSED);
      return val !== null ? parseInt(val, 10) : null;
    } catch (e) {
      console.warn('cacheService.getBannerDismissedVersion failed:', e);
      return null;
    }
  },

  async setBannerDismissedVersion(version: number): Promise<void> {
    try {
      await AsyncStorage.setItem(CACHE_KEYS.BANNER_DISMISSED, String(version));
    } catch (e) {
      console.warn('cacheService.setBannerDismissedVersion failed:', e);
    }
  },

  async invalidateIfVersionChanged(newVersion: number): Promise<boolean> {
    try {
      const stored = await cacheService.getSchemaVersion();
      if (stored !== null && newVersion > stored) {
        await cacheService.clearAllContent();
        await cacheService.setSchemaVersion(newVersion);
        return true;
      }
      if (stored === null) {
        await cacheService.setSchemaVersion(newVersion);
      }
      return false;
    } catch (e) {
      console.warn('cacheService.invalidateIfVersionChanged failed:', e);
      return false;
    }
  },
};
