import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { useCommentCount } from '@/src/contexts/CommentCountContext';
import { FontAwesome } from '@expo/vector-icons';

interface NewsListItemProps {
  item: { id: number; title: string; image: string; summary: string };
}

export default function NewsListItem({ item }: NewsListItemProps) {
  const { getCommentCount } = useCommentCount();
  const count = getCommentCount(item.id);

  return (
    <Pressable
      style={styles.newsItem}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.id, title: item.title },
        })
      }
    >
      <Image source={item.image} style={styles.newsImage} />
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text style={styles.newsSummary}>{item.summary}</Text>
        <View style={styles.metaRow}>
          <FontAwesome name="comment-o" size={12} color="#999" />
          <Text style={styles.commentCount}>{count}</Text>
        </View>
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
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    backgroundColor: 'transparent',
  },
  commentCount: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
});
