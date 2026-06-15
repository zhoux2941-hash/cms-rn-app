import { FlatList, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { Text, View } from '@/components/Themed';
import { useFavorites, type FavoriteItem } from '@/src/store/favoritesStore';
import FavoriteButton from '@/components/news/FavoriteButton';

export default function BookmarksScreen() {
  const favorites = useFavorites();

  if (favorites.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>暂无收藏</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: FavoriteItem }) => (
    <Pressable
      style={styles.row}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: { id: item.id, title: item.title, summary: item.summary, image: item.image },
        })
      }
    >
      <Image source={item.image} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.summary} numberOfLines={2}>
          {item.summary}
        </Text>
      </View>
      <FavoriteButton item={item} />
    </Pressable>
  );

  return (
    <FlatList
      data={favorites}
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
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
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
    marginHorizontal: 15,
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
