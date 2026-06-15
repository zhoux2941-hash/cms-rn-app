import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from './config';
import type { NewsItem, Topic, TopicDetail } from '@/src/types';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Mock 专题数据
const MOCK_TOPICS: Topic[] = [
  {
    id: 1,
    title: '2024 AI 技术全景报告',
    description: '从大模型到具身智能，全面回顾本年度人工智能领域的重大突破与产业变革',
    coverImage: 'https://picsum.photos/480/240?random=101',
    articleCount: 5,
  },
  {
    id: 2,
    title: '全球气候变化追踪',
    description: '聚焦全球气候治理最新动态，追踪各国碳中和进展与极端天气事件',
    coverImage: 'https://picsum.photos/480/240?random=102',
    articleCount: 4,
  },
  {
    id: 3,
    title: '新能源汽车产业观察',
    description: '固态电池、自动驾驶、出海竞争——新能源汽车行业深度报道合集',
    coverImage: 'https://picsum.photos/480/240?random=103',
    articleCount: 3,
  },
];

const MOCK_TOPIC_DETAILS: Record<number, TopicDetail> = {
  1: {
    ...MOCK_TOPICS[0],
    articles: [
      { id: 101, title: 'GPT-5 发布在即：多模态能力再创新高', summary: 'OpenAI 最新模型在推理、编程和视觉理解方面全面超越前代...', image: 'https://picsum.photos/200/200?random=201' },
      { id: 102, title: 'AI 辅助诊断准确率突破 97%，三甲医院开始规模化部署', summary: '医疗 AI 从实验室走向临床，基层医院也将受益于远程辅助诊断...', image: 'https://picsum.photos/200/200?random=202' },
      { id: 103, title: '具身智能元年：人形机器人走进工厂流水线', summary: '多家企业发布通用人形机器人产品，制造业自动化迎来新阶段...', image: 'https://picsum.photos/200/200?random=203' },
      { id: 104, title: 'AI 编程助手渗透率超 60%，开发者工作流正在重塑', summary: '调查显示超过六成开发者日常使用 AI 编程工具，代码审查效率提升显著...', image: 'https://picsum.photos/200/200?random=204' },
      { id: 105, title: 'AI 安全峰会达成多项共识，全球监管框架加速成型', summary: '各国政府与科技企业就 AI 风险评估、透明度和问责机制达成一致...', image: 'https://picsum.photos/200/200?random=205' },
    ],
  },
  2: {
    ...MOCK_TOPICS[1],
    articles: [
      { id: 201, title: 'COP29 闭幕：全球碳交易市场迎来统一标准', summary: '各国代表就碳信用互认机制达成协议，全球碳市场一体化迈出关键一步...', image: 'https://picsum.photos/200/200?random=211' },
      { id: 202, title: '碳交易价格突破历史新高，企业减排动力增强', summary: '欧盟碳排放交易体系碳价持续攀升，倒逼高排放行业加速绿色转型...', image: 'https://picsum.photos/200/200?random=212' },
      { id: 203, title: '极端天气频发：2024 年全球气候异常报告', summary: '世界气象组织发布年度报告，全球平均气温再创新高，极端降水事件增加...', image: 'https://picsum.photos/200/200?random=213' },
      { id: 204, title: '绿氢成本降至 2 美元/公斤，商业化拐点已至', summary: '可再生能源电解水制氢成本大幅下降，绿氢在工业领域替代灰氢进入加速期...', image: 'https://picsum.photos/200/200?random=214' },
    ],
  },
  3: {
    ...MOCK_TOPICS[2],
    articles: [
      { id: 301, title: '固态电池量产倒计时：能量密度翻倍，充电 10 分钟续航 800 公里', summary: '多家电池厂商宣布固态电池产线投产计划，新能源汽车续航焦虑有望终结...', image: 'https://picsum.photos/200/200?random=221' },
      { id: 302, title: 'L4 级自动驾驶落地加速：多城开放全域无人出租车运营', summary: '监管政策持续松绑，Robotaxi 从限定区域走向全城运营，商业化进入新阶段...', image: 'https://picsum.photos/200/200?random=222' },
      { id: 303, title: '中国新能源汽车出口量跃居全球第一', summary: '凭借供应链优势和智能化体验，中国品牌在欧洲和东南亚市场份额快速提升...', image: 'https://picsum.photos/200/200?random=223' },
    ],
  },
};

export const newsService = {
  // 获取新闻列表
  getNewsList: async (categoryId?: number, page: number = 1) => {
    const { data } = await api.get(API_ENDPOINTS.NEWS_LIST, {
      params: { categoryId, page }
    });
    return data;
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

  // 获取专题列表
  getTopicList: async (): Promise<Topic[]> => {
    // TODO: 接入真实 API 后替换为:
    // const { data } = await api.get(API_ENDPOINTS.TOPIC_LIST);
    // return data;
    return MOCK_TOPICS;
  },

  // 获取专题详情（含文章列表）
  getTopicDetail: async (id: number): Promise<TopicDetail> => {
    // TODO: 接入真实 API 后替换为:
    // const { data } = await api.get(`${API_ENDPOINTS.TOPIC_DETAIL}/${id}`);
    // return data;
    const detail = MOCK_TOPIC_DETAILS[id];
    if (!detail) {
      throw new Error(`专题 ${id} 不存在`);
    }
    return detail;
  },
};
