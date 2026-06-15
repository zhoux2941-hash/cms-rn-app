export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
  categoryId: number;
  publishTime: string;
}

export interface NewsDetail extends NewsItem {
  content: string;
  author: string;
  source: string;
  images: string[];
  tags: string[];
  readCount: number;
}

export interface Category {
  id: number;
  name: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
