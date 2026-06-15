import type { Author, NewsItem, NewsDetail } from '@/src/types';

export const AUTHORS: Author[] = [
  {
    id: 1,
    name: '张记者',
    avatar: 'https://picsum.photos/100/100?random=author1',
    bio: '资深科技记者，关注人工智能与前沿技术发展，曾获多项新闻报道奖。',
  },
  {
    id: 2,
    name: '李编辑',
    avatar: 'https://picsum.photos/100/100?random=author2',
    bio: '国际新闻编辑，长期跟踪全球环境与气候议题，致力于深度报道。',
  },
  {
    id: 3,
    name: '王评论',
    avatar: 'https://picsum.photos/100/100?random=author3',
    bio: '文体评论员，热爱体育与文化艺术，擅长赛事解读与展览评论。',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 1,
    title: '科技创新引领未来：AI技术突破性进展',
    image: 'https://picsum.photos/200/200?random=1',
    summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...',
  },
  {
    id: 2,
    title: '全球气候变化：各国积极应对环境挑战',
    image: 'https://picsum.photos/200/200?random=2',
    summary: '联合国气候大会召开，各国代表共同商讨环保措施...',
  },
  {
    id: 3,
    title: '体育盛事：世界杯精彩回顾',
    image: 'https://picsum.photos/200/200?random=3',
    summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...',
  },
  {
    id: 4,
    title: '文化艺术：博物馆夜游活动引关注',
    image: 'https://picsum.photos/200/200?random=4',
    summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...',
  },
  {
    id: 5,
    title: '教育改革：新政策促进教育公平',
    image: 'https://picsum.photos/200/200?random=5',
    summary: '教育部发布新政策，着力解决教育资源分配不均问题...',
  },
];

/** Article ID → Author ID mapping */
const ARTICLE_AUTHOR_MAP: Record<number, number> = {
  1: 1,
  2: 2,
  3: 3,
  4: 3,
  5: 2,
};

export const NEWS_DETAILS: Record<number, NewsDetail> = {
  1: {
    id: 1,
    title: '科技创新引领未来：AI技术突破性进展',
    publishTime: '2024-03-10 14:30',
    author: { id: 1, name: '张记者' },
    source: '科技日报',
    readCount: 2341,
    content: `人工智能技术正在深刻改变着我们的生活方式。最新研究显示，AI在医疗诊断领域取得重大突破，准确率已达到95%以上。

专家表示，这项技术将为偏远地区的医疗资源不足问题提供新的解决方案。通过AI辅助诊断系统，基层医院也能提供高质量的初步诊断服务。

此外，AI技术在教育、交通等领域也展现出巨大潜力。例如：
• 智能教育系统可以为学生提供个性化学习方案
• 自动驾驶技术大幅提升道路安全性
• 智能城市管理提高资源利用效率

未来，随着技术的不断进步，AI将在更多领域发挥重要作用。`,
    images: [
      'https://picsum.photos/800/400?random=1',
      'https://picsum.photos/800/400?random=2',
      'https://picsum.photos/800/400?random=3',
    ],
    tags: ['人工智能', '科技创新', '医疗科技'],
  },
};

export function getAuthorById(id: number): Author | undefined {
  return AUTHORS.find((a) => a.id === id);
}

export function getArticlesByAuthor(authorId: number): NewsItem[] {
  const articleIds = Object.entries(ARTICLE_AUTHOR_MAP)
    .filter(([, aId]) => aId === authorId)
    .map(([articleId]) => Number(articleId));
  return NEWS_ITEMS.filter((item) => articleIds.includes(item.id));
}
