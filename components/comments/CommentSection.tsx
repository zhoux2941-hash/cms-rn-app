import { View, Text, StyleSheet } from 'react-native';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { useCommentCount } from '@/src/contexts/CommentCountContext';
import { commentService } from '@/src/services/commentService';
import { Comment } from '@/src/types/comment';
import CommentItem from './CommentItem';
import CommentInput from './CommentInput';
import LoginPrompt from './LoginPrompt';

interface CommentSectionProps {
  articleId: number;
}

interface ReplyTarget {
  commentId: string;
  userName: string;
}

export default function CommentSection({ articleId }: CommentSectionProps) {
  const { user, isLoggedIn } = useAuth();
  const { getCommentCount, incrementCount, setCount } = useCommentCount();

  const [comments, setComments] = useState<Comment[]>([]);
  const [replyTarget, setReplyTarget] = useState<ReplyTarget | null>(null);

  const commentCount = getCommentCount(articleId);

  // 加载 mock 评论
  useEffect(() => {
    let cancelled = false;
    commentService.getComments(articleId).then(res => {
      if (!cancelled) {
        setComments(res.comments);
        setCount(articleId, res.total_count);
      }
    });
    return () => { cancelled = true; };
  }, [articleId]);

  // 处理回复
  const handleReply = useCallback((commentId: string, userName: string) => {
    setReplyTarget({ commentId, userName });
  }, []);

  // 发送评论
  const handlePost = useCallback(async (content: string) => {
    if (!user) return;

    const parentId = replyTarget ? replyTarget.commentId : null;
    const replyToUser = replyTarget ? replyTarget.userName : null;

    const newComment = await commentService.createComment({
      article_id: articleId,
      content,
      parent_id: parentId,
      reply_to_user: replyToUser,
    });

    if (parentId) {
      // 楼中楼回复：追加到对应顶层评论的 replies 中
      setComments(prev =>
        prev.map(c =>
          c.id === parentId
            ? { ...c, replies: [...c.replies, { ...newComment, parent_id: parentId, reply_to_user: replyToUser }] }
            : c
        )
      );
    } else {
      // 顶层评论：插入到列表顶部
      setComments(prev => [newComment, ...prev]);
    }

    incrementCount(articleId);
    setReplyTarget(null);
  }, [user, replyTarget, articleId, incrementCount]);

  return (
    <View style={styles.container}>
      {/* 评论区标题 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>评论 ({commentCount})</Text>
      </View>

      {/* 评论列表 */}
      {comments.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>暂无评论，快来抢沙发吧</Text>
        </View>
      ) : (
        comments.map(comment => (
          <CommentItem
            key={comment.id}
            comment={comment}
            onReply={handleReply}
          />
        ))
      )}

      {/* 输入区 or 登录引导 */}
      {isLoggedIn ? (
        <CommentInput
          placeholder={replyTarget ? `回复 @${replyTarget.userName}...` : '写评论...'}
          onSubmit={handlePost}
          onCancel={replyTarget ? () => setReplyTarget(null) : undefined}
        />
      ) : (
        <LoginPrompt />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  empty: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
  },
});
