import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category, CategoriesState } from '@/src/types/category';
import {
  resolveDefaultCategory,
  getActiveCategories,
} from '@/src/utils/categoryResolution';
import { newsService } from '@/src/services/newsService';

// ─── Constants ──────────────────────────────────────────────
const STORAGE_KEY = '@cms_app:categories';

// ─── Context value shape ────────────────────────────────────
interface CategoryContextValue {
  /** 全量分类（含 offline） */
  categories: Category[];
  /** 仅 active 分类，已按 sort 排序 */
  activeCategories: Category[];
  /** 通过 resolveDefaultCategory 计算的默认分类 */
  defaultCategory: Category | null;
  loading: boolean;
  error: string | null;
  /** 手动刷新分类列表 */
  refresh: () => Promise<void>;
}

const CategoryContext = createContext<CategoryContextValue | null>(null);

// ─── Provider ───────────────────────────────────────────────
export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CategoriesState>({
    categories: [],
    loading: true,
    error: null,
    lastFetched: null,
  });

  // 防止 StrictMode / 重复挂载导致多次 fetch
  const fetchingRef = useRef(false);

  // ── 从 AsyncStorage 读缓存 ──
  const loadCache = useCallback(async (): Promise<Category[] | null> => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed?.data)) return parsed.data as Category[];
      return null;
    } catch {
      return null;
    }
  }, []);

  // ── 写缓存到 AsyncStorage ──
  const saveCache = useCallback(async (data: Category[]) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ data, timestamp: Date.now() }),
      );
    } catch {
      // 写入失败不影响功能，降级为内存缓存
    }
  }, []);

  // ── 拉取分类数据（stale-while-revalidate） ──
  const fetchCategories = useCallback(async () => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;

    try {
      // Step 1: 先读缓存，立即渲染
      const cached = await loadCache();
      if (cached && cached.length > 0) {
        setState(prev => ({
          ...prev,
          categories: cached,
          loading: false,
        }));
      }

      // Step 2: 后台拉取最新数据
      const fresh = await newsService.getCategories();

      setState({
        categories: fresh,
        loading: false,
        error: null,
        lastFetched: Date.now(),
      });

      // Step 3: 写入缓存
      await saveCache(fresh);
    } catch (err) {
      setState(prev => ({
        ...prev,
        loading: false,
        // 如果有缓存数据就不报错，静默降级
        error: prev.categories.length > 0
          ? null
          : err instanceof Error
            ? err.message
            : '获取分类失败',
      }));
    } finally {
      fetchingRef.current = false;
    }
  }, [loadCache, saveCache]);

  // ── 初始化 + 暴露的 refresh ──
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const refresh = useCallback(async () => {
    setState(prev => ({ ...prev, loading: true }));
    await fetchCategories();
  }, [fetchCategories]);

  // ── 派生数据 ──
  const activeCategories = useMemo(
    () => getActiveCategories(state.categories),
    [state.categories],
  );

  const defaultCategory = useMemo(
    () => resolveDefaultCategory(state.categories),
    [state.categories],
  );

  const value = useMemo<CategoryContextValue>(
    () => ({
      categories: state.categories,
      activeCategories,
      defaultCategory,
      loading: state.loading,
      error: state.error,
      refresh,
    }),
    [state.categories, activeCategories, defaultCategory, state.loading, state.error, refresh],
  );

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  );
}

// ─── Hook ───────────────────────────────────────────────────
export function useCategories(): CategoryContextValue {
  const ctx = useContext(CategoryContext);
  if (!ctx) {
    throw new Error('useCategories must be used within a <CategoryProvider>');
  }
  return ctx;
}
