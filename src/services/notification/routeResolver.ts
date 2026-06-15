import { router } from 'expo-router';
import type {
  Notification,
  NotificationPayloadMap,
  NotificationType,
  NavigationTarget,
  ResolveResult,
} from './types';

// ─── Handler 接口 ────────────────────────────────────────

interface NotificationRouteHandler<T extends NotificationType> {
  /** 通知类型中文标签 */
  typeLabel: string;
  /** FontAwesome 图标名 */
  iconName: string;
  /** 校验 payload 必需字段是否完整 */
  validate: (payload: NotificationPayloadMap[T]) => boolean;
  /** 将 payload 映射为结构化导航目标 */
  resolve: (payload: NotificationPayloadMap[T]) => NavigationTarget;
}

// ─── 注册表 ─────────────────────────────────────────────
// 映射类型 { [K in NotificationType]: ... } 保证编译期类型完整

const handlers: {
  [K in NotificationType]: NotificationRouteHandler<K>;
} = {
  news: {
    typeLabel: '新闻',
    iconName: 'newspaper-o',
    validate: (p) => typeof p.newsId === 'number' && p.newsId > 0,
    resolve: (p) => ({
      pathname: '/news/[id]',
      params: { id: p.newsId, title: p.newsTitle ?? '新闻详情' },
    }),
  },

  category: {
    typeLabel: '分类',
    iconName: 'th-large',
    validate: (p) => typeof p.categoryId === 'number' && p.categoryId > 0,
    resolve: (p) => ({
      pathname: '/category/[id]',
      params: { id: p.categoryId, name: p.categoryName ?? '分类' },
    }),
  },

  system: {
    typeLabel: '系统',
    iconName: 'bullhorn',
    validate: () => true,
    resolve: () => ({
      pathname: '/',
      params: {},
    }),
  },

  // ── 新增类型模板 ──
  // comment: {
  //   typeLabel: '评论',
  //   iconName: 'comment',
  //   validate: (p) => typeof p.articleId === 'number' && p.articleId > 0,
  //   resolve:  (p) => ({
  //     pathname: '/news/[id]',
  //     params: { id: p.articleId, title: p.articleTitle ?? '评论详情' },
  //   }),
  // },
};

// ─── 公开 API ────────────────────────────────────────────

/**
 * 将通知解析为结构化结果，描述点击后应执行的行为。
 * UI 层调用此函数决定是否跳转以及显示何种反馈。
 */
export function resolveNotification(
  notification: Notification
): ResolveResult {
  // 1. 未知类型（服务端下发了客户端不识别的类型）
  const handler = handlers[notification.type];
  if (!handler) {
    return { status: 'unknown_type', message: '暂不支持的通知类型' };
  }

  // 2. 服务端已标记目标被删除
  if (notification.targetStatus === 'deleted') {
    return { status: 'deleted', message: '该内容已被删除' };
  }

  // 3. 服务端已标记目标暂不可用
  if (notification.targetStatus === 'unavailable') {
    return { status: 'unavailable', message: '该内容暂时不可访问' };
  }

  // 4. 客户端 payload 校验（捕获畸形数据）
  if (!handler.validate(notification.payload as NotificationPayloadMap[typeof notification.type])) {
    return { status: 'unavailable', message: '通知数据不完整，无法跳转' };
  }

  // 5. 一切正常，返回导航目标
  const target = handler.resolve(notification.payload as NotificationPayloadMap[typeof notification.type]);
  return { status: 'navigable', target };
}

/**
 * 解析并跳转的便捷封装。
 * 返回 ResolveResult 供调用方决定是否弹出提示。
 */
export function navigateFromNotification(
  notification: Notification
): ResolveResult {
  const result = resolveNotification(notification);
  if (result.status === 'navigable') {
    router.push({
      pathname: result.target.pathname,
      params: result.target.params,
    } as Parameters<typeof router.push>[0]);
  }
  return result;
}

/** 获取通知类型的显示元数据（图标、标签） */
export function getNotificationMeta(type: NotificationType): {
  iconName: string;
  typeLabel: string;
} {
  const handler = handlers[type];
  return {
    iconName: handler?.iconName ?? 'bell',
    typeLabel: handler?.typeLabel ?? '通知',
  };
}
