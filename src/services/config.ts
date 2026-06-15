export const API_BASE_URL = 'https://your-api-domain.com/api';

export const API_ENDPOINTS = {
  // ── 多源聚合接口 ──
  ARTICLE_LIST: '/articles',
  ARTICLE_DETAIL: '/articles/detail',
  SOURCE_VERSIONS: '/articles/versions',
  SOURCE_VERSION_DETAIL: '/articles/version-detail',

  // ── 分类 ──
  CATEGORIES: '/categories',

  // ── 旧接口（deprecated） ──
  /** @deprecated */
  NEWS_LIST: '/news/list',
  /** @deprecated */
  NEWS_DETAIL: '/news/detail',
};
