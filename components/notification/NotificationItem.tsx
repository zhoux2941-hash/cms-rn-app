import { Pressable, StyleSheet, View as RNView } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Text, View } from '@/components/Themed';
import { getNotificationMeta } from '@/src/services/notification';
import type { Notification } from '@/src/services/notification';

interface Props {
  notification: Notification;
  onPress: () => void;
}

// 图标背景色映射
const ICON_BG_COLORS: Record<string, string> = {
  news: '#2f95dc',
  category: '#52c41a',
  system: '#fa8c16',
};

export default function NotificationItem({ notification, onPress }: Props) {
  const { iconName, typeLabel } = getNotificationMeta(notification.type);
  const isDegraded =
    notification.targetStatus === 'deleted' ||
    notification.targetStatus === 'unavailable';
  const isDeleted = notification.targetStatus === 'deleted';
  const isUnavailable = notification.targetStatus === 'unavailable';
  const iconBg = isDegraded ? '#bbb' : (ICON_BG_COLORS[notification.type] ?? '#999');

  return (
    <Pressable
      style={[
        styles.container,
        !notification.isRead && styles.unread,
        isDegraded && styles.degraded,
      ]}
      onPress={onPress}
    >
      {/* 图标 */}
      <RNView style={[styles.iconContainer, { backgroundColor: iconBg }]}>
        <FontAwesome name={iconName as any} size={18} color="#fff" />
      </RNView>

      {/* 内容区 */}
      <View style={styles.content}>
        <RNView style={styles.titleRow}>
          <Text
            style={[
              styles.title,
              !notification.isRead && styles.titleUnread,
              isDegraded && styles.titleDegraded,
            ]}
            numberOfLines={1}
          >
            {notification.title}
          </Text>
          <RNView style={styles.typeTagContainer}>
            <Text style={styles.typeTag}>{typeLabel}</Text>
          </RNView>
        </RNView>

        <Text
          style={[
            styles.summary,
            isDeleted && styles.summaryDeleted,
          ]}
          numberOfLines={2}
        >
          {notification.summary}
          {isDeleted && '  [已删除]'}
          {isUnavailable && '  [暂不可用]'}
        </Text>

        <Text style={styles.time}>
          {formatRelativeTime(notification.createdAt)}
        </Text>
      </View>

      {/* 未读红点 */}
      {!notification.isRead && <RNView style={styles.unreadDot} />}
    </Pressable>
  );
}

// ── 工具函数 ──

function formatRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);

  if (diffMin < 1) return '刚刚';
  if (diffMin < 60) return `${diffMin} 分钟前`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} 小时前`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 7) return `${diffDay} 天前`;
  return date.toLocaleDateString('zh-CN');
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
    alignItems: 'flex-start',
  },
  unread: {
    backgroundColor: '#f0f7ff',
  },
  degraded: {
    backgroundColor: '#f8f8f8',
    opacity: 0.6,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 16,
    fontWeight: '400',
    flex: 1,
    color: '#333',
  },
  titleUnread: {
    fontWeight: '600',
    color: '#1a1a1a',
  },
  titleDegraded: {
    fontWeight: '400',
    color: '#999',
  },
  typeTagContainer: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
  },
  typeTag: {
    fontSize: 11,
    color: '#666',
  },
  summary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 6,
  },
  summaryDeleted: {
    color: '#999',
  },
  time: {
    fontSize: 12,
    color: '#bbb',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#f5222d',
    marginTop: 6,
    marginLeft: 4,
  },
});
