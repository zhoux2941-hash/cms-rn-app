import { mockNewsDetail, mockCategories } from '../data/mockNews';
import { mockServiceAdapter, toNewsItem } from '../data/mockServiceAdapter';
import { NewsItem, NewsDetail } from '../types/news';

describe('数据契约测试', () => {
  // ── 1. mock 数据完整性 ──
  describe('mock 数据形状', () => {
    it('每条 NewsDetail 记录都包含所有必填字段', () => {
      const requiredFields: (keyof NewsDetail)[] = [
        'id', 'title', 'summary', 'image', 'categoryId', 'publishTime',
        'content', 'author', 'source', 'images', 'tags', 'readCount',
      ];

      mockNewsDetail.forEach((item) => {
        requiredFields.forEach((field) => {
          expect(item).toHaveProperty(field);
          expect(item[field]).toBeDefined();
        });
      });
    });

    it('每条记录的类型都正确', () => {
      mockNewsDetail.forEach((item) => {
        expect(typeof item.id).toBe('number');
        expect(typeof item.title).toBe('string');
        expect(typeof item.summary).toBe('string');
        expect(typeof item.image).toBe('string');
        expect(typeof item.categoryId).toBe('number');
        expect(typeof item.publishTime).toBe('string');
        expect(typeof item.content).toBe('string');
        expect(typeof item.author).toBe('string');
        expect(typeof item.source).toBe('string');
        expect(Array.isArray(item.images)).toBe(true);
        expect(Array.isArray(item.tags)).toBe(true);
        expect(typeof item.readCount).toBe('number');
      });
    });

    it('所有 id 唯一', () => {
      const ids = mockNewsDetail.map(i => i.id);
      expect(new Set(ids).size).toBe(ids.length);
    });

    it('分类数据包含 5 个分类', () => {
      expect(mockCategories).toHaveLength(5);
      mockCategories.forEach((cat) => {
        expect(typeof cat.id).toBe('number');
        expect(typeof cat.name).toBe('string');
      });
    });

    it('每条新闻的 categoryId 都对应一个有效分类', () => {
      const categoryIds = new Set(mockCategories.map(c => c.id));
      mockNewsDetail.forEach((item) => {
        expect(categoryIds.has(item.categoryId)).toBe(true);
      });
    });
  });

  // ── 2. toNewsItem 映射 ──
  describe('toNewsItem 映射', () => {
    it('映射后结果包含 NewsItem 的所有字段', () => {
      const newsItemFields: (keyof NewsItem)[] = [
        'id', 'title', 'summary', 'image', 'categoryId', 'publishTime',
      ];

      mockNewsDetail.forEach((detail) => {
        const item = toNewsItem(detail);
        newsItemFields.forEach((field) => {
          expect(item).toHaveProperty(field);
          expect(item[field]).toEqual(detail[field]);
        });
      });
    });

    it('映射后不包含 NewsDetail 独有字段', () => {
      const detailOnlyFields = ['content', 'author', 'source', 'images', 'tags', 'readCount'];

      mockNewsDetail.forEach((detail) => {
        const item = toNewsItem(detail);
        const itemRecord = item as unknown as Record<string, unknown>;
        detailOnlyFields.forEach((field) => {
          expect(itemRecord).not.toHaveProperty(field);
        });
      });
    });
  });

  // ── 3. searchNews ──
  describe('searchNews 契约', () => {
    it('返回的每个 item 都可通过 id 找到对应的 NewsDetail', () => {
      const result = mockServiceAdapter.searchNews('科技');
      result.items.forEach((item) => {
        const detail = mockServiceAdapter.getNewsDetail(item.id);
        expect(detail).toBeDefined();
        expect(detail!.id).toBe(item.id);
        expect(detail!.title).toBe(item.title);
        expect(detail!.summary).toBe(item.summary);
        expect(detail!.image).toBe(item.image);
        expect(detail!.categoryId).toBe(item.categoryId);
        expect(detail!.publishTime).toBe(item.publishTime);
      });
    });

    it('搜索 "科技" 返回的结果都包含关键词', () => {
      const result = mockServiceAdapter.searchNews('科技');
      result.items.forEach((item) => {
        const match = item.title.toLowerCase().includes('科技') ||
                      item.summary.toLowerCase().includes('科技');
        expect(match).toBe(true);
      });
    });

    it('空搜索返回所有新闻（total 等于总数）', () => {
      const result = mockServiceAdapter.searchNews('');
      expect(result.total).toBe(mockNewsDetail.length);
      expect(result.items.length).toBeLessThanOrEqual(result.total);
    });
  });

  // ── 4. 分页 ──
  describe('PaginatedResponse 契约', () => {
    it('hasMore 计算正确: page * pageSize < total', () => {
      const result = mockServiceAdapter.searchNews('', 1, 5);
      const expectedHasMore = 1 * 5 < result.total;
      expect(result.hasMore).toBe(expectedHasMore);
    });

    it('最后一页 hasMore 为 false', () => {
      const total = mockNewsDetail.length;
      const pageSize = 10;
      const lastPage = Math.ceil(total / pageSize);
      const result = mockServiceAdapter.searchNews('', lastPage, pageSize);
      expect(result.hasMore).toBe(false);
    });

    it('超出范围的页码返回空数组', () => {
      const result = mockServiceAdapter.searchNews('', 999, 10);
      expect(result.items).toHaveLength(0);
    });
  });

  // ── 5. 搜索→详情全链路一致性 ──
  describe('搜索→列表→详情 全链路', () => {
    it('搜索结果中的 NewsItem 字段与详情页 NewsDetail 对应字段完全一致', () => {
      // 模拟用户在搜索页看到一条结果，点击跳转详情页
      const searchResult = mockServiceAdapter.searchNews('人工智能');
      expect(searchResult.items.length).toBeGreaterThan(0);

      const searchItem = searchResult.items[0];
      const detail = mockServiceAdapter.getNewsDetail(searchItem.id);

      expect(detail).toBeDefined();
      // 搜索列表展示的字段必须与详情页一致
      expect(detail!.title).toBe(searchItem.title);
      expect(detail!.summary).toBe(searchItem.summary);
      expect(detail!.image).toBe(searchItem.image);
      expect(detail!.categoryId).toBe(searchItem.categoryId);
      expect(detail!.publishTime).toBe(searchItem.publishTime);
    });

    it('分类页列表中的 NewsItem 与详情页对应字段完全一致', () => {
      const listResult = mockServiceAdapter.getNewsList(2); // 科技分类
      expect(listResult.items.length).toBeGreaterThan(0);

      const listItem = listResult.items[0];
      const detail = mockServiceAdapter.getNewsDetail(listItem.id);

      expect(detail).toBeDefined();
      expect(detail!.title).toBe(listItem.title);
      expect(detail!.summary).toBe(listItem.summary);
      expect(detail!.categoryId).toBe(2); // 确认分类正确
    });

    it('首页推荐的 NewsItem 与详情页对应字段完全一致', () => {
      const homeResult = mockServiceAdapter.getNewsList();
      expect(homeResult.items.length).toBeGreaterThan(0);

      const homeItem = homeResult.items[0];
      const detail = mockServiceAdapter.getNewsDetail(homeItem.id);

      expect(detail).toBeDefined();
      expect(detail!.title).toBe(homeItem.title);
    });
  });

  // ── 6. getCategories ──
  describe('getCategories', () => {
    it('返回分类列表', () => {
      const categories = mockServiceAdapter.getCategories();
      expect(categories.length).toBeGreaterThan(0);
      categories.forEach((cat) => {
        expect(typeof cat.id).toBe('number');
        expect(typeof cat.name).toBe('string');
      });
    });
  });
});
