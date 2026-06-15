import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';

// Re-export 统一类型定义，保持向后兼容
export type { NewsListItem as NewsItem, NewsDetailData as NewsDetail } from '@/src/types';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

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