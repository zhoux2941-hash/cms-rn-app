import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { useEffect } from 'react';
import { useSelectedVersion, useNewsDispatch } from '@/src/store/newsStore';
import SourceSwitcher from '@/components/news/SourceSwitcher';

export default function NewsDetailScreen() {
  const { id } = useLocalSearchParams();
  const articleId = Number(id);
  const dispatch = useNewsDispatch();
  const { article, version, detail } = useSelectedVersion(articleId);

  // 进入详情页时标记已读
  useEffect(() => {
    if (articleId) {
      dispatch({ type: 'MARK_READ', articleId });
    }
  }, [articleId, dispatch]);

  if (!article) {
    return (
      <>
        <Stack.Screen options={{ title: '文章不存在' }} />
        <View style={styles.container}>
          <Text style={styles.notFound}>文章不存在或已被删除</Text>
        </View>
      </>
    );
  }

  const handleSelectVersion = (versionId: string) => {
    dispatch({ type: 'SELECT_VERSION', articleId, versionId });
  };

  return (
    <>
      <Stack.Screen options={{ title: article.title }} />
      <ScrollView style={styles.container}>
        {/* 来源切换器 — 放在正文上方，让用户第一时间感知多来源 */}
        <SourceSwitcher
          versions={article.sourceVersions}
          selectedVersionId={version?.versionId ?? ''}
          onSelect={handleSelectVersion}
        />

        {/* 封面图 — 来自当前版本的 detail 或文章的 coverImage */}
        {detail?.images?.[0] && (
          <Image source={detail.images[0]} style={styles.headerImage} />
        )}

        <View style={styles.contentWrapper}>
          {/* 标题 — 聚合层，不随来源变化 */}
          <Text style={styles.title}>{article.title}</Text>

          {/* Meta — 随来源变化 */}
          <View style={styles.meta}>
            <View style={styles.metaLeft}>
              <Text style={styles.source}>{version?.source.name}</Text>
              <Text style={styles.dot}>·</Text>
              <Text style={styles.author}>{version?.author}</Text>
            </View>
            <Text style={styles.time}>{version?.publishTime}</Text>
          </View>

          {/* 标签 — 聚合层，不随来源变化 */}
          <View style={styles.tags}>
            {article.tags.map((tag, index) => (
              <Text key={index} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>

          {/* 正文 — 来自当前 SourceVersion.detail */}
          <Text style={styles.bodyText}>
            {detail?.content ?? '正文加载中...'}
          </Text>

          {/* 配图网格 — 来自当前版本 */}
          {detail && detail.images.length > 1 && (
            <View style={styles.imageGrid}>
              {detail.images.slice(1).map((image, index) => (
                <Image key={index} source={image} style={styles.gridImage} />
              ))}
            </View>
          )}

          {/* Footer — 聚合层阅读数 */}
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
  notFound: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 16,
    color: '#999',
  },
  headerImage: {
    width: '100%',
    height: 240,
  },
  contentWrapper: {
    paddingHorizontal: 15,
    paddingTop: 20,
    paddingBottom: 30,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    lineHeight: 32,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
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
  bodyText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
    marginBottom: 20,
  },
  imageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 25,
    gap: 8,
    backgroundColor: 'transparent',
  },
  gridImage: {
    flex: 1,
    minWidth: 120,
    height: 120,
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
