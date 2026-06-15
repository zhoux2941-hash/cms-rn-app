import type {
  NotificationItem,
  NotificationPayload,
  NotificationTypeRegistry,
  NavigationTarget,
} from '@/src/types/notification';

// ─── Type Registry ───────────────────────────────────────────────────────────
// Each notification type maps to an icon, label, and a resolver that produces
// an expo-router navigation target. Adding a new type = one new entry here
// + the corresponding payload interface in notification.ts.

export const notificationTypeRegistry: NotificationTypeRegistry = {
  news: {
    icon: 'newspaper-o',
    label: '新闻',
    resolve: (payload: NotificationPayload): NavigationTarget | null => {
      if (payload.type !== 'news') return null;
      if (!payload.newsId || !payload.newsTitle) return null;
      return {
        pathname: '/news/[id]',
        params: { id: payload.newsId, title: payload.newsTitle },
      };
    },
  },
  category: {
    icon: 'th-large',
    label: '分类',
    resolve: (payload: NotificationPayload): NavigationTarget | null => {
      if (payload.type !== 'category') return null;
      if (!payload.categoryId || !payload.categoryName) return null;
      return {
        pathname: '/category/[id]',
        params: { id: payload.categoryId, name: payload.categoryName },
      };
    },
  },
  system: {
    icon: 'info-circle',
    label: '系统',
    resolve: (): NavigationTarget | null => {
      return null;
    },
  },
};

// ─── Resolver helper ─────────────────────────────────────────────────────────

export function resolveNotificationTarget(
  notification: NotificationItem
): NavigationTarget | null {
  const config = notificationTypeRegistry[notification.payload.type];
  if (!config) return null;
  return config.resolve(notification.payload);
}

// ─── Mock data (covers every degradation scenario) ───────────────────────────

const mockNotifications: NotificationItem[] = [
  {
    id: '1',
    title: '科技新闻更新',
    body: 'AI技术突破性进展，点击查看详情',
    timestamp: '2024-03-10T14:30:00Z',
    isRead: false,
    payload: {
      type: 'news',
      newsId: 1,
      newsTitle: '科技创新引领未来：AI技术突破性进展',
    },
    targetAvailable: true,
  },
  {
    id: '2',
    title: '新分类上线',
    body: '体育分类已更新，快去看看最新内容',
    timestamp: '2024-03-09T10:00:00Z',
    isRead: false,
    payload: { type: 'category', categoryId: 3, categoryName: '体育' },
    targetAvailable: true,
  },
  {
    id: '3',
    title: '内容已下线',
    body: '您关注的文章已被作者删除',
    timestamp: '2024-03-08T09:15:00Z',
    isRead: true,
    payload: {
      type: 'news',
      newsId: 999,
      newsTitle: '已删除的文章',
    },
    targetAvailable: false,
  },
  {
    id: '4',
    title: '分类暂时下线',
    body: '财经分类正在维护中',
    timestamp: '2024-03-07T16:45:00Z',
    isRead: true,
    payload: { type: 'category', categoryId: 99, categoryName: '财经' },
    targetAvailable: false,
  },
  {
    id: '5',
    title: '系统维护通知',
    body: '系统将于今晚22:00进行维护，届时暂停服务',
    timestamp: '2024-03-06T08:00:00Z',
    isRead: true,
    payload: { type: 'system' },
    targetAvailable: true,
  },
  {
    id: '6',
    title: '异常通知',
    body: '该通知数据异常',
    timestamp: '2024-03-05T12:00:00Z',
    isRead: false,
    payload: { type: 'news', newsId: 0, newsTitle: '' } as NotificationItem['payload'],
    targetAvailable: true,
  },
];

// ─── Service ─────────────────────────────────────────────────────────────────

export const notificationService = {
  getNotifications: async (): Promise<NotificationItem[]> => {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 500));
    return mockNotifications;
  },

  markAsRead: async (id: string): Promise<void> => {
    const item = mockNotifications.find((n) => n.id === id);
    if (item) item.isRead = true;
  },

  markAllAsRead: async (): Promise<void> => {
    mockNotifications.forEach((n) => {
      n.isRead = true;
    });
  },
};
