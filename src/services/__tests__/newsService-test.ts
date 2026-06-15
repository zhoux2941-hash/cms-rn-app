import { describe, it, expect } from '@jest/globals';
import { newsService, type NewsDetail, type NewsItem } from '../newsService';
import { articles } from '../mockData';

// These tests prove the search contract has not drifted: anything reachable via
// search or any list resolves to a COMPLETE detail (no missing fields / no
// fallbacks), the list projection always agrees with the detail, search matches
// the documented fields, and pagination is lossless.

const REQUIRED_STRING_FIELDS: (keyof NewsDetail)[] = [
  'title',
  'summary',
  'image',
  'content',
  'author',
  'source',
  'publishTime',
];

function expectCompleteDetail(detail: NewsDetail | null) {
  expect(detail).not.toBeNull();
  if (!detail) return;
  expect(typeof detail.id).toBe('number');
  expect(typeof detail.readCount).toBe('number');
  expect(detail.categoryId).toBeGreaterThan(0);
  for (const field of REQUIRED_STRING_FIELDS) {
    expect(typeof detail[field]).toBe('string');
    expect((detail[field] as string).length).toBeGreaterThan(0);
  }
  expect(detail.images.length).toBeGreaterThan(0);
  expect(detail.tags.length).toBeGreaterThan(0);
}

async function drainList(pageSize: number): Promise<NewsItem[]> {
  const out: NewsItem[] = [];
  let page = 1;
  let hasMore = true;
  while (hasMore) {
    const res = await newsService.getNewsList(undefined, page, pageSize);
    out.push(...res.items);
    hasMore = res.hasMore;
    page += 1;
    if (page > 100) throw new Error('pagination did not terminate');
  }
  return out;
}

const ids = (res: { items: NewsItem[] }) => res.items.map((i) => i.id).sort((a, b) => a - b);

describe('search contract', () => {
  it('every searchable / listed item resolves to a complete detail (no fallback)', async () => {
    const listItems = await drainList(100);
    const searches = await Promise.all(
      ['气候', '科技', '体育', '电影', '新', 'a'].map((q) => newsService.searchNews(q, 1, 100))
    );
    const allIds = new Set<number>([
      ...listItems.map((i) => i.id),
      ...searches.flatMap((s) => s.items.map((i) => i.id)),
    ]);
    expect(allIds.size).toBeGreaterThan(0);

    const details = await Promise.all([...allIds].map((id) => newsService.getNewsDetail(id)));
    details.forEach(expectCompleteDetail);
  });

  it('the list projection always matches the detail on shared fields', async () => {
    const listItems = await drainList(100);
    await Promise.all(
      listItems.map(async (item) => {
        const detail = await newsService.getNewsDetail(item.id);
        expect(detail).not.toBeNull();
        expect(item).toEqual({
          id: detail!.id,
          title: detail!.title,
          summary: detail!.summary,
          image: detail!.image,
        });
      })
    );
  });
});

describe('search scope (title + summary + tags, case-insensitive)', () => {
  it('matches a title-only keyword', async () => {
    expect(ids(await newsService.searchNews('气候'))).toEqual([5]);
  });

  it('matches a summary-only keyword', async () => {
    expect(ids(await newsService.searchNews('成交量'))).toEqual([6]);
  });

  it('matches a tag-only keyword', async () => {
    expect(ids(await newsService.searchNews('半导体'))).toEqual([2]);
  });

  it('is case-insensitive', async () => {
    expect(ids(await newsService.searchNews('ai'))).toEqual([1]);
    expect(ids(await newsService.searchNews('AI'))).toEqual([1]);
  });

  it('returns an empty result page for no matches (empty-state contract)', async () => {
    const res = await newsService.searchNews('zzz-no-such-news');
    expect(res.total).toBe(0);
    expect(res.items).toEqual([]);
  });

  it('treats a blank query as empty', async () => {
    const res = await newsService.searchNews('   ');
    expect(res.total).toBe(0);
    expect(res.items).toEqual([]);
  });
});

describe('pagination invariants', () => {
  it('is lossless and reports hasMore / total correctly', async () => {
    const pageSize = 3;
    const pages: Awaited<ReturnType<typeof newsService.getNewsList>>[] = [];
    let page = 1;
    let hasMore = true;
    while (hasMore) {
      const res = await newsService.getNewsList(undefined, page, pageSize);
      expect(res.items.length).toBeLessThanOrEqual(pageSize);
      expect(res.total).toBe(articles.length);
      pages.push(res);
      hasMore = res.hasMore;
      page += 1;
      if (page > 100) throw new Error('pagination did not terminate');
    }

    pages.forEach((res, idx) => {
      const isLast = idx === pages.length - 1;
      expect(res.hasMore).toBe(!isLast);
    });

    const collected = pages.flatMap((p) => p.items.map((i) => i.id));
    // no duplicates, no omissions across the whole set
    expect(new Set(collected).size).toBe(collected.length);
    expect([...collected].sort((a, b) => a - b)).toEqual(
      articles.map((a) => a.id).sort((a, b) => a - b)
    );
  });

  it('filters by category and only returns that category', async () => {
    const res = await newsService.getNewsList(3, 1, 100); // 体育
    expect(res.items.length).toBeGreaterThan(0);
    const detail = await Promise.all(res.items.map((i) => newsService.getNewsDetail(i.id)));
    detail.forEach((d) => expect(d?.categoryId).toBe(3));
  });
});
