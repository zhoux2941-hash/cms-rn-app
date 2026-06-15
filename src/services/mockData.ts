import { NewsArticle } from './newsService';

export const MOCK_NEWS: NewsArticle[] = [
  {
    id: 1,
    title: '科技创新引领未来：AI技术突破性进展',
    image: 'https://picsum.photos/200/200?random=1',
    summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...',
    categoryId: 2,
    tags: ['人工智能', '科技创新', '医疗科技'],
  },
  {
    id: 2,
    title: '全球气候变化：各国积极应对环境挑战',
    image: 'https://picsum.photos/200/200?random=2',
    summary: '联合国气候大会召开，各国代表共同商讨环保措施...',
    categoryId: 2,
    tags: ['气候变化', '环保', '科技创新'],
  },
  {
    id: 3,
    title: '体育盛事：世界杯精彩回顾',
    image: 'https://picsum.photos/200/200?random=3',
    summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...',
    categoryId: 3,
    tags: ['世界杯', '足球', '体育赛事'],
  },
  {
    id: 4,
    title: '文化艺术：博物馆夜游活动引关注',
    image: 'https://picsum.photos/200/200?random=4',
    summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...',
    categoryId: 5,
    tags: ['博物馆', '文化', '夜间活动'],
  },
  {
    id: 5,
    title: '教育改革：新政策促进教育公平',
    image: 'https://picsum.photos/200/200?random=5',
    summary: '教育部发布新政策，着力解决教育资源分配不均问题...',
    categoryId: 2,
    tags: ['教育改革', '教育公平', '科技创新'],
  },
];

export const MOCK_NEWS_DETAIL: Record<number, NewsArticle> = {
  1: {
    id: 1,
    title: '科技创新引领未来：AI技术突破性进展',
    image: 'https://picsum.photos/200/200?random=1',
    summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...',
    categoryId: 2,
    tags: ['人工智能', '科技创新', '医疗科技'],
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
    images: [
      'https://picsum.photos/800/400?random=1',
      'https://picsum.photos/800/400?random=2',
      'https://picsum.photos/800/400?random=3',
    ],
  },
  2: {
    id: 2,
    title: '全球气候变化：各国积极应对环境挑战',
    image: 'https://picsum.photos/200/200?random=2',
    summary: '联合国气候大会召开，各国代表共同商讨环保措施...',
    categoryId: 2,
    tags: ['气候变化', '环保', '科技创新'],
    publishTime: '2024-03-09 10:15',
    author: '李记者',
    source: '环球时报',
    readCount: 1892,
    content: `联合国气候变化大会近日在日内瓦召开，来自190多个国家的代表共同商讨应对全球气候变化的措施。

会议重点讨论了碳排放控制、可再生能源推广等议题。与会专家指出，过去十年全球平均气温上升了0.3摄氏度，极端天气事件频发。

各国代表纷纷表示将加大环保投入，推动绿色经济发展。中国代表团提出了多项创新性环保方案，获得与会各国好评。`,
    images: [
      'https://picsum.photos/800/400?random=4',
      'https://picsum.photos/800/400?random=5',
    ],
  },
  3: {
    id: 3,
    title: '体育盛事：世界杯精彩回顾',
    image: 'https://picsum.photos/200/200?random=3',
    summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...',
    categoryId: 3,
    tags: ['世界杯', '足球', '体育赛事'],
    publishTime: '2024-03-08 18:00',
    author: '王记者',
    source: '体育周刊',
    readCount: 5621,
    content: `本届世界杯在全球观众的热切关注下圆满落幕，赛事期间创造了多项历史新纪录。

决赛阶段的比赛尤为精彩，多场比赛进入加时赛甚至点球大战。据统计，本届世界杯总进球数达到172个，刷新了历史纪录。

赛事组织方面也获得了广泛好评，先进的VAR技术确保了判罚的准确性，为观众带来了更加公平、精彩的观赛体验。`,
    images: [
      'https://picsum.photos/800/400?random=6',
      'https://picsum.photos/800/400?random=7',
    ],
  },
  4: {
    id: 4,
    title: '文化艺术：博物馆夜游活动引关注',
    image: 'https://picsum.photos/200/200?random=4',
    summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...',
    categoryId: 5,
    tags: ['博物馆', '文化', '夜间活动'],
    publishTime: '2024-03-07 20:45',
    author: '陈记者',
    source: '文化报',
    readCount: 3104,
    content: `近期，全国多地博物馆纷纷推出夜间参观活动，吸引了大量年轻人前来打卡。

故宫博物院、国家博物馆等重点场馆的夜游名额常常"秒光"。夜间灯光下的展品呈现出与白天不同的独特魅力，配合沉浸式讲解体验，让参观者获得全新感受。

业内人士认为，博物馆夜游不仅丰富了市民夜间文化生活，也为文创产业发展带来了新的机遇。`,
    images: [
      'https://picsum.photos/800/400?random=8',
      'https://picsum.photos/800/400?random=9',
    ],
  },
  5: {
    id: 5,
    title: '教育改革：新政策促进教育公平',
    image: 'https://picsum.photos/200/200?random=5',
    summary: '教育部发布新政策，着力解决教育资源分配不均问题...',
    categoryId: 2,
    tags: ['教育改革', '教育公平', '科技创新'],
    publishTime: '2024-03-06 09:30',
    author: '刘记者',
    source: '教育日报',
    readCount: 1567,
    content: `教育部近日发布了一系列新政策，旨在促进全国范围内的教育公平。

新政策重点关注农村和偏远地区的教育资源配置，计划在未来三年内实现优质教育资源的远程共享。通过数字化教学平台，让偏远地区学生也能享受到一线城市的教育资源。

此外，新政策还鼓励高校和科技企业合作，推动AI技术在个性化教学中的应用，为每位学生提供定制化学习方案。`,
    images: [
      'https://picsum.photos/800/400?random=10',
      'https://picsum.photos/800/400?random=11',
    ],
  },
};
