import { StyleSheet, Pressable } from 'react-native';
import { router } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { Text, View } from '@/components/Themed';

export default function NotificationEmpty() {
  return (
    <View style={styles.container}>
      <FontAwesome name="bell-o" size={64} color="#ccc" />
      <Text style={styles.title}>暂无消息通知</Text>
      <Text style={styles.subtitle}>当有新消息时，会在这里显示</Text>
      <Pressable style={styles.button} onPress={() => router.push('/')}>
        <Text style={styles.buttonText}>去看看新闻</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  title: {
    fontSize: 18,
    fontWeight: '500',
    marginTop: 20,
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  button: {
    marginTop: 24,
    paddingHorizontal: 24,
    paddingVertical: 10,
    backgroundColor: '#2f95dc',
    borderRadius: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
});
