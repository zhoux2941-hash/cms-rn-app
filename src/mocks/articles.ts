import { ArticleDetail, ArticleListItem, SourceVersion } from '../types/article';

// ─── Source Versions ───

const sourceVersions: SourceVersion[] = [
  // Article 1: AI 医疗突破 — 3 个来源
  {
    id: 101,
    articleId: 1,
    sourceName: '科技日报',
    author: '张记者',
    publishTime: '2024-03-10 14:30',
    content: `人工智能技术正在深刻改变着我们的生活方式。最新研究显示，AI在医疗诊断领域取得重大突破，准确率已达到95%以上。

专家表示，这项技术将为偏远地区的医疗资源不足问题提供新的解决方案。通过AI辅助诊断系统，基层医院也能提供高质量的初步诊断服务。

此外，AI技术在教育、交通等领域也展现出巨大潜力。`,
    images: [
      'https://picsum.photos/800/400?random=1',
      'https://picsum.photos/800/400?random=2',
    ],
  },
  {
    id: 102,
    articleId: 1,
    sourceName: '新华社',
    author: '李明',
    publishTime: '2024-03-10 16:00',
    content: `新华社北京3月10日电 — 我国人工智能医疗诊断系统近日通过国家级临床验证，在肺部影像诊断中准确率突破95%。

该系统由多所高校联合研发，已在全国200余家基层医院部署试运行。据统计，试运行期间辅助发现早期病变案例超过3000例。

卫健委相关负责人表示，将在年内完成全国县级医院的全覆盖部署。`,
    images: [
      'https://picsum.photos/800/400?random=10',
      'https://picsum.photos/800/400?random=11',
      'https://picsum.photos/800/400?random=12',
    ],
  },
  {
    id: 103,
    articleId: 1,
    sourceName: '环球科技',
    author: '王芳',
    publishTime: '2024-03-11 09:15',
    content: `【环球科技综合报道】多家国际权威期刊本周联合发表评述，认为中国AI医疗诊断技术已进入全球第一梯队。

文章指出，相比欧美同类系统，中国方案在大规模部署和本地化适配方面具有显著优势，特别是在基层医疗场景中表现突出。`,
    images: ['https://picsum.photos/800/400?random=13'],
  },

  // Article 2: 全球气候变化 — 2 个来源
  {
    id: 201,
    articleId: 2,
    sourceName: '人民日报',
    author: '赵华',
    publishTime: '2024-03-09 10:00',
    content: `联合国气候变化大会昨日在日内瓦闭幕。会议通过了新的全球减排协议框架，要求各签约国在2030年前实现碳排放量较2020年下降40%。

中国代表团在会上宣布了最新减排成果：2023年中国可再生能源装机容量首次超过火电，风电、光伏发电量同比增长35%。`,
    images: [
      'https://picsum.photos/800/400?random=20',
      'https://picsum.photos/800/400?random=21',
    ],
  },
  {
    id: 202,
    articleId: 2,
    sourceName: '财新网',
    author: '陈实',
    publishTime: '2024-03-09 14:30',
    content: `财新网讯 — 联合国气候大会通过的新减排框架，预计将带动全球清洁能源投资在未来五年内翻番，总规模或突破5万亿美元。

分析人士指出，中国光伏产业链将是主要受益方之一。A股新能源板块今日午后集体拉升，板块指数涨逾3%。`,
    images: ['https://picsum.photos/800/400?random=22'],
  },

  // Article 3: 世界杯 — 1 个来源
  {
    id: 301,
    articleId: 3,
    sourceName: '体育周刊',
    author: '刘洋',
    publishTime: '2024-03-08 20:00',
    content: `本届世界杯创造多项新纪录。决赛场均观众人数达到历史最高的68000人，全球累计收视人数突破50亿人次。

赛事期间，VAR技术首次实现全场景覆盖，争议判罚较上届减少72%。国际足联表示将继续加大科技投入，提升比赛公平性。`,
    images: [
      'https://picsum.photos/800/400?random=30',
      'https://picsum.photos/800/400?random=31',
    ],
  },

  // Article 4: 博物馆夜游 — 1 个来源
  {
    id: 401,
    articleId: 4,
    sourceName: '文化报',
    author: '孙悦',
    publishTime: '2024-03-07 18:00',
    content: `全国多地博物馆推出"博物馆奇妙夜"活动，将开放时间延长至晚间21:00。活动首周即吸引超过50万人次参观。

故宫博物院策划的夜间灯光秀结合AR导览，让观众在夜色中体验不一样的紫禁城。年轻观众占比超过70%，带动文创产品销售增长200%。`,
    images: [
      'https://picsum.photos/800/400?random=40',
      'https://picsum.photos/800/400?random=41',
    ],
  },

  // Article 5: 教育改革 — 2 个来源
  {
    id: 501,
    articleId: 5,
    sourceName: '教育日报',
    author: '周强',
    publishTime: '2024-03-06 08:30',
    content: `教育部发布《关于深化教育资源均衡配置的实施意见》，提出三年内实现全国中小学师资力量区域均衡度提升30%。

重点措施包括：建立跨区域教师轮岗制度、加大农村学校数字化投入、实施"名校结对帮扶"计划。首批试点将覆盖中西部12个省份。`,
    images: ['https://picsum.photos/800/400?random=50'],
  },
  {
    id: 502,
    articleId: 5,
    sourceName: '澎湃新闻',
    author: '马丽',
    publishTime: '2024-03-06 11:00',
    content: `澎湃新闻从多位教育界人士处获悉，此次教育资源均衡化改革力度为近十年最大。

一位参与政策制定的专家透露，配套财政预算超过800亿元，其中近半数将用于农村学校硬件升级和教师待遇提升。"这次是真金白银地投入，不是喊口号。"`,
    images: [
      'https://picsum.photos/800/400?random=51',
      'https://picsum.photos/800/400?random=52',
    ],
  },
];

