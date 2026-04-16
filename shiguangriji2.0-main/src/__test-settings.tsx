/**
 * 测试 Settings 组件是否能正常工作
 */
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from './lib/ThemeContext';
import Settings, { SettingsTrigger } from './components/Settings';

// 测试渲染
const testDiv = document.createElement('div');
testDiv.id = 'test-settings';
document.body.appendChild(testDiv);

const root = createRoot(testDiv);

// 渲染测试按钮
root.render(
  <ThemeProvider>
    <div style={{ padding: '20px' }}>
      <h2>Settings 组件测试</h2>
      <SettingsTrigger onClick={() => alert('SettingsTrigger clicked!')} />
      <hr />
      <button onClick={() => {
        const modal = document.createElement('div');
        document.body.appendChild(modal);
        createRoot(modal).render(
          <ThemeProvider>
            <Settings onClose={() => document.body.removeChild(modal)} />
          </ThemeProvider>
        );
      }}>
        打开设置面板
      </button>
    </div>
  </ThemeProvider>
);

console.log('✅ Settings 组件测试页面已加载');
