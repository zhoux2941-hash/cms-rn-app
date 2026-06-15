import { useState, useRef } from 'react';
import { StyleSheet, TextInput, Pressable } from 'react-native';
import { View, Text } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '@/src/contexts/AuthContext';
import { addComment } from '@/src/services/commentStore';

interface CommentInputProps {
  articleId: number;
  replyTarget: { commentId: number; userName: string } | null;
  onClearReply: () => void;
  onCommentPosted: () => void;
}

export default function CommentInput({
  articleId,
  replyTarget,
  onClearReply,
  onCommentPosted,
}: CommentInputProps) {
  const [text, setText] = useState('');
  const inputRef = useRef<TextInput>(null);
  const { user, isLoggedIn } = useAuth();

  const handleFocus = () => {
    if (!isLoggedIn) {
      inputRef.current?.blur();
      router.push('/login');
    }
  };

  const handleSend = () => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    if (!text.trim()) return;

    addComment({
      articleId,
      userId: user!.id,
      userName: user!.nickname,
      userAvatar: user!.avatar,
      content: text.trim(),
      parentId: replyTarget?.commentId ?? null,
    });

    setText('');
    onClearReply();
    onCommentPosted();
  };

  const placeholder = replyTarget
    ? `回复 @${replyTarget.userName}...`
    : '写评论...';

  return (
    <View style={styles.container}>
      {replyTarget && (
        <View style={styles.replyBar}>
          <Text style={styles.replyBarText}>回复 @{replyTarget.userName}</Text>
          <Pressable onPress={onClearReply}>
            <FontAwesome name="times" size={14} color="#999" />
          </Pressable>
        </View>
      )}
      <View style={styles.inputRow}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#999"
          value={text}
          onChangeText={setText}
          onFocus={handleFocus}
          multiline
        />
        <Pressable
          style={[styles.sendBtn, text.trim() ? styles.sendBtnActive : null]}
          onPress={handleSend}
        >
          <FontAwesome
            name="send"
            size={16}
            color={text.trim() ? '#2f95dc' : '#ccc'}
          />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#e0e0e0',
    paddingTop: 8,
    marginTop: 10,
    backgroundColor: 'transparent',
  },
  replyBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f0f7ff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 8,
  },
  replyBarText: {
    fontSize: 13,
    color: '#2f95dc',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: 'transparent',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 8,
    fontSize: 15,
    maxHeight: 80,
    color: '#333',
  },
  sendBtn: {
    marginLeft: 10,
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  sendBtnActive: {
    opacity: 1,
  },
});
