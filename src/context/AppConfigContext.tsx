import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { cacheService } from '@/src/services/cacheService';
import { checkVersion, ConfigResponse, Announcement } from '@/src/services/configService';
import { checkConnectivity } from '@/src/services/network';
import { CURRENT_SCHEMA_VERSION, VERSION_CHECK_INTERVALS } from '@/src/services/config';

// ─── 类型定义 ─────────────────────────────────────────────

interface AppConfigState {
  schemaVersion: number;
  serverSchemaVersion: number;
  hasUpdate: boolean;
  forceRefresh: boolean;
  announcements: Announcement[];
  dismissedAnnouncementIds: string[];
  isFromCache: boolean;
  isOffline: boolean;
  lastCheckTime: number;
  isLoading: boolean;
}

interface AppConfigContextValue extends AppConfigState {
  checkVersion: (minInterval?: number) => Promise<void>;
  refreshContent: () => Promise<void>;
  clearCache: () => Promise<void>;
  dismissAnnouncement: (id: string) => void;
  getCacheSize: () => Promise<string>;
  setFromCache: (v: boolean) => void;
}

// ─── 初始状态 ─────────────────────────────────────────────

const initialState: AppConfigState = {
  schemaVersion: CURRENT_SCHEMA_VERSION,
  serverSchemaVersion: CURRENT_SCHEMA_VERSION,
  hasUpdate: false,
  forceRefresh: false,
  announcements: [],
  dismissedAnnouncementIds: [],
  isFromCache: false,
  isOffline: false,
  lastCheckTime: 0,
  isLoading: false,
};

// ─── Reducer ──────────────────────────────────────────────

type Action =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'VERSION_CHECKED'; payload: ConfigResponse }
  | { type: 'REFRESH_DONE' }
  | { type: 'CACHE_CLEARED' }
  | { type: 'DISMISS_ANNOUNCEMENT'; payload: string }
  | { type: 'SET_OFFLINE'; payload: boolean }
  | { type: 'SET_FROM_CACHE'; payload: boolean }
  | { type: 'RESTORE_STATE'; payload: Partial<AppConfigState> };

function reducer(state: AppConfigState, action: Action): AppConfigState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };

    case 'VERSION_CHECKED': {
      const resp = action.payload;
      const hasUpdate = resp.schemaVersion > state.schemaVersion;
      return {
        ...state,
        serverSchemaVersion: resp.schemaVersion,
        hasUpdate,
        forceRefresh: resp.forceRefresh,
        announcements: resp.announcements,
        lastCheckTime: Date.now(),
        isLoading: false,
      };
    }

    case 'REFRESH_DONE':
      return {
        ...state,
        schemaVersion: state.serverSchemaVersion,
        hasUpdate: false,
        forceRefresh: false,
        isLoading: false,
      };

    case 'CACHE_CLEARED':
      return {
        ...state,
        isFromCache: false,
        isLoading: false,
      };

    case 'DISMISS_ANNOUNCEMENT':
      return {
        ...state,
        dismissedAnnouncementIds: [...state.dismissedAnnouncementIds, action.payload],
      };

    case 'SET_OFFLINE':
      return { ...state, isOffline: action.payload };

    case 'SET_FROM_CACHE':
      return { ...state, isFromCache: action.payload };

    case 'RESTORE_STATE':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────

const AppConfigContext = createContext<AppConfigContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────

export function AppConfigProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const lastCheckRef = useRef(0);

  /**
   * 带去重的版本检查
   * @param minInterval 最小间隔（毫秒），默认 0 表示不限制
   */
  const doCheckVersion = useCallback(async (minInterval: number = 0) => {
    const now = Date.now();
    if (minInterval > 0 && now - lastCheckRef.current < minInterval) {
      console.log('[AppConfig] 版本检查跳过（去重间隔内）');
      return;
    }

    dispatch({ type: 'SET_LOADING', payload: true });
    lastCheckRef.current = now;

    try {
      const online = await checkConnectivity();
      dispatch({ type: 'SET_OFFLINE', payload: !online });

      if (!online) {
        dispatch({ type: 'SET_LOADING', payload: false });
        return;
      }

      const config = await checkVersion();
      dispatch({ type: 'VERSION_CHECKED', payload: config });

      // 持久化配置到 AsyncStorage
      await cacheService.set('config', config);

      // 如果需要强制刷新 → 清缓存
      if (config.forceRefresh) {
        await cacheService.clearAll();
        console.log('[AppConfig] 强制刷新：已清除所有缓存');
      }
    } catch (err) {
      console.warn('[AppConfig] 版本检查失败:', err);
      dispatch({ type: 'SET_OFFLINE', payload: true });
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  /** 公开的 checkVersion（设置页 / 下拉刷新用） */
  const publicCheckVersion = useCallback((minInterval: number = 0) => doCheckVersion(minInterval), [doCheckVersion]);

  /** 刷新内容：清缓存 + 更新本地 schema 版本 */
  const refreshContent = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      await cacheService.clearAll();
      dispatch({ type: 'REFRESH_DONE' });
    } catch (err) {
      console.warn('[AppConfig] 刷新内容失败:', err);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  /** 仅清缓存（设置页"清除缓存"按钮） */
  const clearCache = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      await cacheService.clearAll();
      dispatch({ type: 'CACHE_CLEARED' });
    } catch (err) {
      console.warn('[AppConfig] 清除缓存失败:', err);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  /** 关闭公告 */
  const dismissAnnouncement = useCallback((id: string) => {
    dispatch({ type: 'DISMISS_ANNOUNCEMENT', payload: id });
  }, []);

  /** 获取缓存大小 */
  const getCacheSize = useCallback(() => cacheService.getSize(), []);

  /** 设置缓存标记 */
  const setFromCache = useCallback((v: boolean) => {
    dispatch({ type: 'SET_FROM_CACHE', payload: v });
  }, []);

  // ─── 初始化：从 AsyncStorage 恢复 → 后台检查 ───────────
  useEffect(() => {
    (async () => {
      try {
        const cached = await cacheService.get<ConfigResponse>('config');
        if (cached) {
          dispatch({
            type: 'RESTORE_STATE',
            payload: {
              serverSchemaVersion: cached.schemaVersion,
              announcements: cached.announcements,
              hasUpdate: cached.schemaVersion > CURRENT_SCHEMA_VERSION,
              forceRefresh: cached.forceRefresh,
            },
          });
        }
      } catch {
        // 静默处理
      }

      // 后台检查最新版本
      doCheckVersion(0);
    })();
  }, [doCheckVersion]);

  // ─── AppState 监听：前台恢复时检查 ─────────────────
  useEffect(() => {
    const handler = (nextState: AppStateStatus) => {
      if (nextState === 'active') {
        doCheckVersion(VERSION_CHECK_INTERVALS.APP_FOREGROUND);
      }
    };

    const sub = AppState.addEventListener('change', handler);
    return () => sub.remove();
  }, [doCheckVersion]);

  const value: AppConfigContextValue = {
    ...state,
    checkVersion: publicCheckVersion,
    refreshContent,
    clearCache,
    dismissAnnouncement,
    getCacheSize,
    setFromCache,
  };

  return <AppConfigContext.Provider value={value}>{children}</AppConfigContext.Provider>;
}

// ─── Hook ─────────────────────────────────────────────────

export function useAppConfig(): AppConfigContextValue {
  const ctx = useContext(AppConfigContext);
  if (!ctx) {
    throw new Error('useAppConfig must be used within AppConfigProvider');
  }
  return ctx;
}
