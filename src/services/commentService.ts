import { mockCommentsByArticle } from '@/src/data/mockComments';
import { Comment, CommentListResponse, CreateCommentPayload } from '@/src/types/comment';

export const commentService = {
  getComments: async (articleId: number): Promise<CommentListResponse> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const comments = mockCommentsByArticle[articleId] ?? [];
    return {
      comments: [...comments],
      total_count: comments.length,
      has_more: false,
    };
  },

  createComment: async (payload: CreateCommentPayload): Promise<Comment> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return {
      id: `c_${Date.now()}`,
      article_id: payload.article_id,
      user_id: 'u1',
      user_name: '当前用户',
      user_avatar: 'https://picsum.photos/40/40?random=99',
      content: payload.content,
      parent_id: payload.parent_id,
      reply_to_user: payload.reply_to_user,
      created_at: new Date().toISOString(),
      like_count: 0,
      replies: [],
    };
  },
};
