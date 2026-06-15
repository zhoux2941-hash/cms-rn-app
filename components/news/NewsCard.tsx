import { StyleSheet, Pressable, ViewStyle } from 'react-native';
import { View } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { NewsArticle } from '@/src/services/newsService';

interface NewsCardProps {
  article: NewsArticle;
  imageSize?: { width: number; height: number };
  style?: ViewStyle;
}

export default function NewsCard({
  article,
  imageSize = { width: 100, height: 80 },
  style,
}: NewsCardProps) {
  return (
    <Pressable
      style={[styles.container, style]}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: article.id, title: article.title },
        })
      }
    >
      <Image
        source={article.image}
        style={[styles.image, { width: imageSize.width, height: imageSize.height }]}
      />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {article.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2}>
          {article.summary}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  image: {
    borderRadius: 8,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  summary: {
    fontSize: 14,
    color: '#666',
  },
});
