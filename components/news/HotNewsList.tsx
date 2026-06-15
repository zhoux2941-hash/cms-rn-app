import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/Themed';
import { NewsItem } from '@/src/types/news';
import NewsCard from './NewsCard';

interface HotNewsListProps {
  items: NewsItem[];
}

export default function HotNewsList({ items }: HotNewsListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {items.map((item) => (
        <NewsCard key={item.id} item={item} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});
