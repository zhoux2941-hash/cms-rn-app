import { useState, useEffect } from 'react';
import type { NewsItem } from '@/src/services/newsService';
// import { newsService } from '@/src/services/newsService';

// ──────────────────────────────────────────────────
// Mock 数据池 —— 模拟接口可能返回的推荐候选。
// 当 API 就绪后，这整块 mock 会被 newsService.getRelatedNews() 替换，
// hook 其余逻辑（去重、字段补齐）保持不变。
// ──────────────────────────────────────────────────
const MOCK_POOL: NewsItem[] = [
  {
    id: 10,
    title: '深度学习模型在影像识别中的新应用',
    summary: '研究团队发布新一代影像识别模型，准确率再创新高...',
    image: 'https://picsum.photos/200/200?random=10',
    tags: ['人工智能', '深度学习'],
    categoryId: 1,
  },
  {
    id: 11,
    title: '国内芯片产业迎来发展新机遇',
    summary: '政策扶持叠加技术突破，国产芯片加速追赶...',
    image: 'https://picsum.photos/200/200?random=11',
    tags: ['科技创新', '芯片'],
    categoryId: 1,
  },
  {
    id: 12,
    title: '远程医疗平台覆盖更多偏远地区',
    summary: '5G+AI 远程诊疗系统已在全国 200 余个县域落地...',
    image: 'https://picsum.photos/200/200?random=12',
    tags: ['医疗科技', '人工智能'],
    categoryId: 1,
  },
  {
    id: 13,
    title: '自动驾驶路测里程突破千万公里',
    summary: '多家企业获批扩大路测范围，商业化进程提速...',
    image: 'https://picsum.photos/200/200?random=13',
    tags: ['科技创新', '自动驾驶'],
    categoryId: 1,
  },
  {
    id: 20,
    title: '世界杯预选赛：国足迎战强敌',
    summary: '国足将在主场迎战亚洲劲旅，球迷期待精彩表现...',
    image: 'https://picsum.photos/200/200?random=20',
    tags: ['体育', '足球'],
    categoryId: 2,
  },
  {
    id: 21,
    title: '股市震荡：投资者关注央行政策',
    summary: '央行即将公布利率决议，市场预期分歧加大...',
    image: 'https://picsum.photos/200/200?random=21',
    tags: ['财经', '股市'],
    categoryId: 3,
  },
];

/**
 * 字段补齐层 —— 如果接口返回的推荐数据缺少某些字段，
 * 在这里统一兜底，而不是让每个组件各自猜。
 */
function normalize(items: Partial<NewsItem>[]): NewsItem[] {
  return items.map((item) => ({
    id: item.id ?? 0,
    title: item.title ?? '',
    summary: item.summary ?? '',
    image: item.image ?? '',
    categoryId: item.categoryId,
    tags: item.tags ?? [],
  }));
}

interface UseRelatedNewsOptions {
  currentId: number;
  tags?: string[];
  categoryId?: number;
}

/**
 * 相关推荐数据 hook。
 *
 * 数据流：
 *   接口（newsService.getRelatedNews）
 *     → normalize() 补齐最低必要字段
 *     → 过滤掉 currentId（不推荐自己）
 *     → 返回 NewsItem[]
 *
 * 当前使用 mock 数据，API 就绪后只需切换数据源，其余逻辑不变。
 */
export function useRelatedNews({ currentId, tags = [], categoryId }: UseRelatedNewsOptions) {
  const [related, setRelated] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetch() {
      setLoading(true);
      try {
        // ── API 就绪后取消下面的注释，删除 mock 逻辑 ──
        // const raw = await newsService.getRelatedNews(currentId, { categoryId, tags });
        // const items = normalize(raw);

        // ── Mock：按标签重合度排序，过滤自身 ──
        const tagSet = new Set(tags);
        const scored = MOCK_POOL
          .filter((item) => item.id !== currentId)
          .map((item) => {
            const overlap = (item.tags ?? []).filter((t) => tagSet.has(t)).length;
            const categoryMatch = categoryId != null && item.categoryId === categoryId ? 1 : 0;
            return { item, score: overlap * 2 + categoryMatch };
          })
          .filter((entry) => entry.score > 0)
          .sort((a, b) => b.score - a.score);

        const items = normalize(scored.map((s) => s.item));

        if (!cancelled) {
          setRelated(items);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetch();
    return () => { cancelled = true; };
  }, [currentId, tags.join(','), categoryId]);

  return { related, loading };
}
