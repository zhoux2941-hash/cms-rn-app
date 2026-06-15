import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  image: string;
}

export interface NewsDetail {
  id: number;
  title: string;
  content: string;
  publishTime: string;
  author: string;
  source: string;
  images: string[];
  tags: string[];
  readCount: number;
}

// 专题：聚合同一批新闻。首页专题卡片与专题页头部共用此结构。
export interface Topic {
  id: number;
  title: string;
  description: string;
  coverImage: string;
  articleCount: number;
}

// 专题详情：专题本身 + 它聚合的文章。articles 复用 NewsItem，
// 与列表组件、/news/[id] 详情页同一套结构，保证专题↔新闻不分叉。
export interface TopicDetail {
  topic: Topic;
  articles: NewsItem[];
}

// ---- Mock 数据（接真实后端前的占位）----
// 集中单点维护：分类页、专题页、首页专题卡片都从这里取，避免各自拼结构。
const MOCK_ARTICLES: NewsItem[] = [
  { id: 1, title: '科技创新引领未来：AI技术突破性进展', image: 'https://picsum.photos/200/200?random=1', summary: '最新研究显示，人工智能技术在医疗诊断领域取得重大突破...' },
  { id: 2, title: '全球气候变化：各国积极应对环境挑战', image: 'https://picsum.photos/200/200?random=2', summary: '联合国气候大会召开，各国代表共同商讨环保措施...' },
  { id: 3, title: '体育盛事：世界杯精彩回顾', image: 'https://picsum.photos/200/200?random=3', summary: '本届世界杯创造多项新纪录，精彩比赛让观众印象深刻...' },
  { id: 4, title: '文化艺术：博物馆夜游活动引关注', image: 'https://picsum.photos/200/200?random=4', summary: '全国多地博物馆推出夜间参观活动，深受年轻人欢迎...' },
  { id: 5, title: '教育改革：新政策促进教育公平', image: 'https://picsum.photos/200/200?random=5', summary: '教育部发布新政策，着力解决教育资源分配不均问题...' },
];

// 专题与其聚合文章的对应关系（专题↔新闻的关系集中在此一处表达）。
const TOPIC_ARTICLES: Record<number, NewsItem[]> = {
  1: [MOCK_ARTICLES[0], MOCK_ARTICLES[4], MOCK_ARTICLES[3]],
  2: [MOCK_ARTICLES[1], MOCK_ARTICLES[3]],
  3: [MOCK_ARTICLES[2]],
};

const MOCK_TOPICS: Topic[] = [
  { id: 1, title: 'AI 前沿', description: '聚焦人工智能最新突破与落地应用', coverImage: 'https://picsum.photos/600/300?random=11', articleCount: TOPIC_ARTICLES[1].length },
  { id: 2, title: '气候与环境', description: '全球气候变化趋势与各国应对', coverImage: 'https://picsum.photos/600/300?random=12', articleCount: TOPIC_ARTICLES[2].length },
  { id: 3, title: '体育盛事', description: '重大赛事回顾与前瞻', coverImage: 'https://picsum.photos/600/300?random=13', articleCount: TOPIC_ARTICLES[3].length },
];

export const newsService = {
  // 获取新闻列表
  getNewsList: async (categoryId?: number, page: number = 1): Promise<{ items: NewsItem[] }> => {
    /*
    const { data } = await api.get(API_ENDPOINTS.NEWS_LIST, {
      params: { categoryId, page }
    });
    return data;
    */
    return { items: MOCK_ARTICLES };
  },

  // 获取新闻详情
  getNewsDetail: async (id: number) => {
    const { data } = await api.get(`${API_ENDPOINTS.NEWS_DETAIL}/${id}`);
    return data;
  },

  // 获取新闻分类
  getCategories: async () => {
    const { data } = await api.get(API_ENDPOINTS.CATEGORIES);
    return data;
  },

  // 获取专题列表（首页专题卡片）
  getTopics: async (): Promise<Topic[]> => {
    /*
    const { data } = await api.get(API_ENDPOINTS.TOPICS);
    return data;
    */
    return MOCK_TOPICS;
  },

  // 获取专题详情（专题 + 它聚合的文章列表）
  getTopicDetail: async (id: number): Promise<TopicDetail> => {
    /*
    const { data } = await api.get(`${API_ENDPOINTS.TOPIC_DETAIL}/${id}`);
    return data;
    */
    const topic = MOCK_TOPICS.find((t) => t.id === id) ?? MOCK_TOPICS[0];
    return { topic, articles: TOPIC_ARTICLES[id] ?? [] };
  },
};
