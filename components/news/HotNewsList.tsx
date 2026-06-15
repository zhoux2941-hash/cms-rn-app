import { View, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Text } from '@/components/Themed';
import { mockNews } from '@/src/data/mockNews';
import FavoriteButton from './FavoriteButton';

export default function HotNewsList() {
  // 首页热门新闻取前 5 条
  const news = mockNews.slice(0, 5);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {news.map((item) => (
        <Pressable
          key={item.id}
          style={styles.newsItem}
          onPress={() =>
            router.push({
              pathname: '/news/[id]',
              params: {
                id: item.id,
                title: item.title,
              },
            })
          }
        >
          <Image source={item.image} style={styles.newsImage} />
          <View style={styles.newsContent}>
            <Text style={styles.newsTitle}>{item.title}</Text>
            <Text style={styles.newsSummary}>{item.summary}</Text>
          </View>
          <FavoriteButton id={item.id} />
        </Pressable>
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
  newsItem: {
    flexDirection: 'row',
    marginBottom: 15,
    alignItems: 'center',
  },
  newsImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: 'transparent',
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});
