import { View, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { useEffect, useRef } from 'react';
import NewsList from '@/components/news/NewsList';
import { useCategories } from '@/src/contexts/CategoryContext';

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { getCategoryBySlug, defaultCategory, isLoading } = useCategories();
  const hasRedirected = useRef(false);

  const category = getCategoryBySlug(slug);

  useEffect(() => {
    if (isLoading || hasRedirected.current) return;
    if (!category) {
      hasRedirected.current = true;
      Alert.alert('提示', '该分类不存在或已下线，已为您跳转到默认分类');
      router.replace({
        pathname: '/category/[slug]',
        params: { slug: defaultCategory.slug },
      });
    }
  }, [category, defaultCategory, isLoading]);

  if (!category) {
    return <View style={styles.container} />;
  }

  return (
    <>
      <Stack.Screen options={{ title: category.name }} />
      <View style={styles.container}>
        <NewsList categoryId={category.id} />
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
