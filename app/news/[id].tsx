import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import RelatedNews from '@/components/news/RelatedNews';
import { MOCK_NEWS_DETAIL } from '@/src/services/mockData';
import { normalizeArticle } from '@/src/services/newsService';

export default function NewsDetailScreen() {
  const { id, title } = useLocalSearchParams();
  const articleId = Number(id);

  const raw = MOCK_NEWS_DETAIL[articleId];
  const detail = raw
    ? normalizeArticle(raw)
    : normalizeArticle({
        id: articleId,
        title: title as string,
        image: 'https://picsum.photos/800/400?random=1',
        summary: '',
        content: '',
        tags: [],
        categoryId: 0,
      });

  return (
    <>
      <Stack.Screen options={{ title: detail.title }} />
      <ScrollView style={styles.container}>
        <Image source={detail.images[0] ?? detail.image} style={styles.headerImage} />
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

          {detail.tags.length > 0 && (
            <View style={styles.tags}>
              {detail.tags.map((tag, index) => (
                <Text key={index} style={styles.tag}>
                  {tag}
                </Text>
              ))}
            </View>
          )}

          <Text style={styles.articleText}>{detail.content}</Text>

          {detail.images.length > 1 && (
            <View style={styles.imageGrid}>
              {detail.images.slice(1).map((image, index) => (
                <Image key={index} source={image} style={styles.gridImage} />
              ))}
            </View>
          )}

          <View style={styles.footer}>
            <Text style={styles.readCount}>阅读 {detail.readCount}</Text>
          </View>

          <RelatedNews
            currentId={articleId}
            tags={detail.tags}
            categoryId={detail.categoryId}
          />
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
  content: {
    padding: 15,
  },
  articleText: {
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
