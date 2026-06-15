import { ScrollView, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Text } from '@/components/Themed';
import { Category } from '@/src/types/news';

interface NewsCategoriesProps {
  categories: Category[];
}

export default function NewsCategories({ categories }: NewsCategoriesProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {categories.map(category => (
        <Pressable
          key={category.id}
          onPress={() => router.push({
            pathname: '/category/[id]',
            params: {
              id: category.id,
              name: category.name,
            },
          })}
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
