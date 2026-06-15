import { StyleSheet, Pressable, View } from 'react-native';
import { Text } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import type { NotificationItem as NotificationItemType } from '@/src/types/notification';
import { notificationTypeRegistry } from '@/src/services/notificationService';

interface Props {
  item: NotificationItemType;
  onPress: (item: NotificationItemType) => void;
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 1) return '刚刚';
  if (diffHours < 24) return `${diffHours}小时前`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}天前`;
  return `${date.getMonth() + 1}月${date.getDate()}日`;
}

export default function NotificationItem({ item, onPress }: Props) {
  const config = notificationTypeRegistry[item.payload.type];
  const canNavigate =
    item.targetAvailable && !!config?.resolve(item.payload);

  return (
    <Pressable
      style={[styles.container, !item.isRead && styles.unreadContainer]}
      onPress={() => onPress(item)}
    >
      {!item.isRead && <View style={styles.unreadDot} />}

      <View style={styles.iconContainer}>
        <FontAwesome
          name={config?.icon ?? 'bell'}
          size={20}
          color={!item.isRead ? '#2f95dc' : '#999'}
        />
      </View>

      <View style={styles.content}>
        <Text
          style={[styles.title, !item.isRead && styles.unreadTitle]}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <Text style={styles.body} numberOfLines={2}>
          {item.body}
        </Text>
        <Text style={styles.timestamp}>{formatTimestamp(item.timestamp)}</Text>
      </View>

      <View style={styles.trailing}>
        {canNavigate ? (
          <FontAwesome name="angle-right" size={20} color="#666" />
        ) : (
          item.payload.type !== 'system' && (
            <Text style={styles.unavailableText}>内容不可用</Text>
          )
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  unreadContainer: {
    backgroundColor: '#f8fbff',
  },
  unreadDot: {
    position: 'absolute',
    left: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2f95dc',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    color: '#333',
    marginBottom: 4,
  },
  unreadTitle: {
    fontWeight: 'bold',
    color: '#000',
  },
  body: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  trailing: {
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unavailableText: {
    fontSize: 11,
    color: '#ccc',
  },
});
