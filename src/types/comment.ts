export interface Comment {
  id: string;
  article_id: number;
  user_id: string;
  user_name: string;
  user_avatar: string;
  content: string;
  parent_id: string | null;
  reply_to_user: string | null;
  created_at: string;
  like_count: number;
  replies: Comment[];
}

export interface CreateCommentPayload {
  article_id: number;
  content: string;
  parent_id: string | null;
  reply_to_user: string | null;
}

export interface CommentListResponse {
  comments: Comment[];
  total_count: number;
  has_more: boolean;
}
