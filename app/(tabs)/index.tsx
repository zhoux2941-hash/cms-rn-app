import { StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import { View } from '@/components/Themed';
import { useThemeColors } from '@/components/Themed';
import NewsCarousel from '@/components/news/NewsCarousel';
import NewsCategories from '@/components/news/NewsCategories';
import HotNewsList from '@/components/news/HotNewsList';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const colors = useThemeColors();

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // TODO: 刷新数据
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.screenBackground }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <NewsCarousel />
      <NewsCategories />
      <HotNewsList />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
