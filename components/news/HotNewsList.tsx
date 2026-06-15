import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { getAllNews } from '@/src/mock/news';
import type { NewsListItem } from '@/src/types';

export default function HotNewsList() {
  const news = getAllNews();

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {news.map((item: NewsListItem) => (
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
            {item.author && (
              <Pressable
                style={styles.authorLine}
                onPress={() =>
                  router.push({
                    pathname: '/author/[id]',
                    params: { id: item.author!.id },
                  })
                }
              >
                <Text style={styles.authorName}>{item.author.name}</Text>
              </Pressable>
            )}
          </View>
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
  },
  newsImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 10,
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
  authorLine: {
    marginTop: 6,
  },
  authorName: {
    fontSize: 12,
    color: '#0066cc',
  },
});
