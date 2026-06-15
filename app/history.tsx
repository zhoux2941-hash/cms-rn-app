import { useState, useCallback } from 'react';
import {
  StyleSheet,
  FlatList,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { HistoryRecord } from '@/src/types/history';
import { getHistory, removeHistoryItem, clearHistory } from '@/src/utils/historyStorage';

/**
 * 格式化相对时间
 */
function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  if (hours < 24) return `${hours}小时前`;
  if (days < 30) return `${days}天前`;

  // 超过30天显示具体日期
  const date = new Date(timestamp);
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export default function HistoryScreen() {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    const data = await getHistory();
    setHistory(data);
    setLoading(false);
  }, []);

  // 每次页面获得焦点时重新加载（从详情页返回时自动刷新）
  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [loadHistory])
  );

  const handleDelete = (item: HistoryRecord) => {
    Alert.alert('删除记录', `确定删除"${item.title}"的阅读记录？`, [
      { text: '取消', style: 'cancel' },
      {
        text: '删除',
        style: 'destructive',
        onPress: async () => {
          await removeHistoryItem(item.id);
          setHistory((prev) => prev.filter((r) => r.id !== item.id));
        },
      },
    ]);
  };

  const handleClearAll = () => {
    Alert.alert('清空全部', '确定清空所有阅读历史？此操作不可恢复。', [
      { text: '取消', style: 'cancel' },
      {
        text: '清空',
        style: 'destructive',
        onPress: async () => {
          await clearHistory();
          setHistory([]);
        },
      },
    ]);
  };

  const renderItem = ({ item }: { item: HistoryRecord }) => (
    <Pressable
      style={styles.newsItem}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.id, title: item.title },
        })
      }
      onLongPress={() => handleDelete(item)}
    >
      <Image source={item.image ? { uri: item.image } : undefined} style={styles.newsImage} />
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.newsSummary} numberOfLines={2}>
          {item.summary}
        </Text>
      </View>
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatRelativeTime(item.readAt)}</Text>
      </View>
    </Pressable>
  );

  const renderEmpty = () => {
    if (loading) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
        </View>
      );
    }
    return (
      <View style={styles.emptyContainer}>
        <FontAwesome name="history" size={48} color="#ccc" />
        <Text style={styles.emptyText}>暂无阅读记录</Text>
        <Text style={styles.emptyHint}>浏览新闻后，阅读过的文章会出现在这里</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {history.length > 0 && (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>共 {history.length} 条记录</Text>
          <Pressable onPress={handleClearAll} style={styles.clearButton}>
            <FontAwesome name="trash-o" size={14} color="#999" />
            <Text style={styles.clearText}>清空全部</Text>
          </Pressable>
        </View>
      )}

      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={history.length === 0 ? styles.emptyList : undefined}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 14,
    color: '#999',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
  },
  clearText: {
    fontSize: 14,
    color: '#999',
    marginLeft: 4,
  },
  list: {
    flex: 1,
  },
  emptyList: {
    flex: 1,
  },
  newsItem: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
    alignItems: 'center',
  },
  newsImage: {
    width: 100,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  newsContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
    backgroundColor: 'transparent',
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 6,
    lineHeight: 22,
  },
  newsSummary: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  timeContainer: {
    justifyContent: 'flex-start',
    paddingTop: 2,
    backgroundColor: 'transparent',
  },
  timeText: {
    fontSize: 12,
    color: '#bbb',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 120,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginTop: 16,
  },
  emptyHint: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
  },
});
