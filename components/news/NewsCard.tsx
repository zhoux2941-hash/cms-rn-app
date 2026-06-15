import { View, StyleSheet, Pressable, type ViewStyle, type ImageStyle } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Text } from '@/components/Themed';
import type { NewsItem } from '@/src/services/newsService';

interface NewsCardProps {
  item: NewsItem;
  /** 外部容器样式 */
  style?: ViewStyle;
  /** 缩略图样式覆盖 */
  imageStyle?: ImageStyle;
}

/**
 * 统一新闻卡片 —— 首页热门、分类列表、相关推荐共用。
 * 只消费 NewsItem 的字段，不允许额外猜测。
 */
export default function NewsCard({ item, style, imageStyle }: NewsCardProps) {
  return (
    <Pressable
      style={[styles.card, style]}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.id, title: item.title },
        })
      }
    >
      <Image source={item.image} style={[styles.image, imageStyle]} />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.summary}>{item.summary}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
  },
  image: {
    width: 100,
    height: 80,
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
