import { articles, categories } from './mockData';
import type { Category, NewsDetail, NewsItem, Paginated } from './types';

// Re-export the contract types so consumers have a single import site.
export type { Category, NewsDetail, NewsItem, Paginated } from './types';

const DEFAULT_PAGE_SIZE = 5;

// Simulate async I/O so swapping in a real backend later is a drop-in change.
// (See config.ts for the intended endpoint shape.)
const delay = (ms = 120) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// The ONLY place a full record is projected down to a list item. Because
// NewsItem is a Pick<> of NewsDetail, this mapper cannot diverge from the
// detail shape without a type error.
const toListItem = ({ id, title, summary, image }: NewsDetail): NewsItem => ({
  id,
  title,
  summary,
  image,
});

const paginate = <T>(all: T[], page: number, pageSize: number): Paginated<T> => {
  const safePage = Math.max(1, Math.floor(page) || 1);
  const start = (safePage - 1) * pageSize;
  const items = all.slice(start, start + pageSize);
  return {
    items,
    page: safePage,
    pageSize,
    total: all.length,
    hasMore: start + items.length < all.length,
  };
};

// 统一搜索的匹配范围：标题 + 摘要 + 标签（大小写不敏感）。
const matchesQuery = (article: NewsDetail, loweredQuery: string): boolean => {
  const haystack = [article.title, article.summary, ...article.tags]
    .join(' ')
    .toLowerCase();
  return haystack.includes(loweredQuery);
};

export const newsService = {
  // 获取新闻列表（categoryId 省略或为 1「推荐」时返回全部）
  getNewsList: async (
    categoryId?: number,
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE
  ): Promise<Paginated<NewsItem>> => {
    await delay();
    const filtered =
      categoryId == null || categoryId === 1
        ? articles
        : articles.filter((a) => a.categoryId === categoryId);
    return paginate(filtered.map(toListItem), page, pageSize);
  },

  // 统一搜索：空查询返回空结果页（用于空态）
  searchNews: async (
    query: string,
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE
  ): Promise<Paginated<NewsItem>> => {
    await delay();
    const loweredQuery = query.trim().toLowerCase();
    if (!loweredQuery) return paginate<NewsItem>([], page, pageSize);
    const matched = articles.filter((a) => matchesQuery(a, loweredQuery));
    return paginate(matched.map(toListItem), page, pageSize);
  },

  // 获取新闻详情：按 id 取完整记录，找不到返回 null（详情页据此渲染未找到态）
  getNewsDetail: async (id: number): Promise<NewsDetail | null> => {
    await delay();
    return articles.find((a) => a.id === id) ?? null;
  },

  // 获取新闻分类
  getCategories: async (): Promise<Category[]> => {
    await delay();
    return categories;
  },
};
