import React, { useState } from 'react';
import { StyleSheet, Pressable, LayoutAnimation, Platform, UIManager, ActivityIndicator } from 'react-native';
import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import { useAppConfig } from '@/src/context/AppConfigContext';
import Colors from '@/constants/Colors';

// 启用 LayoutAnimation (Android)
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function UpdateBanner() {
  const { announcements, dismissedAnnouncementIds, hasUpdate, dismissAnnouncement, refreshContent, isLoading } =
    useAppConfig();
  const [refreshing, setRefreshing] = useState(false);

  // 过滤掉已关闭的公告；如果没有公告且没有更新则不渲染
  const visibleAnnouncements = announcements.filter(
    (a) => !dismissedAnnouncementIds.includes(a.id),
  );

  if (visibleAnnouncements.length === 0 && !hasUpdate) {
    return null;
  }

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshContent();
    } finally {
      setRefreshing(false);
    }
  };

  const handleDismiss = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    dismissAnnouncement(id);
  };

  return (
    <View style={styles.container}>
      {/* 版本更新提示 */}
      {hasUpdate && (
        <Pressable style={[styles.banner, styles.updateBanner]} onPress={handleRefresh}>
          <FontAwesome name="cloud-download" size={16} color={Colors.warning.text} />
          <Text style={[styles.bannerText, { color: Colors.warning.text, flex: 1, marginLeft: 8 }]}>
            有新内容可用，点击刷新
          </Text>
          {refreshing || isLoading ? (
            <ActivityIndicator size="small" color={Colors.warning.text} />
          ) : (
            <FontAwesome name="refresh" size={14} color={Colors.warning.text} />
          )}
        </Pressable>
      )}

      {/* 公告列表 */}
      {visibleAnnouncements.map((announcement) => {
        const isWarning = announcement.level === 'warning';
        const colorSet = isWarning ? Colors.danger : Colors.info;

        return (
          <View
            key={announcement.id}
            style={[styles.banner, { backgroundColor: colorSet.background, borderColor: colorSet.border }]}
          >
            <FontAwesome
              name={isWarning ? 'exclamation-triangle' : 'info-circle'}
              size={16}
              color={colorSet.text}
            />
            <View style={styles.bannerContent}>
              <Text style={[styles.bannerTitle, { color: colorSet.text }]}>{announcement.title}</Text>
              <Text style={[styles.bannerDesc, { color: colorSet.text }]} numberOfLines={2}>
                {announcement.content}
              </Text>
            </View>
            {announcement.dismissible && (
              <Pressable onPress={() => handleDismiss(announcement.id)} hitSlop={8}>
                <FontAwesome name="times" size={14} color={colorSet.text} />
              </Pressable>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
    marginTop: 4,
  },
  updateBanner: {
    backgroundColor: Colors.warning.background,
    borderColor: Colors.warning.border,
  },
  bannerContent: {
    flex: 1,
    marginLeft: 8,
    backgroundColor: 'transparent',
  },
  bannerText: {
    fontSize: 13,
    fontWeight: '500',
  },
  bannerTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
  },
  bannerDesc: {
    fontSize: 12,
    opacity: 0.85,
  },
});
