import { FlatList, StyleSheet, Pressable } from 'react-native';
import { useCallback, useState } from 'react';
import { router, Stack, useFocusEffect } from 'expo-router';
import { Image } from 'expo-image';
import { Text, View } from '@/components/Themed';
import { getHistory, HistoryItem } from '@/src/services/historyService';

const timeAgo = (ts: number): string => {
  const diff = Date.now() - ts;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}小时前`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}天前`;
  const date = new Date(ts);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export default function HistoryScreen() {
  const [items, setItems] = useState<HistoryItem[]>([]);

  // 聚焦时重新读取，保证刚阅读的文章返回历史页即可见
  useFocusEffect(
    useCallback(() => {
      getHistory().then(setItems);
    }, [])
  );

  const renderItem = ({ item }: { item: HistoryItem }) => (
    <Pressable
      style={styles.item}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.id, title: item.title },
        })
      }
    >
      {item.cover ? (
        <Image source={item.cover} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.imagePlaceholder]} />
      )}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        {!!item.summary && (
          <Text style={styles.summary} numberOfLines={2}>
            {item.summary}
          </Text>
        )}
        <Text style={styles.time}>{timeAgo(item.readAt)}</Text>
      </View>
    </Pressable>
  );

  return (
    <>
      <Stack.Screen options={{ title: '阅读历史' }} />
      <FlatList
        style={styles.container}
        contentContainerStyle={items.length === 0 ? styles.emptyContainer : undefined}
        data={items}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<Text style={styles.emptyText}>暂无阅读记录</Text>}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  item: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
  },
  image: {
    width: 100,
    height: 80,
    borderRadius: 8,
  },
  imagePlaceholder: {
    backgroundColor: '#e0e0e0',
  },
  content: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  summary: {
    fontSize: 14,
    color: '#666',
    marginBottom: 6,
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    color: '#999',
  },
});
