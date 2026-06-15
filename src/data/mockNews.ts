/**
 * 统一 mock 新闻数据源
 * 供 HotNewsList、NewsList、bookmarks、news/[id] 共享使用
 */

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
  source: string;
  author: string;
  publishTime: string;
  tags: string[];
  content: string;
  images: string[];
  readCount: number;
}

export const mockNews: NewsItem[] = [
  {
    id: 1,
    title: '科技创新引领未来：AI技术突破性进展',
    summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...',
    image: 'https://picsum.photos/200/200?random=1',
    source: '科技日报',
    author: '张记者',
    publishTime: '2024-03-10 14:30',
    tags: ['人工智能', '科技创新', '医疗科技'],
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
    readCount: 2341,
  },
  {
    id: 2,
    title: '全球气候变化：各国积极应对环境挑战',
    summary: '联合国气候大会召开，各国代表共同商讨环保措施...',
    image: 'https://picsum.photos/200/200?random=2',
    source: '环球时报',
    author: '李记者',
    publishTime: '2024-03-09 10:15',
    tags: ['气候变化', '环境保护', '国际合作'],
    content: `联合国气候变化大会于近日召开，来自全球190多个国家的代表齐聚一堂，共同讨论应对气候变化的策略和措施。

会议重点关注以下几个议题：
• 碳排放交易机制的完善
• 可再生能源技术的推广
• 发展中国家气候适应资金支持
• 森林保护和生态修复

各国代表纷纷表示，气候变化是全人类面临的共同挑战，需要国际社会携手合作。`,
    images: [
      'https://picsum.photos/800/400?random=4',
      'https://picsum.photos/800/400?random=5',
      'https://picsum.photos/800/400?random=6',
    ],
    readCount: 1856,
  },
  {
    id: 3,
    title: '体育盛事：世界杯精彩回顾',
    summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...',
    image: 'https://picsum.photos/200/200?random=3',
    source: '体育周刊',
    author: '王记者',
    publishTime: '2024-03-08 20:00',
    tags: ['世界杯', '足球', '体育赛事'],
    content: `本届世界杯已经落下帷幕，但精彩的比赛瞬间仍让全球球迷回味无穷。

本届赛事创造了多项纪录：
• 总进球数创历史新高
• 观看直播的全球观众突破50亿人次
• 多场比赛出现经典逆转

决赛更是跌宕起伏，最终通过点球大战决出胜负，为球迷奉献了一场精彩绝伦的巅峰对决。`,
    images: [
      'https://picsum.photos/800/400?random=7',
      'https://picsum.photos/800/400?random=8',
      'https://picsum.photos/800/400?random=9',
    ],
    readCount: 5230,
  },
  {
    id: 4,
    title: '文化艺术：博物馆夜游活动引关注',
    summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...',
    image: 'https://picsum.photos/200/200?random=4',
    source: '文化报',
    author: '赵记者',
    publishTime: '2024-03-07 18:45',
    tags: ['文化', '博物馆', '夜经济'],
    content: `全国多家知名博物馆近期推出了夜间参观活动，取得了意想不到的热烈反响。

活动亮点包括：
• 沉浸式灯光秀展现文物之美
• 专家导览深度解读历史故事
• 互动体验区让游客亲手感受传统工艺
• 文创市集汇聚精美手工艺品

博物馆夜游不仅丰富了市民的文化生活，也为城市夜经济注入了新的活力。`,
    images: [
      'https://picsum.photos/800/400?random=10',
      'https://picsum.photos/800/400?random=11',
      'https://picsum.photos/800/400?random=12',
    ],
    readCount: 1423,
  },
  {
    id: 5,
    title: '教育改革：新政策促进教育公平',
    summary: '教育部发布新政策，着力解决教育资源分配不均问题...',
    image: 'https://picsum.photos/200/200?random=5',
    source: '教育时报',
    author: '陈记者',
    publishTime: '2024-03-06 09:30',
    tags: ['教育', '政策', '公平'],
    content: `教育部近日发布了一系列教育改革新政策，旨在促进教育资源的均衡分配。

新政策主要内容包括：
• 加大对农村和偏远地区学校的资金投入
• 推进城乡教师轮岗交流制度
• 完善在线教育平台建设
• 扩大优质学校对口帮扶范围

专家表示，这些措施将有效缩小城乡教育差距，让更多孩子享受到优质教育资源。`,
    images: [
      'https://picsum.photos/800/400?random=13',
      'https://picsum.photos/800/400?random=14',
      'https://picsum.photos/800/400?random=15',
    ],
    readCount: 987,
  },
];

/** 根据 id 查找单条新闻详情 */
export function getNewsById(id: number): NewsItem | undefined {
  return mockNews.find((n) => n.id === id);
}
