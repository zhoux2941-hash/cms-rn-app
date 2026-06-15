import { View, Text, StyleSheet, Pressable, type TextStyle } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import type { NewsItem } from '@/src/services/newsService';

// Single card used by the home feed, category lists and search results. Every
// caller renders a `NewsItem` and navigates with the same `{ id }` param, so the
// detail screen always re-fetches the full record by id — no caller can pass a
// partial object that the detail page would then have to paper over.

function HighlightedText({
  text,
  query,
  style,
  numberOfLines,
}: {
  text: string;
  query?: string;
  style?: TextStyle;
  numberOfLines?: number;
}) {
  const q = query?.trim();
  const idx = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (!q || idx === -1) {
    return (
      <Text style={style} numberOfLines={numberOfLines}>
        {text}
      </Text>
    );
  }
  return (
    <Text style={style} numberOfLines={numberOfLines}>
      {text.slice(0, idx)}
      <Text style={styles.highlight}>{text.slice(idx, idx + q.length)}</Text>
      {text.slice(idx + q.length)}
    </Text>
  );
}

export default function NewsListItem({ item, query }: { item: NewsItem; query?: string }) {
  return (
    <Pressable
      style={styles.newsItem}
      onPress={() =>
        router.push({
          pathname: '/news/[id]',
          params: query ? { id: item.id, q: query } : { id: item.id },
        })
      }
    >
      <Image source={item.image} style={styles.newsImage} contentFit="cover" />
      <View style={styles.newsContent}>
        <HighlightedText text={item.title} query={query} style={styles.newsTitle} numberOfLines={2} />
        <Text style={styles.newsSummary} numberOfLines={2}>
          {item.summary}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  newsItem: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 1,
  },
  newsImage: {
    width: 100,
    height: 80,
    borderRadius: 8,
  },
  newsContent: {
    flex: 1,
    marginLeft: 15,
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 5,
    color: '#222',
  },
  newsSummary: {
    fontSize: 14,
    color: '#666',
  },
  highlight: {
    color: '#0066cc',
    backgroundColor: '#e6f0f9',
  },
});
