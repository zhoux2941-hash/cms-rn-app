import { ScrollView, StyleSheet, Pressable } from 'react-native';
import { useState } from 'react';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { articleDetails } from '@/src/mocks/articles';
import { getDefaultSource, sortSources } from '@/src/types/displayRules';
import type { SourceVersion } from '@/src/types/article';

export default function NewsDetailScreen() {
  const { id, title } = useLocalSearchParams();
  const articleId = Number(id);
  const detail = articleDetails[articleId];

  const sortedSources = sortSources(detail.sources, detail.article.primarySourceId);
  const [activeSource, setActiveSource] = useState<SourceVersion>(
    () => getDefaultSource(detail)
  );

  const { article } = detail;
  const hasMultipleSources = sortedSources.length > 1;

  return (
    <>
      <Stack.Screen options={{ title: title as string }} />
      <ScrollView style={styles.container}>
        <Image source={activeSource.images[0]} style={styles.headerImage} />
        <View style={styles.body}>
          {/* 文章级标题（不随来源切换） */}
          <Text style={styles.title}>{article.title}</Text>

          {/* 来源切换器：仅多来源时显示 */}
          {hasMultipleSources && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.sourceSwitcher}
            >
              {sortedSources.map((source) => (
                <Pressable
                  key={source.id}
                  style={[
                    styles.sourcePill,
                    source.id === activeSource.id && styles.sourcePillActive,
                  ]}
                  onPress={() => setActiveSource(source)}
                >
                  <Text
                    style={[
                      styles.sourcePillText,
                      source.id === activeSource.id && styles.sourcePillTextActive,
                    ]}
                  >
                    {source.sourceName}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          )}

          {/* 当前来源元信息（随来源切换） */}
          <View style={styles.meta}>
            <View style={styles.metaLeft}>
              <Text style={styles.source}>{activeSource.sourceName}</Text>
              <Text style={styles.dot}>·</Text>
              <Text style={styles.author}>{activeSource.author}</Text>
            </View>
            <Text style={styles.time}>{activeSource.publishTime}</Text>
          </View>

          {/* 文章级标签（不随来源切换） */}
          <View style={styles.tags}>
            {article.tags.map((tag, index) => (
              <Text key={index} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>

          {/* 当前来源正文（随来源切换） */}
          <Text style={styles.contentText}>{activeSource.content}</Text>

          {/* 当前来源图片（随来源切换） */}
          {activeSource.images.length > 1 && (
            <View style={styles.imageGrid}>
              {activeSource.images.slice(1).map((image, index) => (
                <Image key={index} source={image} style={styles.gridImage} />
              ))}
            </View>
          )}

          {/* 文章级阅读数（不随来源切换） */}
          <View style={styles.footer}>
            <Text style={styles.readCount}>阅读 {article.readCount}</Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerImage: {
    width: '100%',
    height: 240,
  },
  body: {
    padding: 15,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 32,
    paddingHorizontal: 5,
  },
  sourceSwitcher: {
    marginBottom: 16,
    flexGrow: 0,
  },
  sourcePill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  sourcePillActive: {
    backgroundColor: '#0066cc',
  },
  sourcePillText: {
    fontSize: 13,
    color: '#666',
  },
  sourcePillTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 5,
    backgroundColor: 'transparent',
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  source: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  dot: {
    fontSize: 14,
    color: '#666',
    marginHorizontal: 5,
  },
  author: {
    fontSize: 14,
    color: '#666',
  },
  time: {
    fontSize: 14,
    color: '#999',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
  tag: {
    fontSize: 12,
    color: '#0066cc',
    backgroundColor: '#e6f0f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 8,
  },
  contentText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  imageGrid: {
    flexDirection: 'row',
    marginBottom: 25,
    paddingHorizontal: 5,
    backgroundColor: 'transparent',
  },
  gridImage: {
    flex: 1,
    height: 120,
    marginHorizontal: 5,
    borderRadius: 8,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 15,
    backgroundColor: 'transparent',
  },
  readCount: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
});
