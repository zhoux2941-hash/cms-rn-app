import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Text } from '@/components/Themed';
import NewsCard from './NewsCard';
import { useRelatedNews } from '@/hooks/useRelatedNews';

interface RelatedNewsProps {
  currentId: number;
  tags?: string[];
  categoryId?: number;
}

/**
 * 相关推荐区块 —— 详情页底部展示。
 * 数据来自 useRelatedNews hook，卡片复用 NewsCard（与首页、分类列表同一套模型）。
 */
export default function RelatedNews({ currentId, tags, categoryId }: RelatedNewsProps) {
  const { related, loading } = useRelatedNews({ currentId, tags, categoryId });

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" color="#0066cc" />
      </View>
    );
  }

  if (related.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.divider} />
        <Text style={styles.title}>相关推荐</Text>
        <View style={styles.divider} />
      </View>

      {related.map((item) => (
        <NewsCard key={item.id} item={item} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    marginTop: 10,
    paddingTop: 15,
  },
  loadingContainer: {
    paddingVertical: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginTop: 10,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
    backgroundColor: 'transparent',
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: '#e8e8e8',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 12,
    color: '#333',
  },
});
