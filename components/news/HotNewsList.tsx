import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import ArticleCard from '@/components/news/ArticleCard';
import { NEWS_ITEMS } from '@/src/mocks/data';

export default function HotNewsList() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {NEWS_ITEMS.map((item) => (
        <ArticleCard
          key={item.id}
          item={item}
          imageSize={{ width: 100, height: 100 }}
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: '/news/[id]',
              params: {
                id: item.id,
                title: item.title,
              },
            })
          }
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
    padding: 0,
    backgroundColor: 'transparent',
    marginBottom: 15,
  },
});
