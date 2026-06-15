import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

/**
 * 统一的卡片数据模型 —— 首页、分类列表、相关推荐共用同一套最低必要字段。
 * 所有卡片组件只消费这个类型，不允许各自猜测字段。
 */
export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
  categoryId?: number;
  tags?: string[];
}

/**
 * 详情页模型 —— 包含完整正文及元数据。
 * related 字段为接口可能返回的推荐列表（NewsItem[]），
 * 如果接口不返回，由 useRelatedNews hook 在数据层补齐，而非组件里各自猜。
 */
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
  categoryId?: number;
  related?: NewsItem[];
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

  // 获取相关推荐
  getRelatedNews: async (id: number, params?: { categoryId?: number; tags?: string[] }) => {
    const { data } = await api.get(`${API_ENDPOINTS.RELATED_NEWS}/${id}`, {
      params: { categoryId: params?.categoryId, tags: params?.tags?.join(',') },
    });
    return data as NewsItem[];
  },

  // 获取新闻分类
  getCategories: async () => {
    const { data } = await api.get(API_ENDPOINTS.CATEGORIES);
    return data;
  }
};
