/**
 * 主题上下文 - 管理全局主题状态
 */

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, themes, defaultTheme } from './themes';

interface ThemeContextType {
  theme: Theme;
  themeId: string;
  setTheme: (themeId: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // 从 localStorage 读取保存的主题，或使用默认主题
  const [themeId, setThemeId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('diary-theme');
      return saved || defaultTheme.id;
    }
    return defaultTheme.id;
  });

  const [theme, setTheme] = useState<Theme>(() => themes[themeId] || defaultTheme);

  // 切换主题
  const handleSetTheme = (newThemeId: string) => {
    setThemeId(newThemeId);
    setTheme(themes[newThemeId] || defaultTheme);
    // 保存到 localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('diary-theme', newThemeId);
    }
  };

  // 应用主题样式到 root
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;

      // 设置 CSS 变量
      root.style.setProperty('--color-primary', theme.colors.primary);
      root.style.setProperty('--color-secondary', theme.colors.secondary);
      root.style.setProperty('--color-accent', theme.colors.accent);
      root.style.setProperty('--color-background', theme.colors.background);
      root.style.setProperty('--color-surface', theme.colors.surface);
      root.style.setProperty('--color-text-primary', theme.colors.text.primary);
      root.style.setProperty('--color-text-secondary', theme.colors.text.secondary);
      root.style.setProperty('--color-text-muted', theme.colors.text.muted);
      root.style.setProperty('--color-border', theme.colors.border);
      root.style.setProperty('--color-shadow', theme.colors.shadow);

      root.style.setProperty('--border-radius', theme.styles.borderRadius);
      root.style.setProperty('--border-width', theme.styles.borderWidth);
      root.style.setProperty('--animation-duration', theme.animation.duration);
      root.style.setProperty('--animation-easing', theme.animation.easing);
      root.style.setProperty('--hover-scale', theme.animation.hoverScale);
      root.style.setProperty('--press-scale', theme.animation.pressScale);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeId, setTheme: handleSetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 使用主题的 hook
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
