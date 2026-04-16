/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ThemeProvider, useTheme } from './lib/ThemeContext';
import DiaryForm from './components/DiaryForm';
import Album from './components/Album';
import ThemeSwitcher from './components/ThemeSwitcher';
import Settings, { SettingsTrigger } from './components/Settings';
import { Book, Image as ImageIcon } from 'lucide-react';
import { cn } from './lib/utils';
import { motion } from 'motion/react';

function AppContent() {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'write' | 'album'>('write');
  const [showSettings, setShowSettings] = useState(false);

  console.log('AppContent rendered, activeTab:', activeTab, 'showSettings:', showSettings);

  return (
    <div
      className="min-h-screen font-sans"
      style={{ backgroundColor: theme.colors.background, color: theme.colors.text.primary }}
    >
      {/* 背景装饰 - 简化版 */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: -1 }}>
        <div style={{ position: 'absolute', top: 80, left: 40, opacity: 0.2 }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill={theme.colors.primary}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>
      </div>

      {/* 头部 */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backgroundColor: theme.colors.surface,
          borderBottom: `1px solid ${theme.colors.border}`,
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
              }}
            >
              <Book style={{ width: 24, height: 24, color: theme.colors.text.primary }} />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: theme.colors.text.primary }}>
                时光日记
              </h1>
              <p className="text-xs" style={{ color: theme.colors.text.muted }}>
                记录美好时光 ✨
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4" style={{ position: 'relative', zIndex: 101 }}>
            {/* 主题切换器 */}
            <ThemeSwitcher />

            {/* API 设置按钮 */}
            <SettingsTrigger onClick={() => setShowSettings(true)} />

            {/* 导航标签 */}
            <nav
              className="flex gap-2 p-2"
              style={{ backgroundColor: theme.colors.background, borderRadius: '16px' }}
            >
              <button
                onClick={() => {
                  console.log('Click write');
                  setActiveTab('write');
                }}
                className="px-4 py-2 text-sm font-medium rounded-xl flex items-center gap-2"
                style={{
                  backgroundColor: activeTab === 'write' ? theme.colors.surface : 'transparent',
                  color: activeTab === 'write' ? theme.colors.accent : theme.colors.text.secondary,
                  border: activeTab === 'write' ? `1px solid ${theme.colors.border}` : '1px solid transparent',
                  cursor: 'pointer',
                }}
              >
                📝 写日记
              </button>
              <button
                onClick={() => {
                  console.log('Click album');
                  setActiveTab('album');
                }}
                className="px-4 py-2 text-sm font-medium rounded-xl flex items-center gap-2"
                style={{
                  backgroundColor: activeTab === 'album' ? theme.colors.surface : 'transparent',
                  color: activeTab === 'album' ? theme.colors.accent : theme.colors.text.secondary,
                  border: activeTab === 'album' ? `1px solid ${theme.colors.border}` : '1px solid transparent',
                  cursor: 'pointer',
                }}
              >
                <ImageIcon style={{ width: 16, height: 16 }} />
                相册集
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'write' ? (
          <div className="max-w-xl mx-auto">
            <DiaryForm onSaved={() => setActiveTab('album')} />
          </div>
        ) : (
          <Album />
        )}
      </main>

      {/* API 设置面板 */}
      {showSettings && (
        <Settings onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
