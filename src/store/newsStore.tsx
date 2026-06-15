import React, { createContext, useContext, useReducer, type ReactNode, type Dispatch } from 'react';
import type { Article, ArticleDetail } from '@/src/types/article';
import { mockArticles } from '@/src/data/mockArticles';

// ─── State ──────────────────────────────────────────────
export interface NewsState {
  /** 全量文章索引 article.id → Article */
  articles: Map<number, Article>;
  /** 当前选中的来源版本 article.id → versionId */
  selectedVersions: Map<number, string>;
  /** 已加载的正文缓存 versionId → ArticleDetail */
  articleDetails: Map<string, ArticleDetail>;
  /** 阅读历史（article.id 列表，按阅读时间倒序） */
  readHistory: number[];
  /** 收藏集合（article.id 列表） */
  bookmarks: number[];
}

// ─── Actions ────────────────────────────────────────────
export type NewsAction =
  | { type: 'SELECT_VERSION'; articleId: number; versionId: string }
  | { type: 'CACHE_DETAIL'; versionId: string; detail: ArticleDetail }
  | { type: 'MARK_READ'; articleId: number }
  | { type: 'TOGGLE_BOOKMARK'; articleId: number };

// ─── Initial state ──────────────────────────────────────
function buildInitialState(): NewsState {
  const articles = new Map<number, Article>();
  const selectedVersions = new Map<number, string>();
  const articleDetails = new Map<string, ArticleDetail>();

  for (const article of mockArticles) {
    articles.set(article.id, article);
    // 默认选中主来源（第一个版本）
    selectedVersions.set(article.id, article.sourceVersions[0].versionId);
    // 预加载所有已有 detail 到缓存
    for (const sv of article.sourceVersions) {
      if (sv.detail) {
        articleDetails.set(sv.versionId, sv.detail);
      }
    }
  }

  return {
    articles,
    selectedVersions,
    articleDetails,
    readHistory: [],
    bookmarks: [],
  };
}

// ─── Reducer ────────────────────────────────────────────
function newsReducer(state: NewsState, action: NewsAction): NewsState {
  switch (action.type) {
    case 'SELECT_VERSION': {
      const next = new Map(state.selectedVersions);
      next.set(action.articleId, action.versionId);
      return { ...state, selectedVersions: next };
    }
    case 'CACHE_DETAIL': {
      const next = new Map(state.articleDetails);
      next.set(action.versionId, action.detail);
      return { ...state, articleDetails: next };
    }
    case 'MARK_READ': {
      // 去重，放到最前面
      const filtered = state.readHistory.filter((id) => id !== action.articleId);
      const history = [action.articleId, ...filtered];
      // 阅读数 +1（仅首次对该会话）
      const articles = new Map(state.articles);
      const art = articles.get(action.articleId);
      if (art && !state.readHistory.includes(action.articleId)) {
        articles.set(action.articleId, { ...art, readCount: art.readCount + 1 });
      }
      return { ...state, readHistory: history, articles };
    }
    case 'TOGGLE_BOOKMARK': {
      const has = state.bookmarks.includes(action.articleId);
      return {
        ...state,
        bookmarks: has
          ? state.bookmarks.filter((id) => id !== action.articleId)
          : [...state.bookmarks, action.articleId],
      };
    }
    default:
      return state;
  }
}

// ─── Context ────────────────────────────────────────────
const NewsStateCtx = createContext<NewsState | null>(null);
const NewsDispatchCtx = createContext<Dispatch<NewsAction> | null>(null);

export function NewsProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(newsReducer, undefined, buildInitialState);
  return (
    <NewsStateCtx.Provider value={state}>
      <NewsDispatchCtx.Provider value={dispatch}>
        {children}
      </NewsDispatchCtx.Provider>
    </NewsStateCtx.Provider>
  );
}

export function useNewsState(): NewsState {
  const ctx = useContext(NewsStateCtx);
  if (!ctx) throw new Error('useNewsState must be used within <NewsProvider>');
  return ctx;
}

export function useNewsDispatch(): Dispatch<NewsAction> {
  const ctx = useContext(NewsDispatchCtx);
  if (!ctx) throw new Error('useNewsDispatch must be used within <NewsProvider>');
  return ctx;
}

// ─── Selectors (便捷读取) ───────────────────────────────

/** 获取所有文章数组 */
export function useArticles(): Article[] {
  const { articles } = useNewsState();
  return Array.from(articles.values());
}

/** 按分类筛选文章 */
export function useArticlesByCategory(categoryId: number): Article[] {
  return useArticles().filter((a) => a.categoryIds.includes(categoryId));
}

/** 获取单篇文章 */
export function useArticle(id: number): Article | undefined {
  const { articles } = useNewsState();
  return articles.get(id);
}

/** 获取当前选中的 SourceVersion */
export function useSelectedVersion(articleId: number) {
  const { articles, selectedVersions, articleDetails } = useNewsState();
  const article = articles.get(articleId);
  if (!article) return { article: undefined, version: undefined, detail: undefined };

  const versionId = selectedVersions.get(articleId) ?? article.sourceVersions[0].versionId;
  const version = article.sourceVersions.find((sv) => sv.versionId === versionId) ?? article.sourceVersions[0];
  const detail = articleDetails.get(version.versionId);

  return { article, version, detail };
}

/** 收藏列表 */
export function useBookmarks(): Article[] {
  const { articles, bookmarks } = useNewsState();
  return bookmarks.map((id) => articles.get(id)).filter(Boolean) as Article[];
}

/** 阅读历史 */
export function useHistory(): Article[] {
  const { articles, readHistory } = useNewsState();
  return readHistory.map((id) => articles.get(id)).filter(Boolean) as Article[];
}
