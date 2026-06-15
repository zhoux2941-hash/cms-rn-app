import { View, Text, StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { articleList } from '@/src/mocks/articles';
import { formatSourceBadge } from '@/src/types/displayRules';

export default function HotNewsList() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>热门新闻</Text>
      {articleList.map((item) => (
        <Pressable
          key={item.articleId}
          style={styles.newsItem}
          onPress={() =>
            router.push({
              pathname: '/news/[id]',
              params: {
                id: item.articleId,
                title: item.title,
              },
            })
          }
        >
          <Image source={item.coverImage} style={styles.newsImage} />
          <View style={styles.newsContent}>
            <Text style={styles.newsTitle}>{item.title}</Text>
            <Text style={styles.newsSummary}>{item.summary}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.sourceName}>{item.primarySourceName}</Text>
              {formatSourceBadge(item.sourceCount) && (
                <Text style={styles.sourceBadge}>
                  {formatSourceBadge(item.sourceCount)}
                </Text>
              )}
            </View>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  newsItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  newsImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 10,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  sourceName: {
    fontSize: 12,
    color: '#999',
  },
  sourceBadge: {
    fontSize: 11,
    color: '#0066cc',
    backgroundColor: '#e6f0f9',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginLeft: 8,
    overflow: 'hidden',
  },
});
