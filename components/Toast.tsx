import React, { createContext, useContext, useRef, useCallback } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import Colors from '@/constants/Colors';

// ─── 类型 ────────────────────────────────────────────────

type ToastType = 'success' | 'error' | 'info';

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
}

// ─── Context ─────────────────────────────────────────────

const ToastContext = createContext<ToastContextValue | null>(null);

// ─── 颜色映射 ─────────────────────────────────────────────

const TOAST_COLORS: Record<ToastType, { bg: string; text: string }> = {
  success: { bg: Colors.success.background, text: Colors.success.text },
  error: { bg: Colors.danger.background, text: Colors.danger.text },
  info: { bg: Colors.info.background, text: Colors.info.text },
};

// ─── Provider ─────────────────────────────────────────────

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(60)).current;
  const messageRef = useRef('');
  const typeRef = useRef<ToastType>('info');
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const textRef = useRef<Text>(null);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info', duration: number = 2000) => {
      messageRef.current = message;
      typeRef.current = type;

      // 强制更新文字（因为我们在 Animated.View 中直接渲染）
      if (textRef.current) {
        textRef.current.setNativeProps({ text: message });
      }

      if (timerRef.current) clearTimeout(timerRef.current);

      // 进入动画
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true, tension: 80 }),
      ]).start();

      // 自动消失
      timerRef.current = setTimeout(() => {
        Animated.parallel([
          Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
          Animated.timing(translateY, { toValue: 60, duration: 200, useNativeDriver: true }),
        ]).start();
      }, duration);
    },
    [opacity, translateY],
  );

  const colors = TOAST_COLORS[typeRef.current];

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Animated.View
        style={[
          styles.toast,
          { backgroundColor: colors.bg, opacity, transform: [{ translateY }] },
        ]}
        pointerEvents="none"
      >
        <Text
          ref={textRef}
          style={[styles.toastText, { color: colors.text }]}
          numberOfLines={2}
        >
          {messageRef.current}
        </Text>
      </Animated.View>
    </ToastContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

// ─── 样式 ─────────────────────────────────────────────────

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 9999,
  },
  toastText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});
