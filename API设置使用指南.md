# ⚙️ API 设置使用指南

## 📝 功能说明

「时光日记」现在支持在界面中直接配置生图 API，无需修改代码即可更换不同的 API 服务商和模型。

## 🚀 如何使用

### 1. 打开设置面板

在应用右上角找到齿轮图标 ⚙️，点击即可打开设置面板。

### 2. 配置基本信息

#### 必填项：

- **API 地址**：生图 API 的完整 URL
  ```
  示例：https://api.siliconflow.cn/v1/images/generations
  ```

- **API Key**：你的 API 密钥
  ```
  示例：sk-xxxxxxxxxxxxxxxxxxxxxxxx
  ```

- **模型名称**：要使用的生图模型
  ```
  示例：black-forest-labs/FLUX.1-schnell
  ```

### 3. 高级配置（可选）

- **图像尺寸**：选择生成图像的分辨率
  - 512x512 - 快速生成
  - 768x768 - 平衡模式
  - 1024x1024 - 高质量
  - 1024x768 - 横向
  - 768x1024 - 纵向

- **推理步数**：10-50，数值越高质量越好但速度越慢
  - 推荐：28

- **引导系数**：1-20，控制图像与提示词的匹配程度
  - 推荐：7.5

### 4. 快速填充

设置面板提供了常用平台的快速填充按钮：

- **硅基流动**：自动填充硅基流动 API 的配置
- **OpenAI**：自动填充 OpenAI DALL-E 3 的配置

点击后仍需填写 API Key。

### 5. 保存配置

配置完成后点击「保存配置」按钮，设置会保存到浏览器本地存储。

## 🔧 常用 API 服务商配置

### 硅基流动（SiliconFlow）

```json
API 地址: https://api.siliconflow.cn/v1/images/generations
模型: black-forest-labs/FLUX.1-schnell
或: black-forest-labs/FLUX.1-pro
```

获取 API Key：https://cloud.siliconflow.cn/account/ak

### OpenAI

```json
API 地址: https://api.openai.com/v1/images/generations
模型: dall-e-3
或: dall-e-2
```

获取 API Key：https://platform.openai.com/api-keys

### Stability AI

```json
API 地址: https://api.stability.ai/v1/generation/{模型ID}/text-to-image
模型: stable-diffusion-xl-1024-v1-0
```

获取 API Key：https://platform.stability.ai/account/keys

### 其他兼容 OpenAI 格式的 API

只要 API 接口兼容 OpenAI 格式，都可以使用本设置功能。

## ⚠️ 重要提示

### 安全警告

1. **立即更换已暴露的 API Key**
   - 我发现代码中有暴露的 API Key
   - 请立即到对应平台重新生成新的 Key
   - 旧的 Key 应该立即删除

2. **妥善保管 API Key**
   - API Key 存储在浏览器本地
   - 不要分享给他人
   - 定期更换 API Key

3. **费用控制**
   - 部分 API 服务按使用量收费
   - 建议设置费用上限
   - 注意监控使用量

### 数据安全

- 配置保存在浏览器的 localStorage 中
- 清除浏览器数据会丢失配置
- 建议定期导出日记备份

## 🐛 常见问题

### Q: 点击生图按钮后提示"请先配置 API"？

A: 点击右上角齿轮图标，填写 API 地址、API Key 和模型名称，然后保存。

### Q: API 请求失败怎么办？

A: 检查以下几点：
1. API Key 是否正确
2. API 地址是否正确
3. 模型名称是否正确
4. API 账户是否有余额
5. 网络连接是否正常

### Q: 生成的图像质量不好？

A: 尝试调整：
- 提高推理步数（如 35-40）
- 提高图像尺寸（如 1024x1024）
- 调整引导系数（如 8-10）

### Q: 如何恢复默认配置？

A: 在设置面板点击「重置」按钮。

## 🔄 切换不同的 API

想要切换 API 服务商时：

1. 打开设置面板
2. 点击「快速填充」选择对应平台
3. 填写新的 API Key
4. 点击「保存配置」

即可立即生效，无需重启应用。

## 📊 费用对比

| 服务商 | 模型 | 大约费用 |
|--------|------|---------|
| 硅基流动 | FLUX.1-schnell | ¥0.004/张 |
| OpenAI | DALL-E 3 | $0.04/张 |
| OpenAI | DALL-E 2 | $0.02/张 |

*价格仅供参考，以实际为准

## 💡 推荐配置

### 快速测试（低成本）
```json
服务商: 硅基流动
模型: FLUX.1-schnell
尺寸: 512x512
步数: 20
```

### 日常使用（平衡）
```json
服务商: 硅基流动
模型: FLUX.1-schnell
尺寸: 768x768
步数: 28
```

### 高质量生成（最佳效果）
```json
服务商: 硅基流动
模型: FLUX.1-pro
尺寸: 1024x1024
步数: 35
引导系数: 8
```

---

享受你的日记时光！🌸✨
