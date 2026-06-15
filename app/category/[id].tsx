import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useState, useEffect, useCallback } from 'react';
import NewsList from '@/components/news/NewsList';
import { newsService } from '@/src/services/newsService';
import { NewsItem } from '@/src/types/news';

export default function CategoryScreen() {
  const { id, name } = useLocalSearchParams();
  const categoryId = Number(id);

  const [items, setItems] = useState<NewsItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const fetchPage = useCallback(async (pageNum: number, isRefresh: boolean = false) => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await newsService.getNewsList(categoryId, pageNum);
      if (pageNum === 1 || isRefresh) {
        setItems(response.items);
      } else {
        setItems(prev => [...prev, ...response.items]);
      }
      setHasMore(response.hasMore);
      setPage(pageNum);
    } catch (error) {
      console.error('获取分类新闻失败:', error);
    } finally {
      setLoading(false);
    }
  }, [categoryId, loading]);

  useEffect(() => {
    fetchPage(1);
  }, [categoryId]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const response = await newsService.getNewsList(categoryId, 1);
      setItems(response.items);
      setHasMore(response.hasMore);
      setPage(1);
    } catch (error) {
      console.error('刷新失败:', error);
    } finally {
      setRefreshing(false);
    }
  }, [categoryId]);

  const onEndReached = useCallback(() => {
    if (hasMore && !loading) {
      fetchPage(page + 1);
    }
  }, [hasMore, loading, page, fetchPage]);

  return (
    <>
      <Stack.Screen options={{ title: name as string }} />
      <View style={styles.container}>
        <NewsList
          items={items}
          refreshing={refreshing}
          onRefresh={onRefresh}
          onEndReached={onEndReached}
          loading={loading}
          hasMore={hasMore}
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
});
