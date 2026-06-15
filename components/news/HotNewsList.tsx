import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useArticles } from '@/src/store/newsStore';

export default function HotNewsList() {
  const articles = useArticles();
  // 按阅读数降序取前 5 篇作为热门
  const hotNews = [...articles].sort((a, b) => b.readCount - a.readCount).slice(0, 5);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {hotNews.map((item) => (
        <Pressable
          key={item.id}
          style={styles.newsItem}
          onPress={() =>
            router.push({
              pathname: '/news/[id]',
              params: { id: item.id, title: item.title },
            })
          }
        >
          <Image source={item.coverImage} style={styles.newsImage} />
          <View style={styles.newsContent}>
            <Text style={styles.newsTitle}>{item.title}</Text>
            <Text style={styles.newsSummary} numberOfLines={2}>{item.summary}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.sourceName}>{item.primarySource.name}</Text>
              <Text style={styles.readCount}>阅读 {item.readCount}</Text>
            </View>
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  sourceName: {
    fontSize: 12,
    color: '#999',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    marginRight: 10,
  },
  readCount: {
    fontSize: 12,
    color: '#bbb',
  },
});
