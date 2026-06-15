import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { Category } from '@/src/types/category';
import { FALLBACK_CATEGORIES, DEFAULT_SLUG } from '@/src/constants/categories';
import { newsService } from '@/src/services/newsService';

interface CategoryContextValue {
  /** 已上线的分类列表 */
  categories: Category[];
  /** 解析后的默认分类（永远非空） */
  defaultCategory: Category;
  /** 按 slug 查找分类 */
  getCategoryBySlug: (slug: string) => Category | undefined;
  /** 按 id 查找分类 */
  getCategoryById: (id: number) => Category | undefined;
  /** 是否正在加载 */
  isLoading: boolean;
  /** 重新拉取分类数据 */
  refresh: () => Promise<void>;
}

const CategoryContext = createContext<CategoryContextValue | null>(null);

function resolveCategories(raw: Category[]): Category[] {
  const enabled = raw.filter((c) => c.enabled);
  return enabled.length > 0 ? enabled : FALLBACK_CATEGORIES;
}

function resolveDefault(categories: Category[]): Category {
  return (
    categories.find((c) => c.slug === DEFAULT_SLUG) ??
    categories[0] ??
    FALLBACK_CATEGORIES[0]
  );
}

export function CategoryProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<Category[]>(FALLBACK_CATEGORIES);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await newsService.getCategories();
      const resolved = resolveCategories(data ?? []);
      setCategories(resolved);
    } catch {
      // API 失败，静默降级到 fallback
      setCategories(FALLBACK_CATEGORIES);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const defaultCategory = useMemo(() => resolveDefault(categories), [categories]);

  const getCategoryBySlug = useCallback(
    (slug: string) => categories.find((c) => c.slug === slug),
    [categories],
  );

  const getCategoryById = useCallback(
    (id: number) => categories.find((c) => c.id === id),
    [categories],
  );

  const value = useMemo<CategoryContextValue>(
    () => ({
      categories,
      defaultCategory,
      getCategoryBySlug,
      getCategoryById,
      isLoading,
      refresh: fetchCategories,
    }),
    [categories, defaultCategory, getCategoryBySlug, getCategoryById, isLoading, fetchCategories],
  );

  return <CategoryContext.Provider value={value}>{children}</CategoryContext.Provider>;
}

export function useCategories(): CategoryContextValue {
  const ctx = useContext(CategoryContext);
  if (!ctx) {
    throw new Error('useCategories must be used within a CategoryProvider');
  }
  return ctx;
}
