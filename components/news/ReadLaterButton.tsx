import { Pressable, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Text } from '@/components/Themed';
import { useReadLater } from '@/src/context/ReadLaterContext';

interface ReadLaterButtonProps {
  newsId: number;
  title: string;
  summary: string;
  image: string;
  size?: 'small' | 'large';
  showLabel?: boolean;
}

export default function ReadLaterButton({
  newsId,
  title,
  summary,
  image,
  size = 'small',
  showLabel = false,
}: ReadLaterButtonProps) {
  const { toggleItem, getStatus } = useReadLater();
  const status = getStatus(newsId);

  const iconName =
    status === 'read'
      ? 'bookmark'
      : status === 'unread'
        ? 'bookmark'
        : 'bookmark-o';

  const iconColor =
    status === 'read'
      ? '#4CAF50'
      : status === 'unread'
        ? '#0066cc'
        : '#ccc';

  const label =
    status === 'read'
      ? '已读'
      : status === 'unread'
        ? '已加入'
        : '稍后阅读';

  const iconSize = size === 'large' ? 22 : 18;

  const handlePress = () => {
    toggleItem({ newsId, title, summary, image });
  };

  return (
    <Pressable
      style={styles.container}
      onPress={handlePress}
      hitSlop={8}
    >
      <FontAwesome name={iconName as any} size={iconSize} color={iconColor} />
      {showLabel && <Text style={[styles.label, { color: iconColor }]}>{label}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 4,
  },
  label: {
    fontSize: 14,
    marginLeft: 6,
  },
});
