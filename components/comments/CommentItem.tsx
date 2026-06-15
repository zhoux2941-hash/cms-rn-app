import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { Comment } from '@/src/types/comment';

interface CommentItemProps {
  comment: Comment;
  onReply: (commentId: string, userName: string) => void;
}

function formatTime(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}小时前`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}天前`;
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function ReplyItem({ reply, onReply }: { reply: Comment; onReply: (commentId: string, userName: string) => void }) {
  return (
    <View style={replyStyles.container}>
      <Image source={reply.user_avatar} style={replyStyles.avatar} />
      <View style={replyStyles.body}>
        <Text style={replyStyles.header}>
          <Text style={replyStyles.name}>{reply.user_name}</Text>
          {reply.reply_to_user && (
            <>
              <Text style={replyStyles.arrow}> → </Text>
              <Text style={replyStyles.atUser}>@{reply.reply_to_user}</Text>
            </>
          )}
        </Text>
        <Text style={replyStyles.content}>{reply.content}</Text>
        <View style={replyStyles.footer}>
          <Text style={replyStyles.time}>{formatTime(reply.created_at)}</Text>
          <Pressable onPress={() => onReply(reply.parent_id!, reply.user_name)}>
            <Text style={replyStyles.replyBtn}>回复</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function CommentItem({ comment, onReply }: CommentItemProps) {
  return (
    <View style={styles.container}>
      <View style={styles.mainRow}>
        <Image source={comment.user_avatar} style={styles.avatar} />
        <View style={styles.body}>
          <View style={styles.header}>
            <Text style={styles.name}>{comment.user_name}</Text>
            <Text style={styles.time}>{formatTime(comment.created_at)}</Text>
          </View>
          <Text style={styles.content}>{comment.content}</Text>
          <View style={styles.actions}>
            {comment.like_count > 0 && (
              <Text style={styles.likeCount}>👍 {comment.like_count}</Text>
            )}
            <Pressable onPress={() => onReply(comment.id, comment.user_name)}>
              <Text style={styles.replyBtn}>回复</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {comment.replies.length > 0 && (
        <View style={styles.repliesContainer}>
          {comment.replies.map(reply => (
            <ReplyItem key={reply.id} reply={reply} onReply={onReply} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#f0f0f0',
  },
  mainRow: {
    flexDirection: 'row',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  body: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  content: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
    marginBottom: 6,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  likeCount: {
    fontSize: 12,
    color: '#999',
    marginRight: 16,
  },
  replyBtn: {
    fontSize: 13,
    color: '#0066cc',
  },
  repliesContainer: {
    marginLeft: 46,
    marginTop: 8,
    backgroundColor: '#f7f7f7',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
});

const replyStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingVertical: 8,
    backgroundColor: 'transparent',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  body: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: 'transparent',
  },
  header: {
    fontSize: 13,
    marginBottom: 2,
    backgroundColor: 'transparent',
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  arrow: {
    fontSize: 13,
    color: '#999',
  },
  atUser: {
    fontSize: 13,
    color: '#0066cc',
  },
  content: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  time: {
    fontSize: 11,
    color: '#bbb',
    marginRight: 12,
  },
  replyBtn: {
    fontSize: 12,
    color: '#0066cc',
  },
});
