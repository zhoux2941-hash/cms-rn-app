import { FlatList, StyleSheet, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import { router } from 'expo-router';
import ArticleCard from '@/components/news/ArticleCard';
import type { NewsItem } from '@/src/types';
import { NEWS_ITEMS } from '@/src/mocks/data';

export default function NewsList({ categoryId }: { categoryId: number }) {
  const [refreshing, setRefreshing] = useState(false);
  const [news] = useState<NewsItem[]>(NEWS_ITEMS);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // TODO: 刷新数据
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const renderItem = ({ item }: { item: NewsItem }) => (
    <ArticleCard
      item={item}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: {
            id: item.id,
            title: item.title,
          },
        })
      }
    />
  );

  return (
    <FlatList
      data={news}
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
});
