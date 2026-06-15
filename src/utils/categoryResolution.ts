import { Category } from '@/src/types/category';

/**
 * 默认分类回退链（纯函数，无 React 依赖）
 *
 * 1. 找 isDefault === true 且 status === 'active' 的分类
 * 2. 找不到 → 取 sort 最小的 active 分类
 * 3. 仍然找不到 → 返回 null（无可用分类）
 */
export function resolveDefaultCategory(categories: Category[]): Category | null {
  const active = categories.filter(c => c.status === 'active');
  if (active.length === 0) return null;

  const defaultCat = active.find(c => c.isDefault);
  if (defaultCat) return defaultCat;

  return [...active].sort((a, b) => a.sort - b.sort)[0];
}

/**
 * 按 slug 查找 active 分类
 * 找不到或已下线 → 返回 null
 */
export function findCategoryBySlug(
  categories: Category[],
  slug: string,
): Category | null {
  return categories.find(c => c.slug === slug && c.status === 'active') ?? null;
}

/**
 * 获取所有 active 分类，按 sort 升序排列
 */
export function getActiveCategories(categories: Category[]): Category[] {
  return categories
    .filter(c => c.status === 'active')
    .sort((a, b) => a.sort - b.sort);
}
