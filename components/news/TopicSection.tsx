import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { newsService } from '@/src/services/newsService';
import type { Topic } from '@/src/types';

export default function TopicSection() {
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    newsService.getTopicList().then(setTopics).catch(console.error);
  }, []);

  if (topics.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门专题</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {topics.map((topic) => (
          <Pressable
            key={topic.id}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: '/topic/[id]',
                params: { id: topic.id.toString(), title: topic.title },
              })
            }
          >
            <Image source={topic.coverImage} style={styles.coverImage} />
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {topic.title}
              </Text>
              <Text style={styles.cardDesc} numberOfLines={2}>
                {topic.description}
              </Text>
              <Text style={styles.articleCount}>{topic.articleCount} 篇文章</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 15,
    marginBottom: 12,
  },
  scrollContent: {
    paddingHorizontal: 15,
    gap: 12,
  },
  card: {
    width: 240,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#eee',
  },
  coverImage: {
    width: 240,
    height: 120,
  },
  cardBody: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDesc: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
    marginBottom: 8,
  },
  articleCount: {
    fontSize: 12,
    color: '#2f95dc',
    fontWeight: '500',
  },
});
