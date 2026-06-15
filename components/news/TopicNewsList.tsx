import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import EmptyState from '@/components/EmptyState';
import type { NewsItem } from '@/src/types';

interface TopicNewsListProps {
  articles: NewsItem[];
  topicId: number;
}

export default function TopicNewsList({ articles, topicId }: TopicNewsListProps) {
  if (articles.length === 0) {
    return (
      <EmptyState
        icon="folder-open-o"
        title="暂无文章"
        message="该专题下还没有相关文章"
      />
    );
  }

  const renderItem = ({ item }: { item: NewsItem }) => (
    <Pressable
      style={styles.newsItem}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: {
            id: item.id.toString(),
            title: item.title,
            topicId: topicId.toString(),
          },
        })
      }
    >
      <Image source={item.image} style={styles.newsImage} />
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text style={styles.newsSummary} numberOfLines={2}>
          {item.summary}
        </Text>
      </View>
    </Pressable>
  );

  return (
    <FlatList
      data={articles}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      scrollEnabled={false}
    />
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
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