// ─── Article Details (aggregate root + sources) ───

export const articleDetails: Record<number, ArticleDetail> = {
  1: {
    article: {
      id: 1,
      title: '科技创新引领未来：AI技术突破性进展',
      summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...',
      coverImage: 'https://picsum.photos/200/200?random=1',
      tags: ['人工智能', '科技创新', '医疗科技'],
      readCount: 2341,
      categoryId: 2,
      primarySourceId: 101,
      sourceCount: 3,
      createdAt: '2024-03-10T14:30:00Z',
    },
    sources: sourceVersions.filter((s) => s.articleId === 1),
  },
  2: {
    article: {
      id: 2,
      title: '全球气候变化：各国积极应对环境挑战',
      summary: '联合国气候大会召开，各国代表共同商讨环保措施...',
      coverImage: 'https://picsum.photos/200/200?random=2',
      tags: ['环境', '国际', '能源'],
      readCount: 1876,
      categoryId: 1,
      primarySourceId: 201,
      sourceCount: 2,
      createdAt: '2024-03-09T10:00:00Z',
    },
    sources: sourceVersions.filter((s) => s.articleId === 2),
  },
  3: {
    article: {
      id: 3,
      title: '体育盛事：世界杯精彩回顾',
      summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...',
      coverImage: 'https://picsum.photos/200/200?random=3',
      tags: ['体育', '世界杯', '足球'],
      readCount: 3502,
      categoryId: 3,
      primarySourceId: 301,
      sourceCount: 1,
      createdAt: '2024-03-08T20:00:00Z',
    },
    sources: sourceVersions.filter((s) => s.articleId === 3),
  },
  4: {
    article: {
      id: 4,
      title: '文化艺术：博物馆夜游活动引关注',
      summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...',
      coverImage: 'https://picsum.photos/200/200?random=4',
      tags: ['文化', '博物馆', '生活'],
      readCount: 1254,
      categoryId: 1,
      primarySourceId: 401,
      sourceCount: 1,
      createdAt: '2024-03-07T18:00:00Z',
    },
    sources: sourceVersions.filter((s) => s.articleId === 4),
  },
  5: {
    article: {
      id: 5,
      title: '教育改革：新政策促进教育公平',
      summary: '教育部发布新政策，着力解决教育资源分配不均问题...',
      coverImage: 'https://picsum.photos/200/200?random=5',
      tags: ['教育', '政策', '民生'],
      readCount: 987,
      categoryId: 1,
      primarySourceId: 501,
      sourceCount: 2,
      createdAt: '2024-03-06T08:30:00Z',
    },
    sources: sourceVersions.filter((s) => s.articleId === 5),
  },
};

// ─── List Projection (供所有列表消费方使用) ───

export const articleList: ArticleListItem[] = Object.values(articleDetails).map(
  ({ article, sources }) => {
    const primarySource = sources.find((s) => s.id === article.primarySourceId) ?? sources[0];
    return {
      articleId: article.id,
      title: article.title,
      summary: article.summary,
      coverImage: article.coverImage,
      primarySourceName: primarySource.sourceName,
      publishTime: primarySource.publishTime,
      readCount: article.readCount,
      sourceCount: article.sourceCount,
      tags: article.tags,
    };
  }
);
