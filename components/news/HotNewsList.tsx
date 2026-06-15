import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import NewsListItem from '@/components/news/NewsListItem';
import { newsService, type NewsItem } from '@/src/services/newsService';

// Recommended feed on the home screen, sourced from the single data source so
// the cards and the detail page they open share identical records.
export default function HotNewsList() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    newsService.getNewsList().then((res) => {
      if (cancelled) return;
      setNews(res.items);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {loading ? (
        <ActivityIndicator color="#999" style={styles.loading} />
      ) : (
        news.map((item) => <NewsListItem key={item.id} item={item} />)
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 10,
  },
  loading: {
    paddingVertical: 30,
  },
});
