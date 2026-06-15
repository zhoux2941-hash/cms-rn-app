/**
 * 分类数据契约 — 全 app 统一使用
 *
 * 标识规则:
 *   - id    : 后端主键，仅用于 API 查询参数
 *   - slug  : URL-safe ASCII 字符串，用于路由和深链 (e.g. "recommend", "tech")
 *   - name  : 中文展示名，仅在 UI 渲染时使用 (e.g. "推荐", "科技")
 */
export interface Category {
  id: number;
  slug: string;
  name: string;
  isDefault?: boolean;
  status: 'active' | 'offline';
  sort: number;
}

export interface CategoriesState {
  categories: Category[];
  loading: boolean;
  error: string | null;
  /** 上次成功拉取的时间戳 (ms)，null 表示从未成功拉取 */
  lastFetched: number | null;
}
