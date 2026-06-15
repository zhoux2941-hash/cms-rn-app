import { View, FlatList, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { Text } from '@/components/Themed';
import { Image } from 'expo-image';
import { getAuthorById } from '@/src/mock/authors';
import { getNewsByAuthor } from '@/src/mock/news';
import type { NewsListItem } from '@/src/types';

export default function AuthorScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const author = getAuthorById(id);
  const articles = getNewsByAuthor(id);

  if (!author) {
    return (
      <>
        <Stack.Screen options={{ title: '作者主页' }} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>未找到该作者</Text>
        </View>
      </>
    );
  }

  const renderItem = ({ item }: { item: NewsListItem }) => (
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
      </View>
    </Pressable>
  );

  return (
    <>
      <Stack.Screen options={{ title: author.name }} />
      <FlatList
        data={articles}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.container}
        ListHeaderComponent={
          <View style={styles.profile}>
            <Image source={author.avatar} style={styles.avatar} />
            <Text style={styles.name}>{author.name}</Text>
            <Text style={styles.bio}>{author.bio}</Text>
            <Text style={styles.articleCount}>{author.articleCount} 篇文章</Text>
          </View>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  notFoundText: {
    fontSize: 16,
    color: '#999',
  },
  profile: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 12,
  },
  articleCount: {
    fontSize: 13,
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
