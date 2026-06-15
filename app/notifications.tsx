import { useState, useCallback, useEffect } from 'react';
import {
  FlatList,
  StyleSheet,
  RefreshControl,
  Alert,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import {
  notificationService,
  navigateFromNotification,
} from '@/src/services/notification';
import type { Notification } from '@/src/services/notification';
import NotificationItem from '@/components/notification/NotificationItem';
import NotificationEmpty from '@/components/notification/NotificationEmpty';

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // ── 数据加载 ──
  const fetchNotifications = useCallback(async () => {
    try {
      const data = await notificationService.getNotifications();
      setNotifications(data);
    } catch {
      Alert.alert('错误', '加载通知失败，请重试');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchNotifications();
  }, [fetchNotifications]);

  // ── 操作 ──
  const handlePress = useCallback((notification: Notification) => {
    // 乐观更新：标记为已读
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === notification.id ? { ...n, isRead: true } : n
      )
    );

    // 标记已读（服务端）
    notificationService.markAsRead(notification.id);

    // 尝试跳转
    const result = navigateFromNotification(notification);
    if (result.status !== 'navigable') {
      Alert.alert('提示', result.message);
    }
  }, []);

  const handleMarkAllRead = useCallback(async () => {
    await notificationService.markAllAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }, []);

  // ── 渲染 ──
  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: '消息通知' }} />
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#2f95dc" />
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: '消息通知',
          headerRight: () =>
            unreadCount > 0 ? (
              <Pressable onPress={handleMarkAllRead} hitSlop={8}>
                <Text style={styles.headerAction}>全部已读</Text>
              </Pressable>
            ) : null,
        }}
      />
      <View style={styles.container}>
        {unreadCount > 0 && (
          <View style={styles.summaryBar}>
            <Text style={styles.summaryText}>
              {unreadCount} 条未读消息
            </Text>
          </View>
        )}
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <NotificationItem
              notification={item}
              onPress={() => handlePress(item)}
            />
          )}
          ListEmptyComponent={<NotificationEmpty />}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={
            notifications.length === 0 ? styles.emptyList : undefined
          }
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyList: {
    flexGrow: 1,
  },
  summaryBar: {
    backgroundColor: '#e8f4fd',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  summaryText: {
    fontSize: 13,
    color: '#2f95dc',
    fontWeight: '500',
  },
  headerAction: {
    fontSize: 15,
    color: '#2f95dc',
    marginRight: 4,
  },
});
