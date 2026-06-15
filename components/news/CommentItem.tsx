import { StyleSheet, Pressable } from 'react-native';
import { View, Text } from '@/components/Themed';
import { Image } from 'expo-image';
import type { CommentWithReplies, Comment } from '@/src/services/commentStore';

interface CommentItemProps {
  comment: CommentWithReplies;
  onReply: (commentId: number, userName: string) => void;
}

function ReplyItem({ reply }: { reply: Comment }) {
  return (
    <View style={styles.replyItem}>
      <Image source={reply.userAvatar} style={styles.replyAvatar} />
      <View style={styles.replyContent}>
        <Text style={styles.replyUserName}>{reply.userName}</Text>
        <Text style={styles.replyText}>{reply.content}</Text>
        <Text style={styles.replyTime}>{reply.createTime}</Text>
      </View>
    </View>
  );
}

export default function CommentItem({ comment, onReply }: CommentItemProps) {
  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Image source={comment.userAvatar} style={styles.avatar} />
        <View style={styles.content}>
          <Text style={styles.userName}>{comment.userName}</Text>
          <Text style={styles.text}>{comment.content}</Text>
          <View style={styles.bottom}>
            <Text style={styles.time}>{comment.createTime}</Text>
            <Pressable onPress={() => onReply(comment.id, comment.userName)}>
              <Text style={styles.replyBtn}>回复</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {comment.replies.length > 0 && (
        <View style={styles.repliesContainer}>
          {comment.replies.map((reply) => (
            <ReplyItem key={reply.id} reply={reply} />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#f0f0f0',
    backgroundColor: 'transparent',
  },
  main: {
    flexDirection: 'row',
    backgroundColor: 'transparent',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  content: {
    flex: 1,
    marginLeft: 10,
    backgroundColor: 'transparent',
  },
  userName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  text: {
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
    marginTop: 4,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    backgroundColor: 'transparent',
  },
  time: {
    fontSize: 12,
    color: '#999',
  },
  replyBtn: {
    fontSize: 12,
    color: '#2f95dc',
    marginLeft: 15,
  },
  repliesContainer: {
    marginLeft: 46,
    marginTop: 8,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 10,
  },
  replyItem: {
    flexDirection: 'row',
    marginBottom: 8,
    backgroundColor: 'transparent',
  },
  replyAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  replyContent: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: 'transparent',
  },
  replyUserName: {
    fontSize: 13,
    fontWeight: '500',
    color: '#666',
  },
  replyText: {
    fontSize: 14,
    color: '#333',
    marginTop: 2,
  },
  replyTime: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
});
