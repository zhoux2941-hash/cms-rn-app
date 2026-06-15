import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { View, Text } from '@/components/Themed';
import NewsCard from './NewsCard';
import { MOCK_NEWS } from '@/src/services/mockData';

interface RelatedNewsProps {
  currentId: number;
  tags: string[];
  categoryId: number;
}

const MAX_RELATED = 4;

export default function RelatedNews({ currentId, tags, categoryId }: RelatedNewsProps) {
  const related = useMemo(() => {
    const tagSet = new Set(tags);

    return MOCK_NEWS
      .filter((item) => item.id !== currentId)
      .map((item) => {
        const matchedTags = (item.tags ?? []).filter((t) => tagSet.has(t)).length;
        const categoryMatch = item.categoryId === categoryId ? 1 : 0;
        return { item, score: matchedTags + categoryMatch };
      })
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_RELATED)
      .map(({ item }) => item);
  }, [currentId, tags, categoryId]);

  if (related.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>相关推荐</Text>
      {related.map((article) => (
        <NewsCard
          key={article.id}
          article={article}
          imageSize={{ width: 100, height: 80 }}
          style={styles.card}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e0e0e0',
    backgroundColor: 'transparent',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    marginBottom: 15,
  },
});
