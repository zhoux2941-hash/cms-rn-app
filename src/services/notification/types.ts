// ═══════════════════════════════════════════════════════════
// 通知 Payload 类型定义
// 每种通知类型独立的 payload 接口
// ═══════════════════════════════════════════════════════════

/** 新闻文章相关通知 */
export interface NewsNotificationPayload {
  newsId: number;
  newsTitle: string;
  action?: 'new_article' | 'trending' | 'update';
}

/** 内容分类相关通知 */
export interface CategoryNotificationPayload {
  categoryId: number;
  categoryName: string;
}

/** 系统公告通知 */
export interface SystemNotificationPayload {
  content: string;
  actionUrl?: string;
}

// ═══════════════════════════════════════════════════════════
// 主映射表 —— 新增通知类型只需在此添加一行
// ═══════════════════════════════════════════════════════════

export interface NotificationPayloadMap {
  news: NewsNotificationPayload;
  category: CategoryNotificationPayload;
  system: SystemNotificationPayload;
  // ── 未来扩展示例 ──
  // comment:    CommentNotificationPayload;
  // promotion:  PromotionNotificationPayload;
  // live_event: LiveEventNotificationPayload;
}

/** 通知类型字符串联合 */
export type NotificationType = keyof NotificationPayloadMap;

// ═══════════════════════════════════════════════════════════
// 判别联合类型 —— 与映射表自动对齐
// ═══════════════════════════════════════════════════════════

export type NotificationPayload =
  | { type: 'news'; payload: NewsNotificationPayload }
  | { type: 'category'; payload: CategoryNotificationPayload }
  | { type: 'system'; payload: SystemNotificationPayload };

// ═══════════════════════════════════════════════════════════
// 通知基础模型
// ═══════════════════════════════════════════════════════════

/**
 * 导航目标状态（由服务端在组装通知列表时计算）
 * - 'available'   → 目标存在，可正常跳转
 * - 'deleted'     → 目标已被永久删除（如文章下线）
 * - 'unavailable' → 目标暂时不可访问（如分类维护中）
 */
export type TargetStatus = 'available' | 'deleted' | 'unavailable';

interface NotificationBase {
  id: number;
  title: string;
  summary: string;
  createdAt: string; // ISO 8601
  isRead: boolean;
  targetStatus: TargetStatus;
}

/** 完整通知模型 —— 以 type 为判别字段的联合类型 */
export type Notification = NotificationBase & NotificationPayload;

// ═══════════════════════════════════════════════════════════
// 路由解析结果
// ═══════════════════════════════════════════════════════════

export interface NavigationTarget {
  pathname: string;
  params: Record<string, string | number>;
}

/** 路由解析器返回的结构化结果，UI 层据此决定行为 */
export type ResolveResult =
  | { status: 'navigable'; target: NavigationTarget }
  | { status: 'deleted'; message: string }
  | { status: 'unavailable'; message: string }
  | { status: 'no_action'; message?: string }
  | { status: 'unknown_type'; message: string };
