import { StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import { View } from '@/components/Themed';
import NewsCarousel from '@/components/news/NewsCarousel';
import NewsCategories from '@/components/news/NewsCategories';
import NewsList from '@/components/news/NewsList';
import HotNewsList from '@/components/news/HotNewsList';
import { useCategories } from '@/src/store/CategoryContext';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const { defaultCategory, refresh } = useCategories();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  }, [refresh]);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <NewsCarousel />
      <NewsCategories selectedSlug={defaultCategory?.slug} />
      {defaultCategory && (
        <NewsList categorySlug={defaultCategory.slug} />
      )}
      <HotNewsList />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
