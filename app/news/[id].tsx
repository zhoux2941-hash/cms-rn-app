import { ScrollView, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { getNewsById } from '@/src/mock/news';
import type { NewsDetailData } from '@/src/types';

export default function NewsDetailScreen() {
  const { id, title } = useLocalSearchParams();

  // 从统一 mock 获取详情，找不到则用 fallback
  const detail: NewsDetailData = getNewsById(Number(id)) ?? {
    id: Number(id),
    title: title as string,
    summary: '',
    image: 'https://picsum.photos/800/400?random=1',
    publishTime: '2024-03-10 14:30',
    author: { id: 'a1', name: '张记者', avatar: 'https://picsum.photos/200/200?random=101' },
    source: '科技日报',
    readCount: 2341,
    content: '暂无内容',
    images: ['https://picsum.photos/800/400?random=1'],
    tags: [],
  };

  return (
    <>
      <Stack.Screen options={{ title: detail.title }} />
      <ScrollView style={styles.container}>
        <Image source={detail.images[0]} style={styles.headerImage} />
        <View style={styles.content}>
          <Text style={styles.title}>{detail.title}</Text>

          <View style={styles.meta}>
            <Pressable
              style={styles.authorRow}
              onPress={() =>
                router.push({
                  pathname: '/author/[id]',
                  params: { id: detail.author.id },
                })
              }
            >
              <Image source={detail.author.avatar} style={styles.authorAvatar} />
              <Text style={styles.source}>{detail.source}</Text>
              <Text style={styles.dot}>·</Text>
              <Text style={styles.authorName}>{detail.author.name}</Text>
            </Pressable>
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
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  authorAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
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
  authorName: {
    fontSize: 14,
    color: '#0066cc',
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
