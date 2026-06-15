import { StyleSheet } from 'react-native';
import { View, Text } from '@/components/Themed';
import NewsCard from './NewsCard';
import { MOCK_NEWS } from '@/src/services/mockData';

export default function HotNewsList() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {MOCK_NEWS.map((item) => (
        <NewsCard
          key={item.id}
          article={item}
          imageSize={{ width: 100, height: 100 }}
          style={styles.card}
        />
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
  card: {
    marginBottom: 15,
  },
});
