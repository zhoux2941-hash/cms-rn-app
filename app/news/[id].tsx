import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { newsService, type NewsDetail } from '@/src/services/newsService';

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [detail, setDetail] = useState<NewsDetail | null>(null);
  const [loading, setLoading] = useState(true);

  // The screen only ever receives an `id`; it resolves the full record itself,
  // so every field below is guaranteed present — no params-based fallbacks.
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    newsService.getNewsDetail(Number(id)).then((result) => {
      if (cancelled) return;
      setDetail(result);
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: '加载中…' }} />
        <View style={styles.center}>
          <ActivityIndicator color="#999" />
        </View>
      </>
    );
  }

  if (!detail) {
    return (
      <>
        <Stack.Screen options={{ title: '未找到' }} />
        <View style={styles.center}>
          <Text style={styles.emptyText}>未找到该新闻</Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: detail.title }} />
      <ScrollView style={styles.container}>
        <Image source={detail.images[0]} style={styles.headerImage} contentFit="cover" />
        <View style={styles.content}>
          <Text style={styles.title}>{detail.title}</Text>

          <View style={styles.meta}>
            <View style={styles.metaLeft}>
              <Text style={styles.source}>{detail.source}</Text>
              <Text style={styles.dot}>·</Text>
              <Text style={styles.author}>{detail.author}</Text>
            </View>
            <Text style={styles.time}>{detail.publishTime}</Text>
          </View>

          <View style={styles.tags}>
            {detail.tags.map((tag, index) => (
              <Text key={index} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>

          <Text style={styles.bodyText}>{detail.content}</Text>

          <View style={styles.imageGrid}>
            {detail.images.slice(1).map((image, index) => (
              <Image key={index} source={image} style={styles.gridImage} contentFit="cover" />
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.readCount}>阅读 {detail.readCount}</Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  emptyText: {
    fontSize: 15,
    color: '#999',
  },
  headerImage: {
    width: '100%',
    height: 240,
  },
  content: {
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    lineHeight: 32,
    paddingHorizontal: 5,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 5,
    backgroundColor: 'transparent',
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  source: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  dot: {
    fontSize: 14,
    color: '#666',
    marginHorizontal: 5,
  },
  author: {
    fontSize: 14,
    color: '#666',
  },
  time: {
    fontSize: 14,
    color: '#999',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
  tag: {
    fontSize: 12,
    color: '#0066cc',
    backgroundColor: '#e6f0f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  imageGrid: {
    flexDirection: 'row',
    marginBottom: 25,
    paddingHorizontal: 5,
    backgroundColor: 'transparent',
  },
  gridImage: {
    flex: 1,
    height: 120,
    marginHorizontal: 5,
    borderRadius: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
    backgroundColor: 'transparent',
  },
  readCount: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
