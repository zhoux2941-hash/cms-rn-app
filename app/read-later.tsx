import { useState } from 'react';
import { StyleSheet, Pressable, FlatList, Alert } from 'react-native';
import { Stack, router } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { FontAwesome } from '@expo/vector-icons';
import { useReadLater, ReadLaterItem } from '@/src/readLater';

type Filter = 'all' | 'unread' | 'read';

export default function ReadLaterScreen() {
  const { state, removeItem, markRead, markUnread, clearRead } = useReadLater();
  const [filter, setFilter] = useState<Filter>('all');

  const allItems = Object.values(state.items).sort((a, b) => b.addedAt - a.addedAt);
  const filteredItems =
    filter === 'all' ? allItems : allItems.filter((item) => item.status === filter);

  const unreadCount = allItems.filter((i) => i.status === 'unread').length;
  const readCount = allItems.filter((i) => i.status === 'read').length;

  const handleClearRead = () => {
    if (readCount === 0) return;
    Alert.alert('清除已读', `确定要清除 ${readCount} 条已读内容吗？`, [
      { text: '取消', style: 'cancel' },
      { text: '确定', style: 'destructive', onPress: clearRead },
    ]);
  };

  const renderItem = ({ item }: { item: ReadLaterItem }) => (
    <Pressable
      style={styles.newsItem}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.id, title: item.title },
        })
      }
    >
      <Image source={item.image} style={styles.newsImage} />
      <View style={styles.newsContent}>
        <View style={styles.titleRow}>
          <Text style={[styles.newsTitle, item.status === 'read' && styles.readTitle]} numberOfLines={2}>
            {item.title}
          </Text>
        </View>
        <Text style={styles.newsSummary} numberOfLines={1}>
          {item.summary}
        </Text>
        <View style={styles.itemActions}>
          <Pressable
            style={styles.statusBadge}
            onPress={() => (item.status === 'unread' ? markRead(item.id) : markUnread(item.id))}
          >
            <FontAwesome
              name={item.status === 'unread' ? 'circle' : 'check-circle'}
              size={12}
              color={item.status === 'unread' ? '#0066cc' : '#999'}
            />
            <Text style={[styles.statusText, item.status === 'unread' && styles.statusTextUnread]}>
              {item.status === 'unread' ? '未读' : '已读'}
            </Text>
          </Pressable>
          <Pressable onPress={() => removeItem(item.id)} hitSlop={8}>
            <FontAwesome name="trash-o" size={16} color="#999" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  return (
    <>
      <Stack.Screen
        options={{
          title: '稍后阅读',
          headerRight: () =>
            readCount > 0 ? (
              <Pressable onPress={handleClearRead} hitSlop={8}>
                <Text style={styles.clearButton}>清除已读</Text>
              </Pressable>
            ) : null,
        }}
      />
      <View style={styles.container}>
        <View style={styles.filterBar}>
          {([
            ['all', `全部 (${allItems.length})`],
            ['unread', `未读 (${unreadCount})`],
            ['read', `已读 (${readCount})`],
          ] as [Filter, string][]).map(([key, label]) => (
            <Pressable
              key={key}
              style={[styles.filterTab, filter === key && styles.filterTabActive]}
              onPress={() => setFilter(key)}
            >
              <Text style={[styles.filterText, filter === key && styles.filterTextActive]}>
                {label}
              </Text>
            </Pressable>
          ))}
        </View>
        {filteredItems.length === 0 ? (
          <View style={styles.empty}>
            <FontAwesome name="clock-o" size={48} color="#ccc" />
            <Text style={styles.emptyText}>
              {filter === 'all' ? '还没有稍后阅读的内容' : filter === 'unread' ? '没有未读内容' : '没有已读内容'}
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
          />
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  filterBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 1,
  },
  filterTab: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 10,
    backgroundColor: '#f0f0f0',
  },
  filterTabActive: {
    backgroundColor: '#0066cc',
  },
  filterText: {
    fontSize: 13,
    color: '#666',
  },
  filterTextActive: {
    color: '#fff',
  },
  newsItem: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
  },
  newsImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: 'transparent',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'transparent',
  },
  newsTitle: {
    fontSize: 15,
    fontWeight: '500',
    flex: 1,
  },
  readTitle: {
    color: '#999',
  },
  newsSummary: {
    fontSize: 13,
    color: '#999',
    marginTop: 4,
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: 'transparent',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
  statusTextUnread: {
    color: '#0066cc',
  },
  clearButton: {
    fontSize: 14,
    color: '#ff3b30',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 80,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    marginTop: 12,
  },
});
