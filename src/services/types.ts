// Single source of truth for the news data contract.
//
// `NewsDetail` is the full record. `NewsItem` (the list/card projection) is a
// strict subset of it, so a list item can never carry a field the detail lacks
// — and the detail always has every field a card needs. Contract drift between
// the list view and the detail view therefore becomes a compile-time error.

export interface NewsDetail {
  id: number;
  title: string;
  summary: string;
  image: string;
  categoryId: number;
  content: string;
  publishTime: string;
  author: string;
  source: string;
  images: string[];
  tags: string[];
  readCount: number;
}

export type NewsItem = Pick<NewsDetail, 'id' | 'title' | 'summary' | 'image'>;

export interface Category {
  id: number;
  name: string;
}

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}
