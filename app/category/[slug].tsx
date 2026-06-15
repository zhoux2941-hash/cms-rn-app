import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack, router } from 'expo-router';
import { useEffect } from 'react';
import NewsList from '@/components/news/NewsList';
import { useCategories } from '@/src/store/CategoryContext';
import { findCategoryBySlug } from '@/src/utils/categoryResolution';

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { activeCategories, defaultCategory, loading } = useCategories();

  // 用 slug 从 store 中查找分类
  const category = slug
    ? findCategoryBySlug(activeCategories, slug)
    : null;

  // slug 无效 → 自动跳到默认分类
  useEffect(() => {
    if (
      !loading &&
      slug &&
      !findCategoryBySlug(activeCategories, slug) &&
      defaultCategory
    ) {
      router.replace({
        pathname: '/category/[slug]',
        params: { slug: defaultCategory.slug },
      });
    }
  }, [slug, activeCategories, defaultCategory, loading]);

  // 无可用分类的空态
  if (!loading && !category && !defaultCategory) {
    return (
      <>
        <Stack.Screen options={{ title: '分类' }} />
        <View style={styles.empty}>
          <Text style={styles.emptyText}>暂无分类内容</Text>
        </View>
      </>
    );
  }

  // 正在加载或正在 redirect
  if (!category) {
    return (
      <>
        <Stack.Screen options={{ title: '加载中...' }} />
        <View style={styles.empty}>
          <Text style={styles.emptyText}>加载中...</Text>
        </View>
      </>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: category.name }} />
      <View style={styles.container}>
        <NewsList categorySlug={category.slug} />
      </View>
    </>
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
    backgroundColor: '#f5f5f5',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});
