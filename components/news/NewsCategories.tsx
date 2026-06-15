import { useEffect, useState } from 'react';
import { ScrollView, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { newsService, type Category } from '@/src/services/newsService';

export default function NewsCategories() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    let cancelled = false;
    newsService.getCategories().then((res) => {
      if (!cancelled) setCategories(res);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {categories.map((category) => (
        <Pressable
          key={category.id}
          onPress={() =>
            router.push({
              pathname: '/category/[id]',
              params: { id: category.id, name: category.name },
            })
          }
        >
          <Text style={styles.categoryItem}>{category.name}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    paddingVertical: 10,
  },
  categoryItem: {
    paddingHorizontal: 15,
    paddingVertical: 5,
    marginHorizontal: 5,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    overflow: 'hidden',
  },
});
