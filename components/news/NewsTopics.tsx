import { View, Text, ScrollView, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image } from 'expo-image';
import { newsService, Topic } from '@/src/services/newsService';

// 首页专题卡片行。与专题页头部共用 service 的 Topic 结构；
// 卡片跳转 /topic/[id] 的参数与新闻列表跳转 /news/[id] 保持同一套 {id, title} 契约。
export default function NewsTopics() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await newsService.getTopics();
        setTopics(data);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>专题</Text>
      {loading ? (
        <ActivityIndicator style={styles.state} color="#999" />
      ) : topics.length === 0 ? (
        <Text style={styles.empty}>暂无专题</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {topics.map((topic) => (
            <Pressable
              key={topic.id}
              style={styles.card}
              onPress={() =>
                router.push({
                  pathname: '/topic/[id]',
                  params: { id: topic.id, title: topic.title },
                })
              }
            >
              <Image source={topic.coverImage} style={styles.cover} contentFit="cover" />
              <Text style={styles.cardTitle} numberOfLines={1}>
                {topic.title}
              </Text>
              <Text style={styles.cardCount}>{topic.articleCount} 篇</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  state: {
    paddingVertical: 20,
  },
  empty: {
    fontSize: 14,
    color: '#999',
    paddingVertical: 20,
  },
  card: {
    width: 240,
    marginRight: 12,
  },
  cover: {
    width: 240,
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  cardCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
