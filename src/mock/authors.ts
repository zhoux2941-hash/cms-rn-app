import type { AuthorProfile } from '@/src/types';

export const authors: AuthorProfile[] = [
  {
    id: 'a1',
    name: '张记者',
    avatar: 'https://picsum.photos/200/200?random=101',
    bio: '资深科技记者，专注人工智能与前沿科技领域报道，曾获中国新闻奖二等奖。',
    articleCount: 128,
  },
  {
    id: 'a2',
    name: '李环保',
    avatar: 'https://picsum.photos/200/200?random=102',
    bio: '环境科学博士，长期关注全球气候变化与可持续发展议题，著有《绿色未来》。',
    articleCount: 86,
  },
  {
    id: 'a3',
    name: '王体育',
    avatar: 'https://picsum.photos/200/200?random=103',
    bio: '前职业运动员转型媒体人，深度报道国内外重大体育赛事十五年。',
    articleCount: 215,
  },
  {
    id: 'a4',
    name: '陈文化',
    avatar: 'https://picsum.photos/200/200?random=104',
    bio: '文化艺术领域资深编辑，关注博物馆、非遗保护与城市文化发展。',
    articleCount: 64,
  },
];

/** 按 ID 查找作者完整资料 */
export function getAuthorById(id: string): AuthorProfile | undefined {
  return authors.find((a) => a.id === id);
}
