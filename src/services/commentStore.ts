// 评论数据结构
export interface Comment {
  id: number;
  articleId: number;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createTime: string;
  parentId: number | null; // null=顶层评论, 非null=楼中楼回复
}

// 嵌套展示用结构
export interface CommentWithReplies extends Comment {
  replies: Comment[];
}

type CommentChangeListener = (articleId: number) => void;

// 预置模拟评论数据
const seedComments: Comment[] = [
  {
    id: 1,
    articleId: 1,
    userId: 'mock_001',
    userName: '科技爱好者',
    userAvatar: 'https://picsum.photos/50/50?random=10',
    content: 'AI技术的发展速度真是令人惊叹，期待更多突破！',
    createTime: '2024-03-10 15:30',
    parentId: null,
  },
  {
    id: 2,
    articleId: 1,
    userId: 'mock_002',
    userName: '小明同学',
    userAvatar: 'https://picsum.photos/50/50?random=11',
    content: '医疗AI确实很有前景，希望能早日普及到基层医院。',
    createTime: '2024-03-10 16:00',
    parentId: null,
  },
  {
    id: 3,
    articleId: 1,
    userId: 'mock_003',
    userName: '匿名用户',
    userAvatar: 'https://picsum.photos/50/50?random=12',
    content: '同意！我们县医院就很缺这方面的技术支持。',
    createTime: '2024-03-10 16:15',
    parentId: 2,
  },
  {
    id: 4,
    articleId: 2,
    userId: 'mock_001',
    userName: '科技爱好者',
    userAvatar: 'https://picsum.photos/50/50?random=10',
    content: '环保问题刻不容缓，每个人都应该行动起来。',
    createTime: '2024-03-11 09:00',
    parentId: null,
  },
  {
    id: 5,
    articleId: 2,
    userId: 'mock_004',
    userName: '绿色地球',
    userAvatar: 'https://picsum.photos/50/50?random=13',
    content: '从身边小事做起，减少碳排放人人有责。',
    createTime: '2024-03-11 10:30',
    parentId: 4,
  },
];

// 模块级单例存储
const comments = new Map<number, Comment[]>();
const listeners = new Set<CommentChangeListener>();
let nextId = 100;

// 初始化 seed 数据
function initSeedData() {
  for (const c of seedComments) {
    const list = comments.get(c.articleId) || [];
    list.push(c);
    comments.set(c.articleId, list);
  }
}
initSeedData();

function notifyListeners(articleId: number) {
  listeners.forEach((fn) => fn(articleId));
}

// 获取评论（嵌套结构）
export function getComments(articleId: number): CommentWithReplies[] {
  const flat = comments.get(articleId) || [];
  const topLevel: CommentWithReplies[] = [];
  const replyMap = new Map<number, Comment[]>();

  for (const c of flat) {
    if (c.parentId === null) {
      topLevel.push({ ...c, replies: [] });
    } else {
      const replies = replyMap.get(c.parentId) || [];
      replies.push(c);
      replyMap.set(c.parentId, replies);
    }
  }

  for (const top of topLevel) {
    const replies = replyMap.get(top.id) || [];
    top.replies = replies.sort(
      (a, b) => new Date(a.createTime).getTime() - new Date(b.createTime).getTime()
    );
  }

  // 顶层评论按时间倒序（最新在前）
  topLevel.sort(
    (a, b) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime()
  );

  return topLevel;
}

// 获取评论总数
export function getCommentCount(articleId: number): number {
  return (comments.get(articleId) || []).length;
}

// 添加评论
export function addComment(params: {
  articleId: number;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  parentId: number | null;
}): Comment {
  const newComment: Comment = {
    id: nextId++,
    articleId: params.articleId,
    userId: params.userId,
    userName: params.userName,
    userAvatar: params.userAvatar,
    content: params.content,
    createTime: new Date().toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }),
    parentId: params.parentId,
  };

  const list = comments.get(params.articleId) || [];
  list.push(newComment);
  comments.set(params.articleId, list);
  notifyListeners(params.articleId);

  return newComment;
}

// 订阅评论变更
export function subscribe(listener: CommentChangeListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
