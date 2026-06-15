import { View, FlatList, StyleSheet, RefreshControl, Pressable, Text } from 'react-native';
import { useState, useCallback } from 'react';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useArticlesByCategory } from '@/src/store/newsStore';
import type { Article } from '@/src/types/article';

export default function NewsList({ categoryId }: { categoryId: number }) {
  const [refreshing, setRefreshing] = useState(false);
  const articles = useArticlesByCategory(categoryId);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // TODO: 实际刷新逻辑
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const renderItem = ({ item }: { item: Article }) => (
    <Pressable
      style={styles.newsItem}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.id, title: item.title },
        })
      }
    >
      <Image source={item.coverImage} style={styles.newsImage} />
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.newsSummary} numberOfLines={2}>{item.summary}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.sourceName}>{item.primarySource.name}</Text>
          {item.sourceVersions.length > 1 && (
            <Text style={styles.multiSource}>{item.sourceVersions.length}个来源</Text>
          )}
          <Text style={styles.readCount}>阅读 {item.readCount}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <FlatList
      data={articles}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  newsItem: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
  },
  newsImage: {
    width: 100,
    height: 80,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 15,
    backgroundColor: 'transparent',
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 8,
  },
  sourceName: {
    fontSize: 12,
    color: '#999',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
  },
  multiSource: {
    fontSize: 11,
    color: '#2f95dc',
    fontWeight: '500',
  },
  readCount: {
    fontSize: 12,
    color: '#bbb',
  },
});
