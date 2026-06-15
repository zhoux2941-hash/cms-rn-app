import { searchReducer, initialState, SearchAction } from '../context/SearchContext';
import { NewsItem } from '../types/news';

const mockItems: NewsItem[] = [
  {
    id: 1,
    title: '科技创新引领未来',
    summary: 'AI技术突破',
    image: 'https://example.com/1.jpg',
    categoryId: 2,
    publishTime: '2024-03-10',
  },
  {
    id: 2,
    title: '全球气候变化',
    summary: '环保措施',
    image: 'https://example.com/2.jpg',
    categoryId: 1,
    publishTime: '2024-03-09',
  },
];

describe('SearchContext reducer', () => {
  it('初始状态正确', () => {
    expect(initialState).toEqual({
      query: '',
      results: [],
      page: 0,
      hasMore: false,
      total: 0,
      isLoading: false,
      hasSearched: false,
    });
  });

  it('SET_QUERY_TEXT 更新 query', () => {
    const action: SearchAction = { type: 'SET_QUERY_TEXT', payload: '科技' };
    const state = searchReducer(initialState, action);
    expect(state.query).toBe('科技');
    expect(state.hasSearched).toBe(false); // 仅设置文本不触发搜索
  });

  it('SEARCH_START 设置 isLoading', () => {
    const action: SearchAction = { type: 'SEARCH_START' };
    const state = searchReducer(initialState, action);
    expect(state.isLoading).toBe(true);
  });

  it('SEARCH_SUCCESS 重置 page=1 并设置 hasSearched=true', () => {
    const action: SearchAction = {
      type: 'SEARCH_SUCCESS',
      payload: { items: mockItems, total: 5, hasMore: true, page: 1 },
    };
    const state = searchReducer({ ...initialState, isLoading: true }, action);
    expect(state.results).toEqual(mockItems);
    expect(state.total).toBe(5);
    expect(state.hasMore).toBe(true);
    expect(state.page).toBe(1);
    expect(state.isLoading).toBe(false);
    expect(state.hasSearched).toBe(true);
  });

  it('LOAD_MORE_SUCCESS 追加结果并递增 page', () => {
    const existingState = {
      ...initialState,
      query: '科技',
      results: [mockItems[0]],
      page: 1,
      total: 5,
      hasMore: true,
      hasSearched: true,
      isLoading: true,
    };
    const action: SearchAction = {
      type: 'LOAD_MORE_SUCCESS',
      payload: { items: [mockItems[1]], total: 5, hasMore: false, page: 2 },
    };
    const state = searchReducer(existingState, action);
    expect(state.results).toHaveLength(2);
    expect(state.results[0]).toEqual(mockItems[0]);
    expect(state.results[1]).toEqual(mockItems[1]);
    expect(state.page).toBe(2);
    expect(state.hasMore).toBe(false);
    expect(state.isLoading).toBe(false);
  });

  it('CLEAR 重置所有状态到初始值', () => {
    const populatedState = {
      query: '科技',
      results: mockItems,
      page: 2,
      hasMore: false,
      total: 5,
      isLoading: false,
      hasSearched: true,
    };
    const state = searchReducer(populatedState, { type: 'CLEAR' });
    expect(state).toEqual(initialState);
  });

  it('空搜索结果: hasSearched=true 且 results=[]', () => {
    const action: SearchAction = {
      type: 'SEARCH_SUCCESS',
      payload: { items: [], total: 0, hasMore: false, page: 1 },
    };
    const state = searchReducer({ ...initialState, isLoading: true, query: '不存在的关键词' }, action);
    expect(state.hasSearched).toBe(true);
    expect(state.results).toHaveLength(0);
    expect(state.total).toBe(0);
    expect(state.isLoading).toBe(false);
  });

  it('SEARCH_SUCCESS 替换已有结果（新搜索）', () => {
    const existingState = {
      ...initialState,
      query: '旧关键词',
      results: mockItems,
      page: 1,
      total: 2,
      hasMore: false,
      hasSearched: true,
    };
    const newItems: NewsItem[] = [{
      id: 10,
      title: '新搜索结果',
      summary: '新内容',
      image: 'https://example.com/10.jpg',
      categoryId: 3,
      publishTime: '2024-03-11',
    }];
    const action: SearchAction = {
      type: 'SEARCH_SUCCESS',
      payload: { items: newItems, total: 1, hasMore: false, page: 1 },
    };
    const state = searchReducer(existingState, action);
    expect(state.results).toEqual(newItems);
    expect(state.results).toHaveLength(1);
    expect(state.total).toBe(1);
  });
});
