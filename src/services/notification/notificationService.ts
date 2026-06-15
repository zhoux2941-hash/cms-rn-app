import type { Notification } from './types';

// ─── Mock 数据 ─────────────────────────────────────────
// 覆盖所有通知类型和降级场景

const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: 'news',
    title: '新文章发布',
    summary: '科技创新引领未来：AI技术突破性进展',
    createdAt: '2026-06-15T10:30:00Z',
    isRead: false,
    targetStatus: 'available',
    payload: {
      newsId: 1,
      newsTitle: '科技创新引领未来：AI技术突破性进展',
      action: 'new_article',
    },
  },
  {
    id: 2,
    type: 'category',
    title: '分类更新',
    summary: '科技分类下有 5 篇新文章',
    createdAt: '2026-06-15T09:00:00Z',
    isRead: false,
    targetStatus: 'available',
    payload: {
      categoryId: 2,
      categoryName: '科技',
    },
  },
  {
    id: 3,
    type: 'system',
    title: '系统维护通知',
    summary: '系统将于今晚 22:00-23:00 进行维护升级',
    createdAt: '2026-06-14T18:00:00Z',
    isRead: true,
    targetStatus: 'available',
    payload: {
      content: '系统将于今晚 22:00-23:00 进行维护升级，届时部分功能可能不可用。',
    },
  },
  {
    id: 4,
    type: 'news',
    title: '热门新闻推荐',
    summary: '全球气候变化：各国积极应对环境挑战',
    createdAt: '2026-06-14T14:20:00Z',
    isRead: true,
    targetStatus: 'available',
    payload: {
      newsId: 2,
      newsTitle: '全球气候变化：各国积极应对环境挑战',
      action: 'trending',
    },
  },
  {
    id: 5,
    type: 'news',
    title: '文章已下线',
    summary: '这条新闻已被删除，无法查看',
    createdAt: '2026-06-13T08:00:00Z',
    isRead: true,
    targetStatus: 'deleted',
    payload: {
      newsId: 999,
      newsTitle: '已删除的新闻',
    },
  },
  {
    id: 6,
    type: 'category',
    title: '分类维护中',
    summary: '财经分类正在升级维护，暂时无法访问',
    createdAt: '2026-06-12T16:00:00Z',
    isRead: true,
    targetStatus: 'unavailable',
    payload: {
      categoryId: 4,
      categoryName: '财经',
    },
  },
];

// ─── 服务 API ──────────────────────────────────────────

export const notificationService = {
  /** 获取通知列表 */
  async getNotifications(): Promise<Notification[]> {
    // TODO: 替换为真实 API
    // const { data } = await api.get(API_ENDPOINTS.NOTIFICATIONS);
    // return data;
    return new Promise((resolve) => {
      setTimeout(() => resolve([...MOCK_NOTIFICATIONS]), 800);
    });
  },

  /** 标记单条通知为已读 */
  async markAsRead(id: number): Promise<void> {
    // TODO: await api.post(API_ENDPOINTS.NOTIFICATION_READ, { id });
    return new Promise((resolve) => setTimeout(resolve, 200));
  },

  /** 标记全部通知为已读 */
  async markAllAsRead(): Promise<void> {
    // TODO: await api.post(API_ENDPOINTS.NOTIFICATION_READ_ALL);
    return new Promise((resolve) => setTimeout(resolve, 300));
  },

  /** 获取未读数量（用于个人页徽标） */
  async getUnreadCount(): Promise<number> {
    const all = await this.getNotifications();
    return all.filter((n) => !n.isRead).length;
  },
};
