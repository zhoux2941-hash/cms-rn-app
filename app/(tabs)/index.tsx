import { StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import { View } from '@/components/Themed';
import NewsCarousel from '@/components/news/NewsCarousel';
import NewsCategories from '@/components/news/NewsCategories';
import HotNewsList from '@/components/news/HotNewsList';
import UpdateBanner from '@/components/news/UpdateBanner';
import { useVersionContext } from '@/src/context/VersionContext';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const { checkForUpdate } = useVersionContext();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await checkForUpdate();
    } finally {
      setRefreshing(false);
    }
  }, [checkForUpdate]);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <UpdateBanner />
      <NewsCarousel />
      <NewsCategories />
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
