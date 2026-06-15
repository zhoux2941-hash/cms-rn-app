import { useState } from 'react';
import {
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { router, Stack } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { useReadLater } from '@/src/context/ReadLaterContext';
import { ReadLaterItem, ReadLaterStatus } from '@/src/types/readLater';

type FilterTab = 'all' | 'unread' | 'read';

export default function ReadLaterScreen() {
  const { items, unreadCount, readCount, totalCount, isLoading, removeItem, batchClearRead } =
    useReadLater();
  const [filter, setFilter] = useState<FilterTab>('all');

  const filteredItems =
    filter === 'all'
      ? items
      : items.filter((i) => i.status === filter);

  const handleClearRead = () => {
    if (readCount === 0) return;
    Alert.alert('确认清空', `确定要清空 ${readCount} 条已读内容吗？`, [
      { text: '取消', style: 'cancel' },
      { text: '清空', style: 'destructive', onPress: () => batchClearRead() },
    ]);
  };

  const renderItem = ({ item }: { item: ReadLaterItem }) => (
    <Pressable
      style={styles.item}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.newsId, title: item.title },
        })
      }
    >
      <Image source={item.image} style={styles.image} />
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.itemSummary} numberOfLines={1}>
          {item.summary}
        </Text>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: item.status === 'unread' ? '#e6f0f9' : '#e8f5e9' },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: item.status === 'unread' ? '#0066cc' : '#4CAF50' },
              ]}
            >
              {item.status === 'unread' ? '● 未读' : '✓ 已读'}
            </Text>
          </View>
        </View>
      </View>
      <Pressable
        style={styles.removeBtn}
        onPress={() => removeItem(item.newsId)}
        hitSlop={8}
      >
        <FontAwesome name="times-circle" size={20} color="#ccc" />
      </Pressable>
    </Pressable>
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: '稍后阅读',
          headerRight: () => (
            <Pressable onPress={handleClearRead} disabled={readCount === 0}>
              <Text
                style={[
                  styles.clearBtn,
                  { color: readCount > 0 ? '#ff3b30' : '#ccc' },
                ]}
              >
                清空已读
              </Text>
            </Pressable>
          ),
        }}
      />
      <View style={styles.container}>
        <View style={styles.tabs}>
          {([
            { key: 'all' as FilterTab, label: '全部', count: totalCount },
            { key: 'unread' as FilterTab, label: '未读', count: unreadCount },
            { key: 'read' as FilterTab, label: '已读', count: readCount },
          ]).map((tab) => (
            <Pressable
              key={tab.key}
              style={[
                styles.tab,
                filter === tab.key && styles.activeTab,
              ]}
              onPress={() => setFilter(tab.key)}
            >
              <Text
                style={[
                  styles.tabText,
                  filter === tab.key && styles.activeTabText,
                ]}
              >
                {tab.label}({tab.count})
              </Text>
            </Pressable>
          ))}
        </View>

        {filteredItems.length === 0 ? (
          <View style={styles.center}>
            <FontAwesome name="bookmark-o" size={48} color="#ddd" />
            <Text style={styles.emptyText}>暂无稍后阅读内容</Text>
          </View>
        ) : (
          <FlatList
            data={filteredItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.newsId.toString()}
            style={styles.list}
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
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#0066cc',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabText: {
    color: '#0066cc',
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  item: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
    alignItems: 'center',
  },
  image: {
    width: 80,
    height: 60,
    borderRadius: 6,
  },
  itemContent: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: 'transparent',
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '500',
    marginBottom: 4,
  },
  itemSummary: {
    fontSize: 13,
    color: '#999',
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
  },
  removeBtn: {
    padding: 8,
    marginLeft: 8,
  },
  clearBtn: {
    fontSize: 15,
    fontWeight: '500',
    marginRight: 5,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
  },
});
