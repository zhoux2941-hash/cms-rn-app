import { useTheme } from '@/context/ThemeContext';

/**
 * 返回解析后的主题（light | dark）。
 * 优先级：用户设置 > 系统主题 > 默认 light。
 * 这是业务组件获取当前主题的唯一入口。
 */
export function useColorScheme() {
  const { resolvedTheme } = useTheme();
  return resolvedTheme;
}
