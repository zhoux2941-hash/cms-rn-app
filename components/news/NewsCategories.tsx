import { View, Text, ScrollView, StyleSheet, Pressable, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useCategories } from '@/src/store/CategoryContext';

interface NewsCategoriesProps {
  /** 当前选中的分类 slug，用于高亮显示 */
  selectedSlug?: string;
}

export default function NewsCategories({ selectedSlug }: NewsCategoriesProps) {
  const { activeCategories, loading } = useCategories();

  // 首次加载且无缓存时显示骨架
  if (loading && activeCategories.length === 0) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="small" color="#0066cc" />
      </View>
    );
  }

  // 无可用分类时不渲染
  if (activeCategories.length === 0) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {activeCategories.map(category => {
        const isSelected = category.slug === selectedSlug;
        return (
          <Pressable
            key={category.slug}
            onPress={() =>
              router.push({
                pathname: '/category/[slug]',
                params: { slug: category.slug },
              })
            }
          >
            <Text
              style={[
                styles.categoryItem,
                isSelected && styles.categoryItemSelected,
              ]}
            >
              {category.name}
            </Text>
          </Pressable>
        );
      })}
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
    paddingVertical: 6,
    marginHorizontal: 5,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    overflow: 'hidden',
    fontSize: 14,
    color: '#333',
  },
  categoryItemSelected: {
    backgroundColor: '#0066cc',
    color: '#fff',
    fontWeight: '600',
  },
});
