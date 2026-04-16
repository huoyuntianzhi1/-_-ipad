// 在浏览器控制台粘贴并运行此脚本来诊断问题

console.log('=== 时光日记设置组件诊断 ===\n');

// 1. 检查页面上有多少个按钮
const buttons = document.querySelectorAll('button');
console.log('1. 页面上的按钮数量:', buttons.length);

// 2. 检查是否有包含 Settings 的元素
const settingsElements = document.querySelectorAll('[class*="setting"], [class*="Setting"], [aria-label*="setting"], [aria-label*="Setting"]');
console.log('2. 包含 "setting" 的元素:', settingsElements.length);

// 3. 检查头部区域的元素
const header = document.querySelector('header');
if (header) {
  const headerButtons = header.querySelectorAll('button');
  console.log('3. 头部区域的按钮数量:', headerButtons.length);
  console.log('   头部按钮的 HTML:');
  headerButtons.forEach((btn, i) => {
    console.log(`   按钮 ${i + 1}:`, btn.innerHTML.substring(0, 100));
  });
}

// 4. 检查所有 SVG 图标
const svgs = document.querySelectorAll('svg');
console.log('\n4. 页面上的 SVG 图标数量:', svgs.length);
console.log('   SVG 图标列表:');
svgs.forEach((svg, i) => {
  const viewBox = svg.getAttribute('viewBox') || '';
  const path = svg.querySelector('path')?.getAttribute('d')?.substring(0, 30) || '';
  console.log(`   SVG ${i + 1}: viewBox="${viewBox}" path="${path}..."`);
});

// 5. 检查是否有齿轮图标的路径
const gearPath = svgs.forEach(svg => {
  const path = svg.querySelector('path');
  if (path) {
    const d = path.getAttribute('d');
    // 齿轮图标通常包含这些路径特征
    if (d && (d.includes('M12') || d.includes('circle'))) {
      console.log('   可能是齿轮图标:', d.substring(0, 50));
    }
  }
});

// 6. 检查 React 组件是否挂载
console.log('\n5. React DevTools 检查:');
console.log('   如果安装了 React DevTools，检查组件树中是否有 SettingsTrigger');

// 7. 检查控制台错误
console.log('\n6. 如果控制台有红色错误，请复制错误信息');

console.log('\n=== 诊断完成 ===');
