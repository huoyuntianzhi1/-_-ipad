/**
 * AI 图像生成服务
 * 使用配置的 API 调用生图模型
 */

import { loadApiConfig, type ApiConfig } from '../components/Settings';

// 进度回调类型
export type GenerationProgress = {
  stage: string;
  progress: number;
  message: string;
};

/**
 * 获取当前 API 配置
 */
function getApiConfig(): ApiConfig {
  return loadApiConfig();
}

/**
 * 使用配置的 API 生成卡通插图
 */
export const generateInfographicImage = async (
  event: string,
  mood: string,
  weather: string,
  onProgress?: (progress: GenerationProgress) => void
): Promise<string> => {
  // 获取 API 配置
  const config = getApiConfig();

  // 检查配置
  if (!config.apiKey || !config.apiUrl || !config.model) {
    throw new Error('请先在设置中配置 API Key、API 地址和模型');
  }

  console.log('🎨 开始调用 API...', { event, mood, weather, model: config.model });
  onProgress?.({ stage: 'init', progress: 10, message: '初始化...' });

  // 构建提示词
  const prompt = `TEXT-FREE PURE ILLUSTRATION: A cute kawaii cartoon scene showing "${event}".

MOOD: ${mood} (${getMoodEmoji(mood)})
WEATHER: ${weather} (${getWeatherEmoji(weather)})

ART STYLE:
- Adorable anime/manga illustration
- Bright pastel colors (pink, baby blue, lavender, mint, peach)
- Cute characters with large expressive sparkling eyes
- Soft rounded shapes, fluffy and chubby designs
- Dreamy, whimsical, magical atmosphere
- Professional kawaii art style

IMPORTANT TECHNICAL REQUIREMENTS:
- NO text, letters, numbers, words, writing, or symbols
- NO speech bubbles or text boxes
- NO signs, labels, or captions
- NO watermarks or signatures
- Purely visual storytelling through expressions and actions
- Show the mood through facial expressions and body language
- Convey weather through visual elements (rain, clouds, sun rays, snowflakes)

The image should be 100% visual art with ZERO textual elements. This is a children's picture book style illustration where emotions are shown through art, not text.`;

  // 负面提示词
  const negativePrompt = `text, letters, numbers, words, writing, signature, watermark, logo, caption, label, sign, speech bubble, text box, font, typography, symbol, characters, alphabet, digits`;

  onProgress?.({ stage: 'request', progress: 20, message: `请求 ${config.model}...` });

  try {
    // 根据不同 API 调整请求格式
    let requestBody: any;

    // 硅基流动 / OpenAI 格式
    if (config.apiUrl.includes('siliconflow') || config.apiUrl.includes('openai')) {
      requestBody = {
        model: config.model,
        prompt: prompt,
        negative_prompt: negativePrompt,
        image_size: config.imageSize,
        num_inference_steps: config.numInferenceSteps,
        guidance_scale: config.guidanceScale,
      };
    } else {
      // 通用格式
      requestBody = {
        model: config.model,
        prompt: prompt,
        negative_prompt: negativePrompt,
        size: config.imageSize,
        steps: config.numInferenceSteps,
        guidance_scale: config.guidanceScale,
      };
    }

    console.log('📤 发送请求到:', config.apiUrl);
    const response = await fetch(config.apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody),
    });

    onProgress?.({ stage: 'waiting', progress: 40, message: 'AI 正在绘制...' });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: response.statusText }));
      console.error('❌ API 错误:', errorData);
      throw new Error(`API 错误 ${response.status}: ${errorData.message || response.statusText}`);
    }

    const data = await response.json();
    console.log('📦 收到响应:', data);

    // 处理不同 API 的响应格式
    let imageUrl: string;

    if (data.images && data.images.length > 0) {
      // 硅基流动格式
      imageUrl = data.images[0].url;
    } else if (data.data && data.data.length > 0) {
      // OpenAI 格式
      imageUrl = data.data[0].url;
    } else {
      throw new Error('API 返回的数据中没有图像');
    }

    console.log('✅ 图像 URL:', imageUrl);

    onProgress?.({ stage: 'downloading', progress: 70, message: '下载图像中...' });

    // 下载图像
    const imgResponse = await fetch(imageUrl);
    if (!imgResponse.ok) {
      throw new Error(`图像下载失败: ${imgResponse.status}`);
    }

    const blob = await imgResponse.blob();
    console.log(`📊 图像大小: ${(blob.size / 1024).toFixed(2)} KB`);

    if (blob.size < 1000) {
      throw new Error('图像文件太小，可能生成失败');
    }

    onProgress?.({ stage: 'converting', progress: 90, message: '转换格式...' });

    // 转换为 base64
    const base64data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Base64 转换失败'));
      reader.readAsDataURL(blob);
    });

    onProgress?.({ stage: 'complete', progress: 100, message: '完成！' });

    console.log('✅ 图像生成成功！');
    return base64data;
  } catch (error) {
    console.error('❌ 生成失败:', error);
    throw error;
  }
};

/**
 * 获取心情表情
 */
function getMoodEmoji(mood: string): string {
  const emojis = {
    happy: '😊',
    neutral: '😐',
    sad: '😢',
  };
  return emojis[mood as keyof typeof emojis] || emojis.neutral;
}

/**
 * 获取天气图标
 */
function getWeatherEmoji(weather: string): string {
  const icons = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    snowy: '❄️',
  };
  return icons[weather as keyof typeof icons] || icons.sunny;
}

/**
 * 直接生成图像 URL（不下载）
 */
export const generateImageUrl = (
  event: string,
  mood: string,
  weather: string
): string => {
  const prompt = `Cute kawaii cartoon: ${event}. Mood: ${getMoodEmoji(mood)}, Weather: ${getWeatherEmoji(weather)}. Style: anime, pastel, cute, no text`;
  return `data:text/plain;charset=utf-8,Prompt: ${encodeURIComponent(prompt)}`;
};
