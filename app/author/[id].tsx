import { StyleSheet, FlatList } from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { Image } from 'expo-image';
import { Text, View } from '@/components/Themed';
import ArticleCard from '@/components/news/ArticleCard';
import { getAuthorById, getArticlesByAuthor } from '@/src/mocks/data';

export default function AuthorProfileScreen() {
  const { id, name } = useLocalSearchParams();
  const authorId = Number(id);
  const author = getAuthorById(authorId);
  const articles = getArticlesByAuthor(authorId);

  const header = author ? (
    <View style={styles.profile}>
      <Image source={author.avatar} style={styles.avatar} />
      <View style={styles.profileInfo}>
        <Text style={styles.name}>{author.name}</Text>
        <Text style={styles.bio}>{author.bio}</Text>
      </View>
    </View>
  ) : null;

  return (
    <>
      <Stack.Screen options={{ title: (name as string) ?? '作者主页' }} />
      <FlatList
        data={articles}
        keyExtractor={(item) => item.id.toString()}
        ListHeaderComponent={
          <>
            {header}
            <Text style={styles.sectionTitle}>文章列表</Text>
          </>
        }
        renderItem={({ item }) => (
          <ArticleCard
            item={item}
            onPress={() =>
              router.push({
                pathname: '/news/[id]',
                params: { id: item.id, title: item.title },
              })
            }
          />
        )}
        style={styles.container}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profile: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: 'transparent',
  },
});
