import { StyleSheet, FlatList, Pressable, Text, View } from 'react-native';
import { router, Stack } from 'expo-router';
import { Image } from 'expo-image';
import { useBookmarks } from '@/src/store/newsStore';
import type { Article } from '@/src/types/article';

export default function BookmarksScreen() {
  const articles = useBookmarks();

  const renderItem = ({ item }: { item: Article }) => (
    <Pressable
      style={styles.item}
      onPress={() =>
        router.push({ pathname: '/news/[id]', params: { id: item.id, title: item.title } })
      }
    >
      <Image source={item.coverImage} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.summary} numberOfLines={1}>{item.summary}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.sourceName}>{item.primarySource.name}</Text>
          <Text style={styles.readCount}>阅读 {item.readCount}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <>
      <Stack.Screen options={{ title: '我的收藏' }} />
      <FlatList
        data={articles}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.container}
        ListEmptyComponent={
          <Text style={styles.empty}>暂无收藏文章</Text>
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  empty: { textAlign: 'center', marginTop: 100, fontSize: 15, color: '#999' },
  item: { flexDirection: 'row', padding: 15, backgroundColor: '#fff', marginBottom: 1 },
  image: { width: 100, height: 80, borderRadius: 8 },
  content: { flex: 1, marginLeft: 15 },
  title: { fontSize: 16, fontWeight: '500', marginBottom: 4 },
  summary: { fontSize: 14, color: '#666' },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 8 },
  sourceName: {
    fontSize: 12, color: '#999', backgroundColor: '#f0f0f0',
    paddingHorizontal: 6, paddingVertical: 2, borderRadius: 3,
  },
  readCount: { fontSize: 12, color: '#bbb' },
});
