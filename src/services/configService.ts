import { API_BASE_URL, API_ENDPOINTS } from './config';

/** 公告等级 */
export type AnnouncementLevel = 'info' | 'warning';

/** 公告条目 */
export interface Announcement {
  id: string;
  title: string;
  content: string;
  level: AnnouncementLevel;
  dismissible: boolean;
}

/** 配置检查接口响应 */
export interface ConfigResponse {
  schemaVersion: number;
  minAppVersion: string;
  forceRefresh: boolean;
  announcements: Announcement[];
}

/**
 * 配置服务 — 检查服务端版本和公告
 */
export async function checkVersion(): Promise<ConfigResponse> {
  // __DEV__ 环境下使用 mock 数据，方便开发测试
  if (__DEV__) {
    // 模拟网络延迟
    await new Promise((r) => setTimeout(r, 300));
    return {
      schemaVersion: 2,
      minAppVersion: '1.0.0',
      forceRefresh: false,
      announcements: [
        {
          id: 'demo-1',
          title: '内容已更新',
          content: '服务端内容 schema 已升级，建议刷新缓存获取最新内容。',
          level: 'info' as AnnouncementLevel,
          dismissible: true,
        },
      ],
    };
  }

  const response = await fetch(`${API_BASE_URL}${API_ENDPOINTS.CONFIG_CHECK}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`Config check failed: ${response.status}`);
  }

  return response.json();
}
