export interface Category {
  /** 后端稳定 ID，仅用于 API 查询参数 */
  id: number;
  /** URL 标识符，仅用于路由和深链 */
  slug: string;
  /** 展示名，仅用于 UI 显示 */
  name: string;
  /** 是否上线 */
  enabled: boolean;
}
