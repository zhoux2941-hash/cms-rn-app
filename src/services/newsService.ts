import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';
import type { Article, ArticleDetail, SourceVersion } from '@/src/types/article';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

/**
 * 多源新闻聚合 API 服务
 *
 * 设计原则：
 * - 列表场景只返回 Article 层数据（不含 detail 正文）
 * - 详情场景返回 Article + 默认 SourceVersion.detail
 * - 切换来源时按需加载指定版本的 detail
 */
export const newsService = {
  /**
   * 获取文章列表（可选按分类筛选）
   * 返回 Article[] — 列表层数据，sourceVersions 中的 detail 字段为空
   */
  getArticleList: async (categoryId?: number): Promise<Article[]> => {
    const { data } = await api.get(API_ENDPOINTS.ARTICLE_LIST, {
      params: { categoryId },
    });
    return data;
  },

  /**
   * 获取文章详情（含默认来源版本的正文）
   */
  getArticleDetail: async (articleId: number): Promise<Article> => {
    const { data } = await api.get(`${API_ENDPOINTS.ARTICLE_DETAIL}/${articleId}`);
    return data;
  },

  /**
   * 获取指定来源版本的正文（切换来源时调用）
   */
  getSourceVersionDetail: async (versionId: string): Promise<ArticleDetail> => {
    const { data } = await api.get(`${API_ENDPOINTS.SOURCE_VERSION_DETAIL}/${versionId}`);
    return data;
  },

  /**
   * 获取文章所有来源版本列表（不含 detail 正文）
   */
  getSourceVersions: async (articleId: number): Promise<SourceVersion[]> => {
    const { data } = await api.get(`${API_ENDPOINTS.SOURCE_VERSIONS}/${articleId}`);
    return data;
  },

  /**
   * 获取分类列表
   */
  getCategories: async () => {
    const { data } = await api.get(API_ENDPOINTS.CATEGORIES);
    return data;
  },
};

// ─── 保留旧接口类型（deprecated） ───────────────────────

/** @deprecated 使用 Article 替代 */
export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
}

/** @deprecated 使用 Article + SourceVersion + ArticleDetail 替代 */
export interface NewsDetail {
  id: number;
  title: string;
  content: string;
  publishTime: string;
  author: string;
  source: string;
  images: string[];
  tags: string[];
  readCount: number;
}
