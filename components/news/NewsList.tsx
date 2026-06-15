import { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import NewsListItem from '@/components/news/NewsListItem';
import { newsService, type NewsItem } from '@/src/services/newsService';

// Category list, paginated. Shares the card and data source with the home feed
// and search, so a tapped item always resolves to a complete detail.
export default function NewsList({ categoryId }: { categoryId: number }) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const reqIdRef = useRef(0);

  const load = useCallback(
    async (nextPage: number) => {
      const myReq = ++reqIdRef.current;
      if (nextPage === 1) setLoading(true);
      else setLoadingMore(true);

      const res = await newsService.getNewsList(categoryId, nextPage);
      if (myReq !== reqIdRef.current) return;

      setNews((prev) => (nextPage === 1 ? res.items : [...prev, ...res.items]));
      setPage(res.page);
      setHasMore(res.hasMore);
      setLoading(false);
      setLoadingMore(false);
    },
    [categoryId]
  );

  useEffect(() => {
    load(1);
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await load(1);
    setRefreshing(false);
  }, [load]);

  const onEndReached = useCallback(() => {
    if (loading || loadingMore || refreshing || !hasMore) return;
    load(page + 1);
  }, [loading, loadingMore, refreshing, hasMore, page, load]);

  return (
    <FlatList
      data={news}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <NewsListItem item={item} />}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.4}
      style={styles.container}
      ListEmptyComponent={
        !loading ? (
          <View style={styles.center}>
            <Text style={styles.emptyText}>暂无新闻</Text>
          </View>
        ) : null
      }
      ListFooterComponent={
        loadingMore ? (
          <View style={styles.footer}>
            <ActivityIndicator color="#999" />
          </View>
        ) : null
      }
      contentContainerStyle={news.length === 0 ? styles.emptyContainer : undefined}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyContainer: {
    flexGrow: 1,
  },
  emptyText: {
    fontSize: 15,
    color: '#999',
  },
  footer: {
    paddingVertical: 16,
  },
});
