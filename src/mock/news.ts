import type { NewsListItem, NewsDetailData } from '@/src/types';
import { getAuthorById } from './authors';

// ─── 统一文章数据源 ────────────────────────────────

const newsData: NewsDetailData[] = [
  {
    id: 1,
    title: '科技创新引领未来：AI技术突破性进展',
    summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...',
    image: 'https://picsum.photos/200/200?random=1',
    author: { id: 'a1', name: '张记者', avatar: 'https://picsum.photos/200/200?random=101' },
    source: '科技日报',
    publishTime: '2024-03-10 14:30',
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
  },
  {
    id: 2,
    title: '全球气候变化：各国积极应对环境挑战',
    summary: '联合国气候大会召开，各国代表共同商讨环保措施...',
    image: 'https://picsum.photos/200/200?random=2',
    author: { id: 'a2', name: '李环保', avatar: 'https://picsum.photos/200/200?random=102' },
    source: '环球时报',
    publishTime: '2024-03-09 10:15',
    readCount: 1876,
    content: `联合国气候变化大会在日内瓦隆重召开，来自全球190多个国家的代表齐聚一堂，共同商讨应对气候变化的有效措施。

本次大会聚焦几个核心议题：
• 碳排放交易机制的全球统一标准
• 发展中国家绿色技术转让与资金支持
• 海洋生态保护与碳中和目标

中国代表团在大会上提出了"2060碳中和路线图"的最新进展，展示了在可再生能源、电动汽车和碳捕集技术方面取得的显著成就。

与会专家普遍认为，全球合作是应对气候危机的唯一出路。`,
    images: ['https://picsum.photos/800/400?random=4', 'https://picsum.photos/800/400?random=5'],
    tags: ['气候变化', '环保', '联合国'],
  },
  {
    id: 3,
    title: '体育盛事：世界杯精彩回顾',
    summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...',
    image: 'https://picsum.photos/200/200?random=3',
    author: { id: 'a3', name: '王体育', avatar: 'https://picsum.photos/200/200?random=103' },
    source: '体育周刊',
    publishTime: '2024-03-08 20:00',
    readCount: 5621,
    content: `本届世界杯已经进行了过半的赛程，多场精彩比赛让全球球迷大呼过瘾。

截至目前，本届世界杯已创造多项纪录：
• 总进球数创历史新高
• 在线观看人数突破50亿人次
• 首次引入AI裁判辅助系统

在淘汰赛阶段，多支传统强队展现出强大实力，同时也有黑马球队给人留下深刻印象。

随着比赛进入白热化阶段，冠军争夺愈发激烈。让我们期待接下来更加精彩的对决。`,
    images: ['https://picsum.photos/800/400?random=6', 'https://picsum.photos/800/400?random=7'],
    tags: ['世界杯', '足球', '体育赛事'],
  },
  {
    id: 4,
    title: '文化艺术：博物馆夜游活动引关注',
    summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...',
    image: 'https://picsum.photos/200/200?random=4',
    author: { id: 'a4', name: '陈文化', avatar: 'https://picsum.photos/200/200?random=104' },
    source: '文化报',
    publishTime: '2024-03-07 16:45',
    readCount: 982,
    content: `近期，全国多地博物馆相继推出"博物馆奇妙夜"活动，将开放时间延长至晚间10点，吸引了大量年轻观众。

这一创新举措的亮点包括：
• 沉浸式灯光秀与文物展示相结合
• AR导览让古老文物"活"起来
• 文创市集与非遗手工体验

据统计，夜间参观的门票在开放预约后5分钟内即告售罄，反映出公众对文化消费的强烈需求。

专家表示，博物馆夜游模式不仅提升了公共文化服务效能，也为城市夜间经济注入了文化内涵。`,
    images: ['https://picsum.photos/800/400?random=8', 'https://picsum.photos/800/400?random=9'],
    tags: ['博物馆', '文化艺术', '夜经济'],
  },
  {
    id: 5,
    title: '教育改革：新政策促进教育公平',
    summary: '教育部发布新政策，着力解决教育资源分配不均问题...',
    image: 'https://picsum.photos/200/200?random=5',
    author: { id: 'a1', name: '张记者', avatar: 'https://picsum.photos/200/200?random=101' },
    source: '教育导报',
    publishTime: '2024-03-06 09:30',
    readCount: 3210,
    content: `教育部近日发布了新一轮教育改革方案，重点聚焦教育资源均衡分配问题。

新政策的核心内容包括：
• 优质教师轮岗制度全面推行
• 远程教育平台覆盖所有农村地区
• 建立城乡学校"一对一"帮扶机制

该方案还提出，将在三年内投入500亿元专项资金，用于改善农村和偏远地区学校的硬件设施和教学质量。

教育专家认为，这一政策的实施将有效缩小城乡教育差距，为更多农村孩子提供优质教育机会。`,
    images: ['https://picsum.photos/800/400?random=10', 'https://picsum.photos/800/400?random=11'],
    tags: ['教育改革', '教育公平', '政策解读'],
  },
  {
    id: 6,
    title: '深海探测新突破：万米深渊生命之谜',
    summary: '我国深海探测器在马里亚纳海沟发现新物种...',
    image: 'https://picsum.photos/200/200?random=6',
    author: { id: 'a1', name: '张记者', avatar: 'https://picsum.photos/200/200?random=101' },
    source: '科学探索',
    publishTime: '2024-03-05 11:20',
    readCount: 4150,
    content: `我国自主研发的深海探测器"奋斗者号"近日在马里亚纳海沟完成了最新的深潜任务，在10909米的深度发现了多种此前未知的生物物种。

这些新发现的生物包括：
• 一种能在极端高压下生存的透明鱼类
• 利用化学能而非光能的全新微生物群落
• 具有生物发光特性的深海软体动物

科学家表示，这些发现对于理解生命起源和极端环境下的生物适应性具有重要科学价值。

此次深潜还采集了大量深海沉积物样本，有望揭示更多关于地球早期环境的信息。`,
    images: ['https://picsum.photos/800/400?random=12', 'https://picsum.photos/800/400?random=13'],
    tags: ['深海探测', '科学发现', '海洋生物'],
  },
];

// ─── 查询函数 ─────────────────────────────────────

/** 获取所有文章（列表视图） */
export function getAllNews(): NewsListItem[] {
  return newsData.map(({ id, title, summary, image, author }) => ({
    id,
    title,
    summary,
    image,
    author,
  }));
}

/** 按 ID 获取文章详情 */
export function getNewsById(id: number): NewsDetailData | undefined {
  return newsData.find((n) => n.id === id);
}

/** 按作者 ID 获取其文章列表 */
export function getNewsByAuthor(authorId: string): NewsListItem[] {
  return newsData
    .filter((n) => n.author.id === authorId)
    .map(({ id, title, summary, image, author }) => ({
      id,
      title,
      summary,
      image,
      author,
    }));
}
