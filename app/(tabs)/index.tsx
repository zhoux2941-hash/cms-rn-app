import { StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import { View } from '@/components/Themed';
import NewsCarousel from '@/components/news/NewsCarousel';
import NewsCategories from '@/components/news/NewsCategories';
import TopicSection from '@/components/news/TopicSection';
import HotNewsList from '@/components/news/HotNewsList';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    // TODO: 刷新数据
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  return (
    <ScrollView 
      style={styles.container} 
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <NewsCarousel />
      <NewsCategories />
      <TopicSection />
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
