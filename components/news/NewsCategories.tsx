import { View, ScrollView, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { Text } from '@/components/Themed';
import { useCategories } from '@/src/contexts/CategoryContext';

export default function NewsCategories() {
  const { categories, isLoading } = useCategories();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="small" color="#999" />
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {categories.map((category) => (
        <Pressable
          key={category.id}
          onPress={() =>
            router.push({
              pathname: '/category/[slug]',
              params: { slug: category.slug },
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
