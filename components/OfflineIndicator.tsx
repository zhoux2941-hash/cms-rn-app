import { StyleSheet } from 'react-native';
import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { useAppConfig } from '@/src/context/AppConfigContext';
import Colors from '@/constants/Colors';

export default function OfflineIndicator() {
  const { isFromCache, isOffline } = useAppConfig();

  if (!isFromCache && !isOffline) {
    return null;
  }

  const message = isOffline ? '当前处于离线模式' : '当前显示缓存内容';

  return (
    <View style={styles.container}>
      <FontAwesome name="wifi" size={12} color={Colors.cacheBar.text} style={styles.icon} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 28,
    backgroundColor: Colors.cacheBar.background,
    paddingHorizontal: 12,
  },
  icon: {
    marginRight: 6,
  },
  text: {
    fontSize: 11,
    color: Colors.cacheBar.text,
  },
});
