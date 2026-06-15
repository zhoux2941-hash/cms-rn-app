import { StyleSheet, Pressable, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Text, View } from '@/components/Themed';
import type { NewsItem } from '@/src/types';

interface ArticleCardProps {
  item: NewsItem;
  onPress: () => void;
  imageSize?: { width: number; height: number };
  style?: ViewStyle;
}

export default function ArticleCard({ item, onPress, imageSize, style }: ArticleCardProps) {
  const imgStyle = imageSize
    ? { width: imageSize.width, height: imageSize.height, borderRadius: 8 }
    : styles.image;

  return (
    <Pressable style={[styles.container, style]} onPress={onPress}>
      <Image source={item.image} style={imgStyle} />
      <View style={styles.content}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.summary}>{item.summary}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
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
    marginLeft: 15,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  summary: {
    fontSize: 14,
    color: '#666',
  },
});
