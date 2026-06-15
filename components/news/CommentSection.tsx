import { useState, useEffect } from 'react';
import { StyleSheet } from 'react-native';
import { View, Text } from '@/components/Themed';
import { getComments, subscribe } from '@/src/services/commentStore';
import type { CommentWithReplies } from '@/src/services/commentStore';
import CommentItem from './CommentItem';
import CommentInput from './CommentInput';

interface CommentSectionProps {
  articleId: number;
}

export default function CommentSection({ articleId }: CommentSectionProps) {
  const [comments, setComments] = useState<CommentWithReplies[]>([]);
  const [replyTarget, setReplyTarget] = useState<{
    commentId: number;
    userName: string;
  } | null>(null);

  useEffect(() => {
    setComments(getComments(articleId));
    const unsubscribe = subscribe((changedId) => {
      if (changedId === articleId) {
        setComments(getComments(articleId));
      }
    });
    return unsubscribe;
  }, [articleId]);

  const handleReply = (commentId: number, userName: string) => {
    setReplyTarget({ commentId, userName });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>评论 ({comments.reduce((n, c) => n + 1 + c.replies.length, 0)})</Text>
      </View>

      {comments.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>暂无评论，快来抢沙发</Text>
        </View>
      ) : (
        comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            onReply={handleReply}
          />
        ))
      )}

      <CommentInput
        articleId={articleId}
        replyTarget={replyTarget}
        onClearReply={() => setReplyTarget(null)}
        onCommentPosted={() => setReplyTarget(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 5,
    paddingBottom: 30,
    backgroundColor: 'transparent',
  },
  header: {
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
    backgroundColor: 'transparent',
  },
  headerText: {
    fontSize: 16,
    fontWeight: '600',
  },
  empty: {
    paddingVertical: 30,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
  },
});
