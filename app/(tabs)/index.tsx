import { StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import NewsCarousel from '@/components/news/NewsCarousel';
import NewsCategories from '@/components/news/NewsCategories';
import HotNewsList from '@/components/news/HotNewsList';
import { newsService } from '@/src/services/newsService';
import { NewsItem, Category } from '@/src/types/news';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [carouselItems, setCarouselItems] = useState<{ id: number; image: string }[]>([]);

  const fetchData = useCallback(async () => {
    try {
      const [newsResponse, categoryList] = await Promise.all([
        newsService.getNewsList(undefined, 1),
        newsService.getCategories(),
      ]);
      setNews(newsResponse.items);
      setCategories(categoryList);
      // 取前 3 条新闻作为轮播图
      setCarouselItems(
        newsResponse.items.slice(0, 3).map((item) => ({ id: item.id, image: item.image }))
      );
    } catch (error) {
      console.error('获取首页数据失败:', error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  }, [fetchData]);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <NewsCarousel items={carouselItems} />
      <NewsCategories categories={categories} />
      <HotNewsList items={news} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
