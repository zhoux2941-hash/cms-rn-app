import React, { useEffect } from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Text, View } from '@/components/Themed';
import { FontAwesome } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, runOnJS } from 'react-native-reanimated';
import { useVersionContext } from '@/src/context/VersionContext';

const BANNER_HEIGHT = 56;

export default function UpdateBanner() {
  const {
    hasUpdate,
    announcement,
    latestSchemaVersion,
    bannerDismissedForVersion,
    dismissBanner,
    refreshContent,
  } = useVersionContext();

  const showBanner = hasUpdate && bannerDismissedForVersion !== latestSchemaVersion;
  const translateY = useSharedValue(-BANNER_HEIGHT);

  useEffect(() => {
    translateY.value = withTiming(showBanner ? 0 : -BANNER_HEIGHT, { duration: 300 });
  }, [showBanner, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const handleDismiss = () => {
    translateY.value = withTiming(-BANNER_HEIGHT, { duration: 250 }, () => {
      runOnJS(dismissBanner)();
    });
  };

  if (!hasUpdate && translateY.value === -BANNER_HEIGHT) {
    return null;
  }

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <View style={styles.content}>
        <FontAwesome name="info-circle" size={16} color="#fff" style={styles.icon} />
        <Text style={styles.message} numberOfLines={1}>
          {announcement || '有新内容可用，建议刷新'}
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable style={styles.refreshBtn} onPress={refreshContent}>
          <Text style={styles.refreshText}>刷新</Text>
        </Pressable>
        <Pressable style={styles.closeBtn} onPress={handleDismiss} hitSlop={8}>
          <FontAwesome name="close" size={14} color="#fff" />
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: BANNER_HEIGHT,
    backgroundColor: '#2f95dc',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  icon: {
    marginRight: 8,
  },
  message: {
    color: '#fff',
    fontSize: 14,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    gap: 12,
  },
  refreshBtn: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  refreshText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  closeBtn: {
    padding: 4,
  },
});
