import AsyncStorage from '@react-native-async-storage/async-storage';
import { HistoryRecord } from '../types/history';

const STORAGE_KEY = '@reading_history';
const MAX_RECORDS = 100;

/**
 * 读取全部阅读历史（按 readAt 降序）
 */
export async function getHistory(): Promise<HistoryRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const list: HistoryRecord[] = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.sort((a, b) => b.readAt - a.readAt);
  } catch {
    return [];
  }
}

/**
 * 记录/更新一条阅读历史
 * - 按 id 去重：已存在则合并字段（新非空值覆盖旧值）+ 更新 readAt 并置顶
 * - 不存在则新增到头部
 * - 超过 MAX_RECORDS 截断尾部
 */
export async function recordHistory(record: HistoryRecord): Promise<void> {
  try {
    const list = await getHistory();
    const existIndex = list.findIndex((item) => item.id === record.id);

    if (existIndex !== -1) {
      const existing = list[existIndex];
      // 字段合并：新非空值覆盖旧值
      list[existIndex] = {
        id: record.id,
        title: record.title || existing.title,
        summary: record.summary || existing.summary,
        image: record.image || existing.image,
        readAt: record.readAt,
      };
      // 移到头部
      const [updated] = list.splice(existIndex, 1);
      list.unshift(updated);
    } else {
      list.unshift(record);
    }

    // 截断
    if (list.length > MAX_RECORDS) {
      list.length = MAX_RECORDS;
    }

    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // 静默失败，不影响 app 正常运行
  }
}

/**
 * 删除单条历史记录
 */
export async function removeHistoryItem(id: number): Promise<void> {
  try {
    const list = await getHistory();
    const filtered = list.filter((item) => item.id !== id);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch {
    // 静默失败
  }
}

/**
 * 清空全部阅读历史
 */
export async function clearHistory(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch {
    // 静默失败
  }
}
