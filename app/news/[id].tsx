import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { getNewsById } from '@/src/data/mockNews';
import FavoriteButton from '@/components/news/FavoriteButton';

export default function NewsDetailScreen() {
  const { id, title } = useLocalSearchParams();
  const article = getNewsById(Number(id));

  // 兜底：找不到文章时用路由参数显示最小信息
  const newsDetail = {
    title: (article?.title ?? title) as string,
    publishTime: article?.publishTime ?? '',
    author: article?.author ?? '',
    source: article?.source ?? '',
    readCount: article?.readCount ?? 0,
    content: article?.content ?? '',
    images: article?.images ?? [],
    tags: article?.tags ?? [],
  };

  const articleId = Number(id);

  return (
    <>
      <Stack.Screen options={{ title: newsDetail.title }} />
      <ScrollView style={styles.container}>
        {newsDetail.images[0] && (
          <Image source={newsDetail.images[0]} style={styles.headerImage} />
        )}
        <View style={styles.content}>
          <Text style={styles.title}>{newsDetail.title}</Text>

          <View style={styles.meta}>
            <View style={styles.metaLeft}>
              {newsDetail.source ? <Text style={styles.source}>{newsDetail.source}</Text> : null}
              {newsDetail.source && newsDetail.author ? <Text style={styles.dot}>·</Text> : null}
              {newsDetail.author ? <Text style={styles.author}>{newsDetail.author}</Text> : null}
              {newsDetail.publishTime ? (
                <Text style={styles.time}>  {newsDetail.publishTime}</Text>
              ) : null}
            </View>
            <FavoriteButton id={articleId} size={24} />
          </View>

          {newsDetail.tags.length > 0 && (
            <View style={styles.tags}>
              {newsDetail.tags.map((tag, index) => (
                <Text key={index} style={styles.tag}>
                  {tag}
                </Text>
              ))}
            </View>
          )}

          <Text style={styles.body}>{newsDetail.content}</Text>

          {newsDetail.images.length > 1 && (
            <View style={styles.imageGrid}>
              {newsDetail.images.slice(1).map((image, index) => (
                <Image key={index} source={image} style={styles.gridImage} />
              ))}
            </View>
          )}

          <View style={styles.footer}>
            <Text style={styles.readCount}>阅读 {newsDetail.readCount}</Text>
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
    padding: 16,
    backgroundColor: '#fff',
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
    flex: 1,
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
  body: {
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
