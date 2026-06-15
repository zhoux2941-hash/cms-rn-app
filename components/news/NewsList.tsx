import { FlatList, StyleSheet, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import NewsCard from './NewsCard';
import { NewsArticle } from '@/src/services/newsService';
import { MOCK_NEWS } from '@/src/services/mockData';

export default function NewsList({ categoryId }: { categoryId: number }) {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // TODO: 刷新数据
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const renderItem = ({ item }: { item: NewsArticle }) => (
    <NewsCard
      article={item}
      imageSize={{ width: 100, height: 80 }}
      style={styles.newsItem}
    />
  );

  return (
    <FlatList
      data={MOCK_NEWS}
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
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
  },
});
