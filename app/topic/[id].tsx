import { StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import { Text, View } from '@/components/Themed';
import NewsList from '@/components/news/NewsList';
import { newsService, Topic, NewsItem } from '@/src/services/newsService';

export default function TopicScreen() {
  const { id, title } = useLocalSearchParams();
  const [topic, setTopic] = useState<Topic | null>(null);
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const detail = await newsService.getTopicDetail(Number(id));
        setTopic(detail.topic);
        setArticles(detail.articles);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return (
    <>
      <Stack.Screen options={{ title: (title as string) || topic?.title || '专题' }} />
      <View style={styles.container}>
        {topic && (
          <View style={styles.header}>
            <Image source={topic.coverImage} style={styles.cover} contentFit="cover" />
            <View style={styles.headerBody}>
              <Text style={styles.title}>{topic.title}</Text>
              <Text style={styles.description}>{topic.description}</Text>
              <Text style={styles.count}>共 {topic.articleCount} 篇</Text>
            </View>
          </View>
        )}
        <NewsList items={articles} loading={loading} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  cover: {
    width: '100%',
    height: 160,
  },
  headerBody: {
    padding: 15,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  count: {
    fontSize: 12,
    color: '#999',
  },
});
