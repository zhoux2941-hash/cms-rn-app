import { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import SearchBar from '@/components/news/SearchBar';
import NewsListItem from '@/components/news/NewsListItem';
import { newsService, type NewsItem } from '@/src/services/newsService';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<NewsItem[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  // Guards against out-of-order responses: only the latest request may commit.
  const reqIdRef = useRef(0);

  const runSearch = useCallback(async (q: string, nextPage: number) => {
    const myReq = ++reqIdRef.current;
    if (nextPage === 1) setLoading(true);
    else setLoadingMore(true);

    const res = await newsService.searchNews(q, nextPage);
    if (myReq !== reqIdRef.current) return; // a newer search superseded this one

    setTotal(res.total);
    setHasMore(res.hasMore);
    setPage(res.page);
    setResults((prev) => (nextPage === 1 ? res.items : [...prev, ...res.items]));
    setLoading(false);
    setLoadingMore(false);
  }, []);

  // Debounced search whenever the query changes; empty query clears to idle.
  useEffect(() => {
    const q = query.trim();
    const timer = setTimeout(() => {
      if (!q) {
        reqIdRef.current++; // cancel any in-flight request
        setResults([]);
        setTotal(0);
        setHasMore(false);
        setPage(1);
        setLoading(false);
        return;
      }
      runSearch(q, 1);
    }, 300);
    return () => clearTimeout(timer);
  }, [query, runSearch]);

  const onEndReached = useCallback(() => {
    if (loading || loadingMore || !hasMore) return;
    runSearch(query.trim(), page + 1);
  }, [loading, loadingMore, hasMore, query, page, runSearch]);

  const hasQuery = query.trim().length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.searchBarWrap}>
        <SearchBar
          mode="input"
          value={query}
          onChangeText={setQuery}
          onCancel={() => router.back()}
          autoFocus
        />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color="#999" />
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <NewsListItem item={item} query={query.trim()} />}
          onEndReached={onEndReached}
          onEndReachedThreshold={0.4}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            total > 0 ? <Text style={styles.count}>共 {total} 条结果</Text> : null
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>
                {hasQuery ? '未找到相关新闻' : '输入关键词搜索新闻'}
              </Text>
            </View>
          }
          ListFooterComponent={
            loadingMore ? (
              <View style={styles.footer}>
                <ActivityIndicator color="#999" />
              </View>
            ) : null
          }
          contentContainerStyle={results.length === 0 ? styles.emptyContainer : undefined}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  searchBarWrap: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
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
  count: {
    fontSize: 13,
    color: '#999',
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  footer: {
    paddingVertical: 16,
  },
});
