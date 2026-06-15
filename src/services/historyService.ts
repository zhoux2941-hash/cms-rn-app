import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@reading_history';
const MAX = 100;

/**
 * 阅读历史条目：历史列表渲染 + 回跳详情所需的最小统一结构。
 * 无论从摘要(列表)还是完整(详情)数据进入，都归一化成这一套结构。
 */
export interface HistoryItem {
  id: number;
  title: string;
  cover: string; // 归一化封面
  summary: string; // 归一化摘要
  readAt: number; // 阅读时间戳(ms)，用于倒序与"x前"展示
}

/** 宽松入参：摘要(NewsItem)、完整(NewsDetail) 或仅 {id,title} 都能传 */
export type ReadSource = {
  id: number;
  title?: string;
  image?: string; // 来自摘要 NewsItem
  summary?: string; // 来自摘要 NewsItem
  images?: string[]; // 来自详情 NewsDetail
  content?: string; // 来自详情 NewsDetail
};

const truncate = (text: string | undefined, max = 60): string => {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? clean.slice(0, max) + '…' : clean;
};

/** 归一化 + 缺字段补齐：摘要用 image/summary，详情用 images[0]/截断 content。 */
export const toHistoryItem = (src: ReadSource): HistoryItem => ({
  id: src.id,
  title: src.title ?? '',
  cover: src.image ?? src.images?.[0] ?? '',
  summary: src.summary ?? truncate(src.content),
  readAt: Date.now(),
});

/** 只保留非空字段，避免合并时用空值覆盖已有内容（如详情无 summary 不应清掉列表存的 summary）。 */
const nonEmpty = (item: HistoryItem): Partial<HistoryItem> => {
  const out: Partial<HistoryItem> = {};
  (Object.keys(item) as (keyof HistoryItem)[]).forEach((key) => {
    const value = item[key];
    if (value !== '' && value !== undefined && value !== null) {
      (out as Record<string, unknown>)[key] = value;
    }
  });
  return out;
};

/** 读取历史，按阅读时间倒序返回；异常或空时返回 []。 */
export const getHistory = async (): Promise<HistoryItem[]> => {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const list = JSON.parse(raw) as HistoryItem[];
    if (!Array.isArray(list)) return [];
    return [...list].sort((a, b) => b.readAt - a.readAt);
  } catch {
    return [];
  }
};

/**
 * 记录一次阅读：按 id 去重、合并补齐缺字段、刷新阅读时间并置顶。
 * 三个入口(首页/分类/详情)共用此函数 —— 这是"统一结构、按 id 合并"的唯一收口。
 * 历史是尽力而为的副作用，任何异常都吞掉，绝不阻断导航。
 */
export const recordRead = async (src: ReadSource): Promise<void> => {
  try {
    const incoming = toHistoryItem(src);
    const list = await getHistory();
    const existing = list.find((it) => it.id === incoming.id);
    // base 保证所有字段都有值；再用 incoming 的非空字段覆盖：
    // - readAt 始终是最新时间戳 → 总会刷新
    // - cover/summary/title 仅在 incoming 非空时覆盖，否则沿用已有(补齐)
    const merged: HistoryItem = {
      ...(existing ?? incoming),
      ...nonEmpty(incoming),
    };
    const next = [merged, ...list.filter((it) => it.id !== incoming.id)].slice(0, MAX);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 吞掉异常：历史记录失败不应影响阅读/导航
  }
};
