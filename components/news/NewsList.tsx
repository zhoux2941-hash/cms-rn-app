import { View, FlatList, StyleSheet, RefreshControl, ActivityIndicator } from 'react-native';
import { Text } from '@/components/Themed';
import { NewsItem } from '@/src/types/news';
import NewsCard from './NewsCard';

interface NewsListProps {
  items: NewsItem[];
  refreshing: boolean;
  onRefresh: () => void;
  onEndReached: () => void;
  loading?: boolean;
  hasMore?: boolean;
}

export default function NewsList({
  items,
  refreshing,
  onRefresh,
  onEndReached,
  loading = false,
  hasMore = false,
}: NewsListProps) {
  const renderFooter = () => {
    if (loading) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator size="small" color="#0066cc" />
        </View>
      );
    }
    if (items.length > 0 && !hasMore) {
      return (
        <View style={styles.footer}>
          <Text style={styles.footerText}>没有更多了</Text>
        </View>
      );
    }
    return null;
  };

  return (
    <FlatList
      data={items}
      renderItem={({ item }) => <NewsCard item={item} />}
      keyExtractor={(item) => item.id.toString()}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      onEndReached={hasMore && !loading ? onEndReached : undefined}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#999',
  },
});
