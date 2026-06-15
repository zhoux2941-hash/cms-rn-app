import React, { createContext, useContext, useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { cacheService } from '../services/cacheService';
import { versionService } from '../services/versionService';
import { CacheInfo, VersionState } from '../types/version';

const EMPTY_CACHE_INFO: CacheInfo = { schemaVersion: null, entryCount: 0, lastUpdated: null };

const VersionContext = createContext<VersionState | undefined>(undefined);

export function useVersionContext(): VersionState {
  const ctx = useContext(VersionContext);
  if (ctx === undefined) {
    throw new Error('useVersionContext must be used within a VersionProvider');
  }
  return ctx;
}

export function VersionProvider({ children }: { children: React.ReactNode }) {
  const [currentSchemaVersion, setCurrentSchemaVersion] = useState<number | null>(null);
  const [latestSchemaVersion, setLatestSchemaVersion] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [cacheInfo, setCacheInfo] = useState<CacheInfo>(EMPTY_CACHE_INFO);
  const [bannerDismissedForVersion, setBannerDismissedForVersion] = useState<number | null>(null);
  const checkingRef = useRef(false);

  useEffect(() => {
    async function init() {
      const [storedVersion, dismissedVersion, info] = await Promise.all([
        cacheService.getSchemaVersion(),
        cacheService.getBannerDismissedVersion(),
        cacheService.getCacheInfo(),
      ]);
      setCurrentSchemaVersion(storedVersion);
      setBannerDismissedForVersion(dismissedVersion);
      setCacheInfo(info);
    }
    init();
  }, []);

  const refreshCacheInfo = useCallback(async () => {
    const info = await cacheService.getCacheInfo();
    setCacheInfo(info);
  }, []);

  const checkForUpdate = useCallback(async () => {
    if (checkingRef.current) return;
    checkingRef.current = true;
    setIsChecking(true);
    try {
      const result = await versionService.checkVersion();
      setLatestSchemaVersion(result.schemaVersion);
      setAnnouncement(result.announcement ?? null);

      const invalidated = await cacheService.invalidateIfVersionChanged(result.schemaVersion);
      if (invalidated) {
        setCurrentSchemaVersion(result.schemaVersion);
      } else {
        const stored = await cacheService.getSchemaVersion();
        setCurrentSchemaVersion(stored);
      }
      await refreshCacheInfo();
    } catch (e) {
      console.warn('checkForUpdate failed:', e);
    } finally {
      setIsChecking(false);
      checkingRef.current = false;
    }
  }, [refreshCacheInfo]);

  // Auto-check on mount
  useEffect(() => {
    checkForUpdate();
  }, [checkForUpdate]);

  const dismissBanner = useCallback(() => {
    if (latestSchemaVersion !== null) {
      setBannerDismissedForVersion(latestSchemaVersion);
      cacheService.setBannerDismissedVersion(latestSchemaVersion);
    }
  }, [latestSchemaVersion]);

  const clearCache = useCallback(async () => {
    await cacheService.clearAllContent();
    await refreshCacheInfo();
  }, [refreshCacheInfo]);

  const refreshContent = useCallback(async () => {
    await cacheService.clearAllContent();
    await checkForUpdate();
  }, [checkForUpdate]);

  const hasUpdate = useMemo(
    () =>
      latestSchemaVersion !== null &&
      currentSchemaVersion !== null &&
      latestSchemaVersion > currentSchemaVersion,
    [latestSchemaVersion, currentSchemaVersion]
  );

  const value = useMemo<VersionState>(
    () => ({
      currentSchemaVersion,
      latestSchemaVersion,
      hasUpdate,
      announcement,
      isChecking,
      cacheInfo,
      bannerDismissedForVersion,
      checkForUpdate,
      dismissBanner,
      clearCache,
      refreshContent,
    }),
    [
      currentSchemaVersion,
      latestSchemaVersion,
      hasUpdate,
      announcement,
      isChecking,
      cacheInfo,
      bannerDismissedForVersion,
      checkForUpdate,
      dismissBanner,
      clearCache,
      refreshContent,
    ]
  );

  return <VersionContext.Provider value={value}>{children}</VersionContext.Provider>;
}
