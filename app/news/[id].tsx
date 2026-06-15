import { useMemo } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { Text, View } from '@/components/Themed';
import { Image } from 'expo-image';
import { useTypography } from '@/contexts/TypographyContext';

export default function NewsDetailScreen() {
  const { id, title } = useLocalSearchParams();
  const { styles: typo } = useTypography();

  // Merge static layout styles with dynamic typography styles
  const s = useMemo(
    () => ({
      title: [baseStyles.title, typo.articleTitle],
      source: [baseStyles.source, typo.meta],
      dot: [baseStyles.dot, typo.meta],
      author: [baseStyles.author, typo.meta],
      time: [baseStyles.time, typo.meta],
      tag: [baseStyles.tag, typo.caption],
      content: [baseStyles.contentText, typo.body],
      readCount: [baseStyles.readCount, typo.meta],
    }),
    [typo],
  );

  const newsDetail = {
    title: title as string,
    publishTime: '2024-03-10 14:30',
    author: '张记者',
    source: '科技日报',
    readCount: 2341,
    content: `人工智能技术正在深刻改变着我们的生活方式。最新研究显示，AI在医疗诊断领域取得重大突破，准确率已达到95%以上。

专家表示，这项技术将为偏远地区的医疗资源不足问题提供新的解决方案。通过AI辅助诊断系统，基层医院也能提供高质量的初步诊断服务。

此外，AI技术在教育、交通等领域也展现出巨大潜力。例如：
• 智能教育系统可以为学生提供个性化学习方案
• 自动驾驶技术大幅提升道路安全性
• 智能城市管理提高资源利用效率

未来，随着技术的不断进步，AI将在更多领域发挥重要作用。`,
    images: ['https://picsum.photos/800/400?random=1', 'https://picsum.photos/800/400?random=2', 'https://picsum.photos/800/400?random=3'],
    tags: ['人工智能', '科技创新', '医疗科技'],
  };

  return (
    <>
      <Stack.Screen options={{ title: title as string }} />
      <ScrollView style={baseStyles.container}>
        <Image source={newsDetail.images[0]} style={baseStyles.headerImage} />
        <View style={baseStyles.contentWrapper}>
          <Text style={s.title}>{newsDetail.title}</Text>

          <View style={baseStyles.meta}>
            <View style={baseStyles.metaLeft}>
              <Text style={s.source}>{newsDetail.source}</Text>
              <Text style={s.dot}>·</Text>
              <Text style={s.author}>{newsDetail.author}</Text>
            </View>
            <Text style={s.time}>{newsDetail.publishTime}</Text>
          </View>

          <View style={baseStyles.tags}>
            {newsDetail.tags.map((tag, index) => (
              <Text key={index} style={s.tag}>
                {tag}
              </Text>
            ))}
          </View>

          <Text style={s.content}>{newsDetail.content}</Text>

          <View style={baseStyles.imageGrid}>
            {newsDetail.images.slice(1).map((image, index) => (
              <Image key={index} source={image} style={baseStyles.gridImage} />
            ))}
          </View>

          <View style={baseStyles.footer}>
            <Text style={s.readCount}>阅读 {newsDetail.readCount}</Text>
          </View>
        </View>
      </ScrollView>
    </>
  );
}

const baseStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerImage: {
    width: '100%',
    height: 240,
  },
  contentWrapper: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  title: {
    marginBottom: 20,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  source: {
    color: '#333',
    fontWeight: '500',
  },
  dot: {
    color: '#666',
    marginHorizontal: 5,
  },
  author: {
    color: '#666',
  },
  time: {
    color: '#999',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
  tag: {
    color: '#0066cc',
    backgroundColor: '#e6f0f9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 8,
    marginBottom: 8,
  },
  contentText: {
    color: '#333',
    marginBottom: 20,
  },
  imageGrid: {
    flexDirection: 'row',
    marginBottom: 25,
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
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
  readCount: {
    color: '#999',
    textAlign: 'center',
  },
});
