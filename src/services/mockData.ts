import type { Category, NewsDetail } from './types';

// The one and only dataset. Home feed, category pages, search and the detail
// screen all read from this through `newsService`, so every record exposes the
// full set of fields and nothing has to be faked downstream.

export const categories: Category[] = [
  { id: 1, name: '推荐' },
  { id: 2, name: '科技' },
  { id: 3, name: '体育' },
  { id: 4, name: '财经' },
  { id: 5, name: '娱乐' },
];

export const articles: NewsDetail[] = [
  {
    id: 1,
    categoryId: 2,
    title: '科技创新引领未来：AI技术突破性进展',
    summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破，准确率已达95%以上。',
    image: 'https://picsum.photos/800/400?random=1',
    images: [
      'https://picsum.photos/800/400?random=1',
      'https://picsum.photos/800/400?random=101',
      'https://picsum.photos/800/400?random=102',
    ],
    content:
      '人工智能技术正在深刻改变医疗行业。最新研究显示，AI 辅助诊断系统在影像识别上的准确率已达到 95% 以上。\n\n专家表示，这项技术有望缓解偏远地区医疗资源不足的问题，让基层医院也能提供高质量的初步诊断。',
    publishTime: '2024-03-10 14:30',
    author: '张明',
    source: '科技日报',
    tags: ['人工智能', '科技创新', '医疗科技'],
    readCount: 2341,
  },
  {
    id: 2,
    categoryId: 2,
    title: '国产芯片实现自主突破',
    summary: '新一代制程工艺正式量产，性能与良率较上一代显著提升。',
    image: 'https://picsum.photos/800/400?random=2',
    images: [
      'https://picsum.photos/800/400?random=2',
      'https://picsum.photos/800/400?random=201',
    ],
    content:
      '国内厂商宣布新一代制程工艺正式量产，标志着自主研发能力迈上新台阶。\n\n据介绍，新工艺在功耗与良率方面均有明显改善，将率先应用于移动终端与服务器领域。',
    publishTime: '2024-03-09 09:15',
    author: '李华',
    source: '财经科技网',
    tags: ['半导体', '芯片', '自主研发'],
    readCount: 1876,
  },
  {
    id: 3,
    categoryId: 3,
    title: '体育盛事：世界杯精彩回顾',
    summary: '本届世界杯创造多项新纪录，精彩比赛让全球观众印象深刻。',
    image: 'https://picsum.photos/800/400?random=3',
    images: [
      'https://picsum.photos/800/400?random=3',
      'https://picsum.photos/800/400?random=301',
      'https://picsum.photos/800/400?random=302',
    ],
    content:
      '本届世界杯落下帷幕，多项赛事纪录被刷新。\n\n从小组赛到决赛，球队展现出极高的竞技水平，也为球迷奉献了一场场难忘的对决。',
    publishTime: '2024-03-08 18:00',
    author: '王强',
    source: '体育周报',
    tags: ['足球', '世界杯', '体育赛事'],
    readCount: 5210,
  },
  {
    id: 4,
    categoryId: 3,
    title: '职业篮球联赛季后赛打响',
    summary: '总决赛对阵正式出炉，多支强队凭借稳定发挥成功晋级。',
    image: 'https://picsum.photos/800/400?random=4',
    images: [
      'https://picsum.photos/800/400?random=4',
      'https://picsum.photos/800/400?random=401',
    ],
    content:
      '职业篮球联赛季后赛正式打响，悬念十足。\n\n经过激烈角逐，多支强队脱颖而出，总决赛对阵就此敲定，球迷期待巅峰对决。',
    publishTime: '2024-03-07 20:30',
    author: '赵磊',
    source: '篮球时报',
    tags: ['篮球', '季后赛', '联赛'],
    readCount: 3120,
  },
  {
    id: 5,
    categoryId: 4,
    title: '全球气候变化：各国积极应对环境挑战',
    summary: '联合国气候大会召开，各国代表共同商讨绿色经济转型的可行路径。',
    image: 'https://picsum.photos/800/400?random=5',
    images: [
      'https://picsum.photos/800/400?random=5',
      'https://picsum.photos/800/400?random=501',
      'https://picsum.photos/800/400?random=502',
    ],
    content:
      '联合国气候大会如期召开，环境治理再次成为全球焦点。\n\n与会各国就减排目标与绿色经济转型展开讨论，并承诺加大对清洁能源的投入。',
    publishTime: '2024-03-06 11:00',
    author: '孙丽',
    source: '环球财经',
    tags: ['气候变化', '环保', '可持续发展'],
    readCount: 4002,
  },
  {
    id: 6,
    categoryId: 4,
    title: 'A股市场震荡上行',
    summary: '科技板块全天领涨，市场成交量较前一交易日明显放大。',
    image: 'https://picsum.photos/800/400?random=6',
    images: [
      'https://picsum.photos/800/400?random=6',
      'https://picsum.photos/800/400?random=601',
    ],
    content:
      'A 股三大指数今日震荡上行，市场情绪整体回暖。\n\n其中科技板块表现强势，多只个股涨停，资金活跃度明显提升。',
    publishTime: '2024-03-05 16:45',
    author: '周伟',
    source: '金融日报',
    tags: ['股市', '投资', '财经'],
    readCount: 2890,
  },
  {
    id: 7,
    categoryId: 5,
    title: '文化艺术：博物馆夜游活动引关注',
    summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎。',
    image: 'https://picsum.photos/800/400?random=7',
    images: [
      'https://picsum.photos/800/400?random=7',
      'https://picsum.photos/800/400?random=701',
    ],
    content:
      '为丰富市民夜间文化生活，全国多地博物馆陆续推出夜游活动。\n\n沉浸式展陈与互动体验相结合，让观众在夜色中感受历史与艺术的魅力。',
    publishTime: '2024-03-04 10:20',
    author: '吴芳',
    source: '文化报',
    tags: ['文化', '艺术', '博物馆'],
    readCount: 1654,
  },
  {
    id: 8,
    categoryId: 5,
    title: '国际电影节闭幕：华语电影获奖',
    summary: '多部华语作品入围主竞赛单元，并最终斩获多个重要奖项。',
    image: 'https://picsum.photos/800/400?random=8',
    images: [
      'https://picsum.photos/800/400?random=8',
      'https://picsum.photos/800/400?random=801',
      'https://picsum.photos/800/400?random=802',
    ],
    content:
      '本届国际电影节圆满闭幕，华语电影表现亮眼。\n\n多部作品入围主竞赛单元，并在表演与导演等奖项上有所收获，受到国际影评人称赞。',
    publishTime: '2024-03-03 21:00',
    author: '郑小敏',
    source: '娱乐前线',
    tags: ['电影', '电影节', '华语电影'],
    readCount: 6789,
  },
  {
    id: 9,
    categoryId: 4,
    title: '教育改革：新政策促进教育公平',
    summary: '教育部发布新政策，着力解决教育资源分配不均的问题。',
    image: 'https://picsum.photos/800/400?random=9',
    images: [
      'https://picsum.photos/800/400?random=9',
      'https://picsum.photos/800/400?random=901',
    ],
    content:
      '教育部近日发布新政策，旨在进一步促进教育公平。\n\n政策聚焦优质资源下沉与城乡均衡，力图缩小区域间的教育差距。',
    publishTime: '2024-03-02 08:50',
    author: '冯涛',
    source: '民生观察',
    tags: ['教育', '教育公平', '政策'],
    readCount: 2210,
  },
  {
    id: 10,
    categoryId: 2,
    title: '新能源汽车销量再创新高',
    summary: '电动车市场渗透率持续提升，配套充电网络加速完善。',
    image: 'https://picsum.photos/800/400?random=10',
    images: [
      'https://picsum.photos/800/400?random=10',
      'https://picsum.photos/800/400?random=1001',
    ],
    content:
      '新能源汽车销量再创新高，市场渗透率稳步攀升。\n\n与此同时，充电基础设施持续加密，进一步缓解了用户的里程焦虑。',
    publishTime: '2024-03-01 13:10',
    author: '何静',
    source: '汽车财经',
    tags: ['新能源', '汽车', '电动车'],
    readCount: 3456,
  },
];
