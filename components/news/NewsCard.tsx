import { View, StyleSheet, Pressable, ViewStyle, ImageStyle } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Text } from '@/components/Themed';
import { NewsItem } from '@/src/services/newsService';

interface NewsCardProps {
  item: NewsItem;
  imageStyle?: ImageStyle;
  containerStyle?: ViewStyle;
}

export default function NewsCard({ item, imageStyle, containerStyle }: NewsCardProps) {
  return (
    <Pressable
      style={[styles.newsItem, containerStyle]}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: {
            id: item.id,
            title: item.title,
          },
        })
      }
    >
      <Image source={item.image} style={[styles.newsImage, imageStyle]} />
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text style={styles.newsSummary}>{item.summary}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  newsItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  newsImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: 'transparent',
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
});
