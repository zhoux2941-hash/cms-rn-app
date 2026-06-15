import type { FontAwesome } from '@expo/vector-icons';

// ─── Notification type discriminant ──────────────────────────────────────────

export type NotificationType = 'news' | 'category' | 'system';

// ─── Per-type payloads (discriminated union on `type`) ───────────────────────

export interface NewsNotificationPayload {
  type: 'news';
  newsId: number;
  newsTitle: string;
}

export interface CategoryNotificationPayload {
  type: 'category';
  categoryId: number;
  categoryName: string;
}

export interface SystemNotificationPayload {
  type: 'system';
}

export type NotificationPayload =
  | NewsNotificationPayload
  | CategoryNotificationPayload
  | SystemNotificationPayload;

// ─── Navigation target (what router.push receives) ───────────────────────────

export interface NavigationTarget {
  pathname: string;
  params: Record<string, string | number>;
}

// ─── Notification item (full shape from service) ─────────────────────────────

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string; // ISO 8601
  isRead: boolean;
  payload: NotificationPayload;
  /** Server-side flag: whether the linked content still exists */
  targetAvailable: boolean;
}

// ─── Registry types ──────────────────────────────────────────────────────────

export interface NotificationTypeConfig {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  /**
   * Converts a payload into an expo-router navigation target.
   * Returns null when the payload is invalid/incomplete or the type
   * has no navigation target by design (e.g. system notifications).
   */
  resolve: (payload: NotificationPayload) => NavigationTarget | null;
}

export type NotificationTypeRegistry = Record<
  NotificationType,
  NotificationTypeConfig
>;
