import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';
import type { ArticleListItem, ArticleDetail } from '../types/article';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const articleService = {
  // 获取文章列表（所有列表消费方共用）
  getArticleList: async (categoryId?: number, page: number = 1): Promise<ArticleListItem[]> => {
    const { data } = await api.get(API_ENDPOINTS.ARTICLE_LIST, {
      params: { categoryId, page },
    });
    return data;
  },

  // 获取文章详情（含全部来源版本）
  getArticleDetail: async (articleId: number): Promise<ArticleDetail> => {
    const { data } = await api.get(`${API_ENDPOINTS.ARTICLE_DETAIL}/${articleId}`);
    return data;
  },

  // 获取分类列表
  getCategories: async () => {
    const { data } = await api.get(API_ENDPOINTS.CATEGORIES);
    return data;
  },
};