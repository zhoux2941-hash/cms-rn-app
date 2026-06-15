export const API_BASE_URL = 'https://your-api-domain.com/api';

export const API_ENDPOINTS = {
  NEWS_LIST: '/news/list',
  NEWS_DETAIL: '/news/detail',
  CATEGORIES: '/categories',
  CONFIG_CHECK: '/config/check',
};

/** 当前 App 内容 schema 版本 */
export const CURRENT_SCHEMA_VERSION = 1;

/** 缓存 TTL（毫秒） */
export const CACHE_TTL = {
  NEWS_LIST: 10 * 60 * 1000,       // 10 分钟
  NEWS_DETAIL: 30 * 60 * 1000,     // 30 分钟
  CATEGORIES: 60 * 60 * 1000,      // 60 分钟
  HOT_NEWS: 10 * 60 * 1000,        // 10 分钟
  CAROUSEL: 30 * 60 * 1000,        // 30 分钟
} as const;

/** 版本检查去重间隔（毫秒） */
export const VERSION_CHECK_INTERVALS = {
  PULL_REFRESH: 3 * 60 * 1000,     // 3 分钟
  SETTINGS_PAGE: 60 * 1000,        // 1 分钟
  APP_FOREGROUND: 5 * 60 * 1000,   // 5 分钟
} as const;

/** AsyncStorage key 前缀 */
export const CACHE_PREFIX = '@cms:';