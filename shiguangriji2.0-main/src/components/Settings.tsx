/**
 * API 设置组件
 * 用于配置生图 API 接口、密钥和模型
 */

import { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Eye, EyeOff, Save, RotateCcw } from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';

// API 配置类型
export interface ApiConfig {
  apiUrl: string;
  apiKey: string;
  model: string;
  imageSize: string;
  numInferenceSteps: number;
  guidanceScale: number;
}

// 默认配置
const DEFAULT_CONFIG: ApiConfig = {
  apiUrl: 'https://api.siliconflow.cn/v1/images/generations',
  apiKey: '',
  model: 'black-forest-labs/FLUX.1-schnell',
  imageSize: '1024x1024',
  numInferenceSteps: 28,
  guidanceScale: 7.5,
};

// LocalStorage 键
const STORAGE_KEY = 'shiguangriji_api_config';

/**
 * 从 localStorage 加载配置
 */
export const loadApiConfig = (): ApiConfig => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    }
  } catch (error) {
    console.error('加载 API 配置失败:', error);
  }
  return DEFAULT_CONFIG;
};

/**
 * 保存配置到 localStorage
 */
export const saveApiConfig = (config: ApiConfig): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('保存 API 配置失败:', error);
  }
};

interface SettingsProps {
  onClose?: () => void;
}

