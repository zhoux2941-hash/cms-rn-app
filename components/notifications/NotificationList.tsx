import { FlatList, StyleSheet, RefreshControl, View, Alert } from 'react-native';
import { useState, useCallback, useEffect } from 'react';
import { router } from 'expo-router';
import { Text } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import type { NotificationItem as NotificationItemType } from '@/src/types/notification';
import {
  notificationService,
  resolveNotificationTarget,
} from '@/src/services/notificationService';
import NotificationItem from './NotificationItem';

export default function NotificationList() {
  const [notifications, setNotifications] = useState<NotificationItemType[]>(
    []
  );
  const [refreshing, setRefreshing] = useState(false);

  const fetchNotifications = useCallback(async () => {
    const data = await notificationService.getNotifications();
    setNotifications(data);
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchNotifications();
    setRefreshing(false);
  }, [fetchNotifications]);

  const handlePress = useCallback(async (item: NotificationItemType) => {
    // 1. Always mark as read
    await notificationService.markAsRead(item.id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    );

    // 2. Target content deleted or category offline
    if (!item.targetAvailable) {
      Alert.alert('提示', '该内容已不可用');
      return;
    }

    // 3. Resolve navigation target via registry
    const target = resolveNotificationTarget(item);

    // 4. Resolver returned null — malformed payload or system type
    if (!target) {
      if (item.payload.type !== 'system') {
        Alert.alert('提示', '该内容已不可用');
      }
      return;
    }

    // 5. Navigate
    router.push(target as any);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: NotificationItemType }) => (
      <NotificationItem item={item} onPress={handlePress} />
    ),
    [handlePress]
  );

  const renderEmpty = useCallback(
    () => (
      <View style={styles.emptyContainer}>
        <FontAwesome name="bell-slash-o" size={48} color="#ccc" />
        <Text style={styles.emptyText}>暂无通知消息</Text>
      </View>
    ),
    []
  );

  return (
    <FlatList
      data={notifications}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      ListEmptyComponent={renderEmpty}
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 12,
  },
});
