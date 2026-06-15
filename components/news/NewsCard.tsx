import { View, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Text } from '@/components/Themed';
import { NewsItem } from '@/src/types/news';

interface NewsCardProps {
  item: NewsItem;
  onPress?: () => void;
}

export default function NewsCard({ item, onPress }: NewsCardProps) {
  const handlePress = onPress ?? (() => {
    router.push({
      pathname: '/news/[id]',
      params: { id: item.id },
    });
  });

  return (
    <Pressable style={styles.newsItem} onPress={handlePress}>
      <Image source={item.image} style={styles.newsImage} />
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
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
  },
  newsImage: {
    width: 100,
    height: 80,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 15,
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
  },
});
