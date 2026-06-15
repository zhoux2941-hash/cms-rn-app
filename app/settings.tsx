import { StyleSheet, ScrollView, Pressable, Alert, ActivityIndicator } from 'react-native';
import { Text, View } from '@/components/Themed';
import { Stack } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons';
import { useVersionContext } from '@/src/context/VersionContext';

function formatDate(ts: number | null): string {
  if (ts === null) return '无';
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

export default function SettingsScreen() {
  const {
    currentSchemaVersion,
    latestSchemaVersion,
    hasUpdate,
    isChecking,
    cacheInfo,
    checkForUpdate,
    clearCache,
    refreshContent,
  } = useVersionContext();

  const handleClearCache = () => {
    Alert.alert('清除缓存', '确定要清除所有本地缓存内容吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '确定',
        style: 'destructive',
        onPress: async () => {
          await clearCache();
          Alert.alert('完成', '缓存已清除');
        },
      },
    ]);
  };

  const handleCheckUpdate = async () => {
    await checkForUpdate();
    if (hasUpdate) {
      Alert.alert('检查完成', '发现新版本内容，可在首页刷新获取');
    } else {
      Alert.alert('检查完成', '当前内容已是最新版本');
    }
  };

  const handleRefreshAll = async () => {
    await refreshContent();
    Alert.alert('完成', '内容已刷新');
  };

  return (
    <>
      <Stack.Screen options={{ title: '系统设置' }} />
      <ScrollView style={styles.container}>
        {/* Version Information */}
        <Text style={styles.sectionTitle}>版本信息</Text>
        <View style={styles.card}>
          <InfoRow label="应用版本" value="1.0.0" />
          <InfoRow
            label="内容版本"
            value={currentSchemaVersion !== null ? `v${currentSchemaVersion}` : '未设置'}
          />
          <InfoRow
            label="服务端版本"
            value={latestSchemaVersion !== null ? `v${latestSchemaVersion}` : '未知'}
          />
          <View style={[styles.row, styles.rowLast]}>
            <Text style={styles.rowLabel}>状态</Text>
            <View style={styles.statusContainer}>
              <View
                style={[styles.statusDot, { backgroundColor: hasUpdate ? '#f0ad4e' : '#5cb85c' }]}
              />
              <Text style={[styles.rowValue, { color: hasUpdate ? '#f0ad4e' : '#5cb85c' }]}>
                {hasUpdate ? '有新版本' : '已是最新'}
              </Text>
            </View>
          </View>
        </View>

        {/* Cache Management */}
        <Text style={styles.sectionTitle}>缓存管理</Text>
        <View style={styles.card}>
          <InfoRow label="缓存条目" value={`${cacheInfo.entryCount} 条`} />
          <InfoRow label="最后更新" value={formatDate(cacheInfo.lastUpdated)} />
          <View style={styles.buttonGroup}>
            <Pressable style={styles.button} onPress={handleClearCache}>
              <FontAwesome name="trash-o" size={16} color="#e74c3c" />
              <Text style={[styles.buttonText, { color: '#e74c3c' }]}>清除缓存</Text>
            </Pressable>
            <Pressable style={styles.button} onPress={handleRefreshAll}>
              <FontAwesome name="refresh" size={16} color="#2f95dc" />
              <Text style={[styles.buttonText, { color: '#2f95dc' }]}>刷新全部内容</Text>
            </Pressable>
          </View>
        </View>

        {/* Manual Check */}
        <Text style={styles.sectionTitle}>手动检查</Text>
        <View style={styles.card}>
          <Pressable
            style={[styles.checkButton, isChecking && styles.checkButtonDisabled]}
            onPress={handleCheckUpdate}
            disabled={isChecking}
          >
            {isChecking ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <FontAwesome name="cloud-download" size={16} color="#fff" />
            )}
            <Text style={styles.checkButtonText}>
              {isChecking ? '检查中...' : '检查内容更新'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  sectionTitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 20,
    marginBottom: 8,
    marginHorizontal: 15,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: 'transparent',
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    fontSize: 16,
    color: '#333',
  },
  rowValue: {
    fontSize: 15,
    color: '#666',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  buttonGroup: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    gap: 10,
    backgroundColor: 'transparent',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: '#f8f8f8',
    gap: 10,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '500',
  },
  checkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 15,
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#2f95dc',
    gap: 8,
  },
  checkButtonDisabled: {
    opacity: 0.7,
  },
  checkButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
