import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Colors from '@/constants/Colors';

// ── Types ──────────────────────────────────────────────────
export type ThemeMode = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

interface ThemeContextValue {
  /** 用户设置的模式 */
  themeMode: ThemeMode;
  /** 解析后的实际主题（唯一真相源） */
  resolvedTheme: ResolvedTheme;
  /** 当前主题对应的颜色 token */
  colors: typeof Colors.light;
  /** 切换主题模式（同时持久化） */
  setThemeMode: (mode: ThemeMode) => void;
}

// ── Context ────────────────────────────────────────────────
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const STORAGE_KEY = '@theme_mode';

/**
 * 主题优先级 Contract:
 *   用户设置 (ThemeMode) > 系统主题 (Appearance) > 默认值 (light)
 *
 * - mode='light' → 强制 light，忽略系统
 * - mode='dark'  → 强制 dark，忽略系统
 * - mode='system' → 跟随系统 useColorScheme()，null 时默认 light
 */
function resolveTheme(mode: ThemeMode, systemScheme: ResolvedTheme | null): ResolvedTheme {
  if (mode === 'light') return 'light';
  if (mode === 'dark') return 'dark';
  // mode === 'system'
  return systemScheme ?? 'light';
}

// ── Provider ───────────────────────────────────────────────
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useRNColorScheme() as ResolvedTheme | null;
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');
  const [hydrated, setHydrated] = useState(false);

  // 启动时从 AsyncStorage 读取上次设置
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((stored) => {
      if (stored === 'system' || stored === 'light' || stored === 'dark') {
        setThemeModeState(stored);
      }
      setHydrated(true);
    });
  }, []);

  const resolvedTheme = resolveTheme(themeMode, systemScheme);
  const colors = Colors[resolvedTheme];

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    AsyncStorage.setItem(STORAGE_KEY, mode);
  }, []);

  // 未完成 hydrate 前使用默认值，避免闪烁
  if (!hydrated) {
    const fallback = resolveTheme('system', systemScheme);
    return (
      <ThemeContext.Provider
        value={{
          themeMode: 'system',
          resolvedTheme: fallback,
          colors: Colors[fallback],
          setThemeMode: () => {},
        }}
      >
        {children}
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={{ themeMode, resolvedTheme, colors, setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
