import { NewsItem, NewsDetail, Category, PaginatedResponse } from '@/src/types/news';
import { mockNewsDetail, mockCategories } from './mockNews';

const DEFAULT_PAGE_SIZE = 10;

/**
 * 将 NewsDetail 截取为 NewsItem（列表级别的数据形状）。
 * 这是搜索/列表与详情之间数据一致性的关键映射。
 */
export function toNewsItem(detail: NewsDetail): NewsItem {
  return {
    id: detail.id,
    title: detail.title,
    summary: detail.summary,
    image: detail.image,
    categoryId: detail.categoryId,
    publishTime: detail.publishTime,
  };
}

function paginate<T>(items: T[], page: number, pageSize: number): PaginatedResponse<T> {
  const total = items.length;
  const start = (page - 1) * pageSize;
  const paged = items.slice(start, start + pageSize);
  return {
    items: paged,
    total,
    page,
    pageSize,
    hasMore: start + pageSize < total,
  };
}

export const mockServiceAdapter = {
  /**
   * 按关键词搜索新闻（匹配 title 和 summary）
   */
  searchNews(query: string, page: number = 1, pageSize: number = DEFAULT_PAGE_SIZE): PaginatedResponse<NewsItem> {
    const trimmed = query.trim().toLowerCase();
    const matched = trimmed
      ? mockNewsDetail.filter(
          (item) =>
            item.title.toLowerCase().includes(trimmed) ||
            item.summary.toLowerCase().includes(trimmed)
        )
      : mockNewsDetail;
    const asItems = matched.map(toNewsItem);
    return paginate(asItems, page, pageSize);
  },

  /**
   * 获取新闻列表（可选按分类过滤）
   */
  getNewsList(categoryId?: number, page: number = 1, pageSize: number = DEFAULT_PAGE_SIZE): PaginatedResponse<NewsItem> {
    const filtered = categoryId
      ? mockNewsDetail.filter((item) => item.categoryId === categoryId)
      : mockNewsDetail;
    const asItems = filtered.map(toNewsItem);
    return paginate(asItems, page, pageSize);
  },

  /**
   * 按 id 获取新闻详情
   */
  getNewsDetail(id: number): NewsDetail | undefined {
    return mockNewsDetail.find((item) => item.id === id);
  },

  /**
   * 获取所有分类
   */
  getCategories(): Category[] {
    return mockCategories;
  },
};
