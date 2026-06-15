import { StyleSheet } from 'react-native';
import { View } from '@/components/Themed';
import { Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useCommentCount } from '@/src/hooks/useCommentCount';

export default function CommentCount({ articleId }: { articleId: number }) {
  const count = useCommentCount(articleId);

  return (
    <View style={styles.container}>
      <FontAwesome name="comment-o" size={12} color="#999" />
      <Text style={styles.text}>{count > 0 ? count : '评论'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  text: {
    fontSize: 12,
    color: '#999',
    marginLeft: 4,
  },
});
