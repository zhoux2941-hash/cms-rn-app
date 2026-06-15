import { View, FlatList, StyleSheet, Pressable } from 'react-native';
import { Stack, router } from 'expo-router';
import { Image } from 'expo-image';
import { Text } from '@/components/Themed';
import { useFavorites } from '@/src/context/FavoritesContext';
import { mockNews } from '@/src/data/mockNews';
import FavoriteButton from '@/components/news/FavoriteButton';

export default function BookmarksScreen() {
  const { favorites } = useFavorites();

  const bookmarkedNews = mockNews.filter((item) => favorites.has(item.id));

  const renderItem = ({ item }: { item: typeof mockNews[0] }) => (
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
      <FavoriteButton id={item.id} style={styles.favoriteBtn} />
    </Pressable>
  );

  return (
    <>
      <Stack.Screen options={{ title: '我的收藏' }} />
      <FlatList
        data={bookmarkedNews}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.container}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>暂无收藏</Text>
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
  newsItem: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
    alignItems: 'center',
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
  favoriteBtn: {
    marginLeft: 8,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 120,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