export default function Settings({ onClose }: SettingsProps) {
  const { theme } = useTheme();
  const [config, setConfig] = useState<ApiConfig>(loadApiConfig);
  const [showApiKey, setShowApiKey] = useState(false);
  const [saved, setSaved] = useState(false);

  // 处理保存
  const handleSave = () => {
    saveApiConfig(config);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    onClose?.();
  };

  // 重置为默认配置
  const handleReset = () => {
    if (confirm('确定要重置为默认配置吗？')) {
      setConfig(DEFAULT_CONFIG);
    }
  };

  // 输入框样式
  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: `2px solid ${theme.colors.border}`,
    backgroundColor: theme.colors.surface,
    color: theme.colors.text.primary,
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.2s',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: '600',
    color: theme.colors.text.primary,
  };

  const sectionStyle = {
    marginBottom: '24px',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-6"
        style={{
          backgroundColor: theme.colors.surface,
          maxHeight: 'calc(100vh - 40px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
              }}
            >
              <SettingsIcon style={{ width: 24, height: 24, color: theme.colors.text.primary }} />
            </div>
            <div>
              <h2 className="text-2xl font-bold" style={{ color: theme.colors.text.primary }}>
                API 设置
              </h2>
              <p className="text-sm" style={{ color: theme.colors.text.muted }}>
                配置生图 API 接口
              </p>
            </div>
          </div>
          {saved && (
            <div
              className="px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"
              style={{
                backgroundColor: `${theme.colors.accent}20`,
                color: theme.colors.accent,
              }}
            >
              ✓ 已保存
            </div>
          )}
        </div>

        {/* 基本配置 */}
        <div style={sectionStyle}>
          <h3
            className="text-lg font-semibold mb-4"
            style={{ color: theme.colors.text.primary }}
          >
            🔧 基本配置
          </h3>

          {/* API 地址 */}
          <div className="mb-4">
            <label style={labelStyle}>API 地址 *</label>
            <input
              type="text"
              value={config.apiUrl}
              onChange={(e) => setConfig({ ...config, apiUrl: e.target.value })}
              placeholder="https://api.example.com/v1/images/generations"
              style={inputStyle}
            />
            <p className="text-xs mt-1" style={{ color: theme.colors.text.muted }}>
              API 接口的完整 URL 地址
            </p>
          </div>

          {/* API Key */}
          <div className="mb-4">
            <label style={labelStyle}>API Key *</label>
            <div className="relative">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={config.apiKey}
                onChange={(e) => setConfig({ ...config, apiKey: e.target.value })}
                placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxx"
                style={inputStyle}
              />
              <button
                type="button"
                onClick={() => setShowApiKey(!showApiKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg"
                style={{ color: theme.colors.text.muted }}
              >
                {showApiKey ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <p className="text-xs mt-1" style={{ color: theme.colors.text.muted }}>
              API 密钥，将保存在浏览器本地
            </p>
          </div>

          {/* 模型名称 */}
          <div className="mb-4">
            <label style={labelStyle}>模型名称 *</label>
            <input
              type="text"
              value={config.model}
              onChange={(e) => setConfig({ ...config, model: e.target.value })}
              placeholder="black-forest-labs/FLUX.1-schnell"
              style={inputStyle}
            />
            <p className="text-xs mt-1" style={{ color: theme.colors.text.muted }}>
              使用的生图模型标识符
            </p>
          </div>
        </div>

        {/* 高级配置 */}
        <div style={sectionStyle}>
          <h3
            className="text-lg font-semibold mb-4"
            style={{ color: theme.colors.text.primary }}
          >
            ⚙️ 高级配置
          </h3>

          {/* 图像尺寸 */}
          <div className="mb-4">
            <label style={labelStyle}>图像尺寸</label>
            <select
              value={config.imageSize}
              onChange={(e) => setConfig({ ...config, imageSize: e.target.value })}
              style={inputStyle}
            >
              <option value="512x512">512x512 (快速)</option>
              <option value="768x768">768x768 (平衡)</option>
              <option value="1024x1024">1024x1024 (高质量)</option>
              <option value="1024x768">1024x768 (横向)</option>
              <option value="768x1024">768x1024 (纵向)</option>
            </select>
          </div>

          {/* 推理步数 */}
          <div className="mb-4">
            <label style={labelStyle}>
              推理步数: {config.numInferenceSteps}
            </label>
            <input
              type="range"
              min="10"
              max="50"
              value={config.numInferenceSteps}
              onChange={(e) => setConfig({ ...config, numInferenceSteps: parseInt(e.target.value) })}
              className="w-full"
              style={{ accentColor: theme.colors.primary }}
            />
            <p className="text-xs mt-1" style={{ color: theme.colors.text.muted }}>
              步数越多质量越高，但生成时间更长
            </p>
          </div>

          {/* 引导系数 */}
          <div className="mb-4">
            <label style={labelStyle}>
              引导系数: {config.guidanceScale}
            </label>
            <input
              type="range"
              min="1"
              max="20"
              step="0.5"
              value={config.guidanceScale}
              onChange={(e) => setConfig({ ...config, guidanceScale: parseFloat(e.target.value) })}
              className="w-full"
              style={{ accentColor: theme.colors.primary }}
            />
            <p className="text-xs mt-1" style={{ color: theme.colors.text.muted }}>
              控制图像与提示词的匹配程度
            </p>
          </div>
        </div>

        {/* 常用平台模板 */}
        <div style={sectionStyle}>
          <h3
            className="text-lg font-semibold mb-4"
            style={{ color: theme.colors.text.primary }}
          >
            📋 快速填充
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setConfig({
                ...config,
                apiUrl: 'https://api.siliconflow.cn/v1/images/generations',
                model: 'black-forest-labs/FLUX.1-schnell',
              })}
              className="p-3 rounded-xl text-left"
              style={{
                border: `2px solid ${theme.colors.border}`,
                backgroundColor: 'transparent',
                color: theme.colors.text.primary,
              }}
            >
              <div className="font-medium">硅基流动</div>
              <div className="text-xs" style={{ color: theme.colors.text.muted }}>
                SiliconFlow API
              </div>
            </button>
            <button
              onClick={() => setConfig({
                ...config,
                apiUrl: 'https://api.openai.com/v1/images/generations',
                model: 'dall-e-3',
              })}
              className="p-3 rounded-xl text-left"
              style={{
                border: `2px solid ${theme.colors.border}`,
                backgroundColor: 'transparent',
                color: theme.colors.text.primary,
              }}
            >
              <div className="font-medium">OpenAI</div>
              <div className="text-xs" style={{ color: theme.colors.text.muted }}>
                DALL-E 3
              </div>
            </button>
          </div>
        </div>

        {/* 按钮 */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleReset}
            className="flex-1 py-3 px-6 rounded-xl font-medium flex items-center justify-center gap-2"
            style={{
              border: `2px solid ${theme.colors.border}`,
              backgroundColor: 'transparent',
              color: theme.colors.text.secondary,
            }}
          >
            <RotateCcw size={18} />
            重置
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-3 px-6 rounded-xl font-medium flex items-center justify-center gap-2"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
              color: theme.colors.text.primary,
            }}
          >
            <Save size={18} />
            保存配置
          </button>
        </div>

        {/* 提示 */}
        <div
          className="mt-6 p-4 rounded-xl"
          style={{
            backgroundColor: `${theme.colors.primary}20`,
            border: `1px solid ${theme.colors.primary}`,
          }}
        >
          <p className="text-sm" style={{ color: theme.colors.text.primary }}>
            💡 <strong>提示：</strong>配置将保存在浏览器本地，清除浏览器数据可能会丢失配置。
            建议妥善保管你的 API Key。
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * 触发设置面板的触发器组件
 */
export function SettingsTrigger({ onClick }: { onClick: () => void }) {
  const { theme } = useTheme();

  console.log('SettingsTrigger rendered');

  return (
    <button
      onClick={() => {
        console.log('Settings button clicked!');
        onClick();
      }}
      className="p-2 rounded-xl"
      style={{
        backgroundColor: theme.colors.background,
        border: `1px solid ${theme.colors.border}`,
        color: theme.colors.text.secondary,
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.backgroundColor = theme.colors.surface;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.backgroundColor = theme.colors.background;
      }}
    >
      <SettingsIcon size={20} />
    </button>
  );
}
