import type { Category } from '@/src/types/category';

/** API 不通或返回空时的降级分类列表 */
export const FALLBACK_CATEGORIES: Category[] = [
  { id: 1, slug: 'recommend', name: '推荐', enabled: true },
  { id: 2, slug: 'tech', name: '科技', enabled: true },
  { id: 3, slug: 'sports', name: '体育', enabled: true },
  { id: 4, slug: 'finance', name: '财经', enabled: true },
  { id: 5, slug: 'entertain', name: '娱乐', enabled: true },
];

/** 默认分类 slug，用于兜底跳转 */
export const DEFAULT_SLUG = 'recommend';
