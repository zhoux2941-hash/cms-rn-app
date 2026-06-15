import { useState, useEffect, useCallback } from 'react';
import { StyleSheet, ScrollView, Pressable, Alert, ActivityIndicator } from 'react-native';
import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { useAppConfig } from '@/src/context/AppConfigContext';
import { useToast } from '@/components/Toast';
import { CURRENT_SCHEMA_VERSION } from '@/src/services/config';

const APP_VERSION = '1.0.0';

export default function SettingsScreen() {
  const {
    schemaVersion,
    serverSchemaVersion,
    hasUpdate,
    announcements,
    isLoading,
    checkVersion,
    clearCache,
    getCacheSize,
  } = useAppConfig();
  const { showToast } = useToast();

  const [cacheSize, setCacheSize] = useState('--');

  const refreshCacheSize = useCallback(async () => {
    const size = await getCacheSize();
    setCacheSize(size);
  }, [getCacheSize]);

  useEffect(() => {
    refreshCacheSize();
  }, [refreshCacheSize]);

  const handleCheckUpdate = async () => {
    try {
      await checkVersion();
      showToast('已是最新版本', 'success');
    } catch {
      showToast('检查更新失败，请稍后重试', 'error');
    }
  };

  const handleClearCache = () => {
    Alert.alert('清除缓存', '确定要清除所有本地缓存吗？清除后需要重新加载内容。', [
      { text: '取消', style: 'cancel' },
      {
        text: '清除',
        style: 'destructive',
        onPress: async () => {
          try {
            await clearCache();
            await refreshCacheSize();
            showToast('缓存已清除', 'success');
          } catch {
            showToast('清除缓存失败', 'error');
          }
        },
      },
    ]);
  };

  // ─── Section 组件 ───────────────────────────────────────

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );

  const Row = ({
    label,
    value,
    highlight,
  }: {
    label: string;
    value: string;
    highlight?: boolean;
  }) => (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <View style={styles.rowValueContainer}>
        <Text style={[styles.rowValue, highlight && styles.highlightValue]}>{value}</Text>
        {highlight && <View style={styles.dot} />}
      </View>
    </View>
  );

  const ActionRow = ({
    label,
    icon,
    onPress,
    loading,
    danger,
  }: {
    label: string;
    icon: string;
    onPress: () => void;
    loading?: boolean;
    danger?: boolean;
  }) => (
    <Pressable
      style={[styles.actionRow, danger && styles.dangerRow]}
      onPress={onPress}
      disabled={loading}
    >
      <View style={styles.actionContent}>
        <FontAwesome name={icon as any} size={18} color={danger ? '#dc3545' : '#333'} />
        <Text style={[styles.actionLabel, danger && styles.dangerLabel]}>{label}</Text>
      </View>
      {loading ? (
        <ActivityIndicator size="small" color="#999" />
      ) : (
        <FontAwesome name="angle-right" size={18} color="#ccc" />
      )}
    </Pressable>
  );

  return (
    <ScrollView style={styles.container}>
      {/* 版本信息 */}
      <Section title="版本信息">
        <Row label="App 版本" value={APP_VERSION} />
        <Row label="内容 Schema 版本" value={`v${schemaVersion}`} />
        <Row
          label="最新可用版本"
          value={`v${serverSchemaVersion}`}
          highlight={hasUpdate}
        />
      </Section>

      {/* 缓存管理 */}
      <Section title="缓存管理">
        <Row label="缓存大小" value={cacheSize} />
        <ActionRow
          label="检查更新"
          icon="refresh"
          onPress={handleCheckUpdate}
          loading={isLoading}
        />
        <ActionRow
          label="清除缓存"
          icon="trash-o"
          onPress={handleClearCache}
          loading={isLoading}
          danger
        />
      </Section>

      {/* 公告 */}
      {announcements.length > 0 && (
        <Section title="公告">
          {announcements.map((a) => (
            <View key={a.id} style={styles.announcementItem}>
              <View style={styles.announcementHeader}>
                <FontAwesome
                  name={a.level === 'warning' ? 'exclamation-triangle' : 'info-circle'}
                  size={14}
                  color={a.level === 'warning' ? '#dc3545' : '#0C5460'}
                />
                <Text style={styles.announcementTitle}>{a.title}</Text>
              </View>
              <Text style={styles.announcementContent}>{a.content}</Text>
            </View>
          ))}
        </Section>
      )}

      {/* 底部留白 */}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 13,
    color: '#999',
    marginBottom: 8,
    marginLeft: 4,
  },
  sectionContent: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  rowLabel: {
    fontSize: 15,
    color: '#333',
  },
  rowValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowValue: {
    fontSize: 15,
    color: '#999',
  },
  highlightValue: {
    color: '#dc3545',
    fontWeight: '600',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#dc3545',
    marginLeft: 6,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  dangerRow: {
    backgroundColor: 'transparent',
  },
  actionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  actionLabel: {
    fontSize: 15,
    color: '#333',
    marginLeft: 12,
  },
  dangerLabel: {
    color: '#dc3545',
  },
  announcementItem: {
    padding: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  announcementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    backgroundColor: 'transparent',
  },
  announcementTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  announcementContent: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
});
