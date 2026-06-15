export interface VersionInfo {
  schemaVersion: number;
  announcement?: string;
  timestamp: number;
  minAppVersion?: string;
}

export interface CacheEntry<T> {
  data: T;
  schemaVersion: number;
  cachedAt: number;
}

export interface CacheInfo {
  schemaVersion: number | null;
  entryCount: number;
  lastUpdated: number | null;
}

export interface VersionState {
  currentSchemaVersion: number | null;
  latestSchemaVersion: number | null;
  hasUpdate: boolean;
  announcement: string | null;
  isChecking: boolean;
  cacheInfo: CacheInfo;
  bannerDismissedForVersion: number | null;
  checkForUpdate: () => Promise<void>;
  dismissBanner: () => void;
  clearCache: () => Promise<void>;
  refreshContent: () => Promise<void>;
}
