import { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, ActivityIndicator, View } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text } from '@/components/Themed';
import { Image } from 'expo-image';
import { newsService } from '@/src/services/newsService';
import { NewsDetail } from '@/src/types/news';

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams();
  const [detail, setDetail] = useState<NewsDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const data = await newsService.getNewsDetail(Number(id));
        if (data) {
          setDetail(data);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error('获取新闻详情失败:', error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchDetail();
    } else {
      setNotFound(true);
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <>
        <Stack.Screen options={{ title: '加载中...' }} />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#0066cc" />
        </View>
      </>
    );
  }

  if (notFound || !detail) {
    return (
      <>
        <Stack.Screen options={{ title: '新闻详情' }} />
        <View style={styles.center}>
          <Text style={styles.errorText}>新闻不存在或加载失败</Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: detail.title }} />
      <ScrollView style={styles.container}>
        <Image source={detail.images[0]} style={styles.headerImage} />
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

          <Text style={styles.articleContent}>{detail.content}</Text>

          <View style={styles.imageGrid}>
            {detail.images.slice(1).map((image, index) => (
              <Image key={index} source={image} style={styles.gridImage} />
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
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  errorText: {
    fontSize: 16,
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
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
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
  articleContent: {
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
    marginBottom: 20,
  },
  imageGrid: {
    flexDirection: 'row',
    marginBottom: 25,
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
