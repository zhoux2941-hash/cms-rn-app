import { StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { View } from '@/components/Themed';
import NotificationList from '@/components/notifications/NotificationList';

export default function NotificationsScreen() {
  return (
    <>
      <Stack.Screen options={{ title: '消息通知' }} />
      <View style={styles.container}>
        <NotificationList />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
