import { ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import LoadingState from '@/components/LoadingState';
import EmptyState from '@/components/EmptyState';
import TopicNewsList from '@/components/news/TopicNewsList';
import { newsService } from '@/src/services/newsService';
import type { TopicDetail, TopicDetailParams } from '@/src/types';

export default function TopicDetailScreen() {
  const { id, title } = useLocalSearchParams() as unknown as TopicDetailParams;

  const [topicDetail, setTopicDetail] = useState<TopicDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchDetail = useCallback(async () => {
    try {
      setError(null);
      const detail = await newsService.getTopicDetail(Number(id));
      setTopicDetail(detail);
    } catch (err: any) {
      setError(err.message || '加载失败');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchDetail();
  }, [fetchDetail]);

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: (title as string) || '专题详情' }} />
        <LoadingState message="加载专题内容..." />
      </>
    );
  }

  if (error || !topicDetail) {
    return (
      <>
        <Stack.Screen options={{ title: (title as string) || '专题详情' }} />
        <EmptyState
          icon="exclamation-circle"
          title="加载失败"
          message={error || '专题不存在'}
        />
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: topicDetail.title }} />
      <ScrollView
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Image source={topicDetail.coverImage} style={styles.coverImage} />

        <View style={styles.header}>
          <Text style={styles.title}>{topicDetail.title}</Text>
          <Text style={styles.description}>{topicDetail.description}</Text>
          <Text style={styles.articleCount}>
            共 {topicDetail.articles.length} 篇文章
          </Text>
        </View>

        <TopicNewsList
          articles={topicDetail.articles}
          topicId={topicDetail.id}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  coverImage: {
    width: '100%',
    height: 200,
  },
  header: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 30,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 10,
  },
  articleCount: {
    fontSize: 13,
    color: '#2f95dc',
    fontWeight: '500',
  },
});
