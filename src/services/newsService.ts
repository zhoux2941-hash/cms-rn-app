import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';
import { cacheService } from './cacheService';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
}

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

export const newsService = {
  // 获取新闻列表
  getNewsList: async (categoryId?: number, page: number = 1) => {
    const { data } = await api.get(API_ENDPOINTS.NEWS_LIST, {
      params: { categoryId, page }
    });
    return data;
  },

  // 获取新闻详情
  getNewsDetail: async (id: number) => {
    const { data } = await api.get(`${API_ENDPOINTS.NEWS_DETAIL}/${id}`);
    return data;
  },

  // 获取新闻分类
  getCategories: async () => {
    const { data } = await api.get(API_ENDPOINTS.CATEGORIES);
    return data;
  }
};

/** 缓存结果信息 */
export interface CachedResult<T> {
  data: T;
  fromCache: boolean;
}

/**
 * 带缓存的新闻服务
 * 策略：network-first → cache fallback → stale fallback
 */
export const cachedNewsService = {
  getNewsList: async (categoryId?: number, page: number = 1): Promise<CachedResult<any>> => {
    const cacheKey = `news:list:${categoryId ?? 'all'}:${page}`;
    try {
      const data = await newsService.getNewsList(categoryId, page);
      await cacheService.set(cacheKey, data);
      return { data, fromCache: false };
    } catch {
      // 离线回退：尝试读取缓存（即使过期）
      const cached = await cacheService.getStale(cacheKey);
      if (cached) return { data: cached, fromCache: true };
      throw new Error('无网络且无缓存');
    }
  },

  getNewsDetail: async (id: number): Promise<CachedResult<NewsDetail>> => {
    const cacheKey = `news:detail:${id}`;
    try {
      const data = await newsService.getNewsDetail(id);
      await cacheService.set(cacheKey, data);
      return { data, fromCache: false };
    } catch {
      const cached = await cacheService.getStale<NewsDetail>(cacheKey);
      if (cached) return { data: cached, fromCache: true };
      throw new Error('无网络且无缓存');
    }
  },

  getCategories: async (): Promise<CachedResult<any>> => {
    const cacheKey = 'news:categories';
    try {
      const data = await newsService.getCategories();
      await cacheService.set(cacheKey, data);
      return { data, fromCache: false };
    } catch {
      const cached = await cacheService.getStale(cacheKey);
      if (cached) return { data: cached, fromCache: true };
      throw new Error('无网络且无缓存');
    }
  },
};