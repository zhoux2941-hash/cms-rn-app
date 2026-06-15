import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';
import { NewsItem, NewsDetail, Category, PaginatedResponse } from '@/src/types/news';
import { mockServiceAdapter } from '@/src/data/mockServiceAdapter';

// Re-export types for convenience
export type { NewsItem, NewsDetail, Category, PaginatedResponse } from '@/src/types/news';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Simulated network delay for mock data
const MOCK_DELAY = 300;
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const newsService = {
  // 获取新闻列表
  getNewsList: async (categoryId?: number, page: number = 1): Promise<PaginatedResponse<NewsItem>> => {
    // TODO: 切换到真实 API
    // const { data } = await api.get(API_ENDPOINTS.NEWS_LIST, { params: { categoryId, page } });
    // return data;
    await delay(MOCK_DELAY);
    return mockServiceAdapter.getNewsList(categoryId, page);
  },

  // 获取新闻详情
  getNewsDetail: async (id: number): Promise<NewsDetail | undefined> => {
    // TODO: 切换到真实 API
    // const { data } = await api.get(`${API_ENDPOINTS.NEWS_DETAIL}/${id}`);
    // return data;
    await delay(MOCK_DELAY);
    return mockServiceAdapter.getNewsDetail(id);
  },

  // 搜索新闻
  searchNews: async (query: string, page: number = 1): Promise<PaginatedResponse<NewsItem>> => {
    // TODO: 切换到真实 API
    // const { data } = await api.get(API_ENDPOINTS.NEWS_SEARCH, { params: { query, page } });
    // return data;
    await delay(MOCK_DELAY);
    return mockServiceAdapter.searchNews(query, page);
  },

  // 获取新闻分类
  getCategories: async (): Promise<Category[]> => {
    // TODO: 切换到真实 API
    // const { data } = await api.get(API_ENDPOINTS.CATEGORIES);
    // return data;
    await delay(MOCK_DELAY);
    return mockServiceAdapter.getCategories();
  },
};
