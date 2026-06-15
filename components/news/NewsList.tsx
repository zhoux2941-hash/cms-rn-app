import { View, FlatList, StyleSheet, ActivityIndicator, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Text } from '@/components/Themed';
import { NewsItem } from '@/src/services/newsService';

// 展示型文章列表：只负责渲染传入的 NewsItem[] + loading/空态。
// 详情跳转（/news/[id]）只在这里写一次，分类页与专题页共用，结构不分叉。
export default function NewsList({ items, loading }: { items: NewsItem[]; loading?: boolean }) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#999" />
      </View>
    );
  }

  if (!items.length) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>暂无文章</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: NewsItem }) => (
    <Pressable
      style={styles.newsItem}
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
      <Image source={item.image} style={styles.newsImage} />
      <View style={styles.newsContent}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text style={styles.newsSummary}>{item.summary}</Text>
      </View>
    </Pressable>
  );

  return (
    <FlatList
      data={items}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      style={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    backgroundColor: '#f5f5f5',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
  },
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
