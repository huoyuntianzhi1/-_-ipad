import React, { useState, useEffect, useRef } from 'react';
import { Mood, Weather, DiaryEntry } from '../types';
import { saveDiary, getDiary } from '../lib/db';
import { format } from 'date-fns';
import { ImagePlus, Smile, Meh, Frown, Sun, Cloud, CloudRain, Snowflake, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../lib/ThemeContext';
import CuteButton from './ui/CuteButton';
import CuteTextarea from './ui/CuteTextarea';
import CuteCard from './ui/CuteCard';
import { motion } from 'motion/react';

export default function DiaryForm({ onSaved }: { onSaved: () => void }) {
  const { theme } = useTheme();
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [mood, setMood] = useState<Mood>('happy');
  const [weather, setWeather] = useState<Weather>('sunny');
  const [event, setEvent] = useState('');
  const [imageUrl, setImageUrl] = useState<string | undefined>();
  const [isSaving, setIsSaving] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const emojiPickerRef = useRef<HTMLDivElement>(null);

  // 常用emoji表情
  const emojiCategories = [
    { name: '表情', emojis: ['😊', '😂', '🥰', '😍', '🤗', '😜', '🤔', '😴', '🥳', '😎', '🤩', '😇', '🙃', '😋', '🤭', '😌', '😪', '😵', '🤯', '🥺'] },
    { name: '爱心', emojis: ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💞', '🩷', '❤️‍🔥', '🧡', '💛', '💚', '💙', '💜', '🤍', '🖤'] },
    { name: '活动', emojis: ['🎉', '🎊', '🎈', '🎁', '🎂', '🍰', '☕', '🍕', '🍜', '🍱', '🥤', '🧋', '🎮', '🎨', '📚', '✏️', '💻', '🎬', '🎵', '🎧'] },
    { name: '自然', emojis: ['☀️', '🌙', '⭐', '🌈', '🌸', '🌺', '🌻', '🌷', '🍀', '🌿', '🌲', '🍁', '❄️', '🌊', '🔥', '💧', '☁️', '⚡', '🌎', '✨'] },
    { name: '动物', emojis: ['🐱', '🐶', '🐰', '🐻', '🐼', '🐨', '🦊', '🐱‍👤', '🐱‍💻', '🐱‍🏍', '🐱‍🐉', '🐱‍👓', '🦄', '🐝', '🦋', '🐞', '🐢', '🐳', '🐬', '🦋'] },
    { name: '手势', emojis: ['👍', '👎', '👏', '🙏', '🤝', '💪', '🤞', '✌️', '🤟', '👌', '🤙', '💅', '👋', '🖐️', '✋', '🤚', '👆', '👇', '☝️', '👈'] },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const insertEmoji = (emoji: string) => {
    setEvent(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  const toggleEmojiPicker = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  // 点击外部关闭emoji选择器
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;

      // 如果点击的是emoji面板内的元素，不关闭
      if (emojiPickerRef.current && emojiPickerRef.current.contains(event.target as Node)) {
        return;
      }

      // 如果点击的是emoji按钮本身，不关闭（让按钮的toggle逻辑处理）
      const isEmojiButton = target.closest('[data-emoji-button]');
      if (isEmojiButton) {
        return;
      }

      // 点击外部时关闭
      setShowEmojiPicker(false);
    };

    if (showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEmojiPicker]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!event.trim()) return;

    setIsSaving(true);
    try {
      // 为每篇日记生成唯一的 ID（使用时间戳）
      const uniqueId = `${date}_${Date.now()}`;

      const entry: DiaryEntry = {
        id: uniqueId,  // 使用唯一 ID 而不是 date
        date,
        mood,
        weather,
        event,
        imageUrl,
        infographicUrl: undefined,  // 新日记不保留旧的插图
        createdAt: Date.now(),
      };
      await saveDiary(entry);
      onSaved();
      if (date === format(new Date(), 'yyyy-MM-dd')) {
        setEvent('');
        setImageUrl(undefined);
      }
    } catch (error) {
      console.error('Failed to save diary:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <CuteCard className="relative overflow-hidden">
      {/* 装饰元素 */}
      <div className="absolute top-4 right-4 opacity-40">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Smile className="w-8 h-8" style={{ color: theme.colors.secondary }} />
        </motion.div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 标题和日期 */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold" style={{ color: theme.colors.text.primary }}>
            写日记 📝
          </h2>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ backgroundColor: theme.colors.background }}>
            <Calendar className="w-4 h-4" style={{ color: theme.colors.text.secondary }} />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent text-sm outline-none cursor-pointer"
              style={{ color: theme.colors.text.primary }}
              required
            />
          </div>
        </div>

        <div className="space-y-5">
          {/* 心情选择 */}
          <div>
            <label className="block text-sm font-medium mb-3" style={{ color: theme.colors.text.primary }}>
              今天心情如何？ 💭
            </label>
            <div className="flex gap-3">
              {[
                { value: 'happy', icon: Smile, label: '开心', emoji: '😊' },
                { value: 'neutral', icon: Meh, label: '一般', emoji: '😐' },
                { value: 'sad', icon: Frown, label: '不好', emoji: '😢' },
              ].map((m) => {
                const isSelected = mood === m.value;
                return (
                  <motion.button
                    key={m.value}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setMood(m.value as Mood)}
                    className="flex-1 flex flex-col items-center justify-center py-4 rounded-xl border-2"
                    style={{
                      backgroundColor: isSelected ? theme.colors.background : theme.colors.surface,
                      borderColor: isSelected ? theme.colors.primary : theme.colors.border,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span className="text-3xl mb-1">{m.emoji}</span>
                    <span className="text-xs font-medium" style={{ color: theme.colors.text.primary }}>
                      {m.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 天气选择 */}
          <div>
            <label className="block text-sm font-medium mb-3" style={{ color: theme.colors.text.primary }}>
              天气 🌤️
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { value: 'sunny', icon: Sun, label: '晴天', emoji: '☀️' },
                { value: 'cloudy', icon: Cloud, label: '多云', emoji: '⛅' },
                { value: 'rainy', icon: CloudRain, label: '雨天', emoji: '🌧️' },
                { value: 'snowy', icon: Snowflake, label: '雪天', emoji: '❄️' },
              ].map((w) => {
                const isSelected = weather === w.value;
                return (
                  <motion.button
                    key={w.value}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setWeather(w.value as Weather)}
                    className="flex flex-col items-center justify-center py-3 rounded-xl border transition-all"
                    style={{
                      backgroundColor: isSelected ? theme.colors.background : theme.colors.surface,
                      borderColor: isSelected ? theme.colors.accent : theme.colors.border,
                    }}
                  >
                    <span className="text-2xl mb-1">{w.emoji}</span>
                    <span className="text-xs font-medium" style={{ color: theme.colors.text.primary }}>
                      {w.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 日记内容 */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium" style={{ color: theme.colors.text.primary }}>
                今天发生了什么？ ✨
              </label>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={toggleEmojiPicker}
                data-emoji-button
                className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5"
                style={{
                  backgroundColor: showEmojiPicker ? theme.colors.primary : theme.colors.surface,
                  color: showEmojiPicker ? 'white' : theme.colors.text.primary,
                }}
              >
                <span className="text-base">😊</span>
                <span>表情</span>
              </motion.button>
            </div>

            {/* Emoji 选择器 */}
            {showEmojiPicker && (
              <motion.div
                ref={emojiPickerRef}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 p-4 rounded-xl border-2"
                style={{
                  backgroundColor: theme.colors.background,
                  borderColor: theme.colors.border,
                }}
              >
                <div className="space-y-3 max-h-64 overflow-y-auto custom-scrollbar">
                  {emojiCategories.map((category) => (
                    <div key={category.name}>
                      <div className="text-xs font-medium mb-2" style={{ color: theme.colors.text.secondary }}>
                        {category.name}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {category.emojis.map((emoji, index) => (
                          <motion.button
                            key={index}
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            onClick={() => insertEmoji(emoji)}
                            className="w-8 h-8 flex items-center justify-center text-xl rounded-lg hover:bg-black/5 transition-colors"
                            title={emoji}
                          >
                            {emoji}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <CuteTextarea
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              placeholder="亲爱的日记，今天..."
              minHeight="180px"
              required
              label=""
            />
          </div>

          {/* 照片上传 */}
          <div>
            <label className="block text-sm font-medium mb-3" style={{ color: theme.colors.text.primary }}>
              照片（可选） 📷
            </label>
            <div className="flex items-center gap-4">
              <motion.label
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center w-20 h-20 border-2 border-dashed rounded-2xl cursor-pointer transition-all"
                style={{
                  borderColor: theme.colors.border,
                  backgroundColor: theme.colors.background,
                }}
              >
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                <ImagePlus className="w-8 h-8" style={{ color: theme.colors.text.muted }} />
              </motion.label>
              {imageUrl && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="relative w-20 h-20 rounded-2xl overflow-hidden border-2"
                  style={{ borderColor: theme.colors.border }}
                >
                  <img src={imageUrl} alt="Uploaded" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setImageUrl(undefined)}
                    className="absolute top-1 right-1 rounded-full p-1 hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${theme.colors.text.primary}80` }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 6 6 18" />
                      <path d="m6 6 12 12" />
                    </svg>
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        {/* 提交按钮 */}
        <CuteButton
          type="submit"
          disabled={isSaving || !event.trim()}
          loading={isSaving}
          className="w-full text-lg py-4"
        >
          {isSaving ? '保存中... 💾' : '保存日记 💕'}
        </CuteButton>
      </form>
    </CuteCard>
  );
}
