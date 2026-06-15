import { StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useState, useCallback } from 'react';
import { View } from '@/components/Themed';
import NewsCarousel from '@/components/news/NewsCarousel';
import NewsCategories from '@/components/news/NewsCategories';
import HotNewsList from '@/components/news/HotNewsList';
import UpdateBanner from '@/components/UpdateBanner';
import OfflineIndicator from '@/components/OfflineIndicator';
import { useAppConfig } from '@/src/context/AppConfigContext';
import { useToast } from '@/components/Toast';
import { VERSION_CHECK_INTERVALS } from '@/src/services/config';

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const { checkVersion, isOffline, isFromCache } = useAppConfig();
  const { showToast } = useToast();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await checkVersion(VERSION_CHECK_INTERVALS.PULL_REFRESH);
      if (!isOffline && !isFromCache) {
        showToast('内容已是最新', 'info');
      }
    } catch {
      showToast('刷新失败，请检查网络', 'error');
    } finally {
      setRefreshing(false);
    }
  }, [checkVersion, isOffline, isFromCache, showToast]);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <OfflineIndicator />
      <UpdateBanner />
      <NewsCarousel />
      <NewsCategories />
      <HotNewsList />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
});
