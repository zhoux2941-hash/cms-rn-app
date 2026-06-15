import { View, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import NewsList from '@/components/news/NewsList';
import { newsService, NewsItem } from '@/src/services/newsService';

export default function CategoryScreen() {
  const { id, name } = useLocalSearchParams();
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await newsService.getNewsList(Number(id));
        setItems(data.items);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return (
    <>
      <Stack.Screen
        options={{
          title: name as string,
        }}
      />
      <View style={styles.container}>
        <NewsList items={items} loading={loading} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
