/**
 * 主题切换器 - 让用户选择喜欢的可爱风格
 */

import { useTheme } from '../lib/ThemeContext';
import { themeList } from '../lib/themes';
import { Palette, Sparkles, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function ThemeSwitcher() {
  const { theme, themeId, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  console.log('ThemeSwitcher rendered, theme:', theme.name, 'isOpen:', isOpen);

  // 点击外部关闭
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleThemeChange = (newThemeId: string) => {
    console.log('Changing theme to:', newThemeId);
    setTheme(newThemeId);
    setIsOpen(false);
  };

  const toggleOpen = () => {
    console.log('Toggling theme switcher, current:', isOpen);
    setIsOpen(!isOpen);
  };

  return (
    <div style={{ position: 'relative' }} ref={dropdownRef}>
      {/* 触发按钮 */}
      <button
        onClick={toggleOpen}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '8px 16px',
          borderRadius: '20px',
          background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
          border: `2px solid ${theme.colors.border}`,
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 500,
          color: theme.colors.text.primary,
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        }}
      >
        <Palette style={{ width: 20, height: 20 }} />
        <span>{theme.name}</span>
        <Sparkles style={{ width: 16, height: 16, color: theme.colors.accent }} />
      </button>

      {/* 主题选项面板 */}
      {isOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            right: 0,
            marginTop: '8px',
            zIndex: 1000,
            backgroundColor: theme.colors.surface,
            border: `2px solid ${theme.colors.border}`,
            borderRadius: '16px',
            padding: '12px',
            minWidth: '280px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          }}
        >
          <h3 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px', color: theme.colors.text.primary }}>
            选择你的风格 ✨
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {themeList.map((t) => {
              const isActive = t.id === themeId;

              return (
                <button
                  key={t.id}
                  onClick={() => handleThemeChange(t.id)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '12px',
                    borderRadius: '12px',
                    border: `2px solid ${isActive ? t.colors.primary : 'transparent'}`,
                    backgroundColor: isActive ? t.colors.background : 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.02)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {/* 色板 */}
                  <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: t.colors.primary,
                      }}
                    />
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: t.colors.secondary,
                      }}
                    />
                    <div
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: t.colors.accent,
                      }}
                    />
                  </div>

                  {/* 主题信息 */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '14px', fontWeight: 500, color: t.colors.text.primary }}>
                      {t.name}
                    </div>
                    <div style={{ fontSize: '12px', color: t.colors.text.secondary }}>
                      {t.description}
                    </div>
                  </div>

                  {/* 选中指示器 */}
                  {isActive && (
                    <div
                      style={{
                        flexShrink: 0,
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        backgroundColor: t.colors.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Check style={{ width: 16, height: 16, color: 'white' }} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* 装饰元素 */}
          <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${theme.colors.border}` }}>
            <p style={{ fontSize: '12px', textAlign: 'center', color: theme.colors.text.muted }}>
              每天换一种心情~ 🎀
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
