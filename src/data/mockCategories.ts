import { Category } from '@/src/types/category';

/**
 * Mock 分类数据 — 后端就绪前使用
 * 修改 status / isDefault 可测试各种边界场景
 */
export const MOCK_CATEGORIES: Category[] = [
  { id: 1, slug: 'recommend',     name: '推荐', isDefault: true,  status: 'active', sort: 0 },
  { id: 2, slug: 'tech',          name: '科技', isDefault: false, status: 'active', sort: 1 },
  { id: 3, slug: 'sports',        name: '体育', isDefault: false, status: 'active', sort: 2 },
  { id: 4, slug: 'finance',       name: '财经', isDefault: false, status: 'active', sort: 3 },
  { id: 5, slug: 'entertainment', name: '娱乐', isDefault: false, status: 'active', sort: 4 },
];
