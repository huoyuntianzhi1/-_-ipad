/**
 * 可爱装饰组件 - 增加可爱感的装饰元素
 */

import { motion } from 'motion/react';
import { useTheme } from '../../lib/ThemeContext';

/**
 * 可爱的星星装饰
 */
export function CuteStar({ className = '', size = 24 }: { className?: string; size?: number }) {
  const { theme } = useTheme();

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={theme.colors.accent}
      className={className}
      animate={{ rotate: [0, 10, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </motion.svg>
  );
}

/**
 * 可爱的心形装饰
 */
export function CuteHeart({ className = '', size = 24 }: { className?: string; size?: number }) {
  const { theme } = useTheme();

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={theme.colors.primary}
      className={className}
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </motion.svg>
  );
}

/**
 * 可爱的云朵装饰
 */
export function CuteCloud({ className = '', size = 48 }: { className?: string; size?: number }) {
  const { theme } = useTheme();

  return (
    <motion.svg
      width={size}
      height={size / 2}
      viewBox="0 0 24 12"
      fill={theme.colors.surface}
      stroke={theme.colors.border}
      strokeWidth="1"
      className={className}
      animate={{ x: [0, 10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M17.5 8c0-2.5-2-4.5-4.5-4.5S9 5 9 7.5C7 8 5.5 9.5 5.5 11.5h13c0-2-1.5-3.5-3.5-3.5z" />
    </motion.svg>
  );
}

/**
 * 可爱的闪烁点装饰
 */
export function CuteSparkle({ className = '', size = 20 }: { className?: string; size?: number }) {
  const { theme } = useTheme();

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={theme.colors.accent}
      strokeWidth="2"
      className={className}
      animate={{ opacity: [0.5, 1, 0.5], scale: [0.8, 1, 0.8] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M12 2v4m0 12v4M2 12h4m12 0h4m-2.93-6.07l-2.83 2.83m-5.66 5.66l-2.83 2.83m14.14 0l-2.83-2.83m-5.66-5.66l-2.83-2.83" />
    </motion.svg>
  );
}

/**
 * 装饰性背景气泡
 */
export function CuteBubble({ delay = 0 }: { delay?: number }) {
  const { theme } = useTheme();

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        background: `linear-gradient(135deg, ${theme.colors.primary}40 0%, ${theme.colors.secondary}40 100%)`,
        border: `2px solid ${theme.colors.border}`,
      }}
      animate={{
        y: [0, -30, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        delay,
        ease: 'easeInOut',
      }}
    />
  );
}

/**
 * 角落装饰
 */
export function CornerDecoration({ position = 'top-right' }: { position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  const { theme } = useTheme();
  const positionStyles = {
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-right': 'bottom-0 right-0',
  };

  return (
    <div className={`absolute ${positionStyles[position]} pointer-events-none`}>
      <motion.svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        stroke={theme.colors.border}
        strokeWidth="2"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.6, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <circle cx="30" cy="30" r="20" strokeDasharray="4 4" />
        <CuteStar size={16} className="absolute top-2 right-2" />
      </motion.svg>
    </div>
  );
}
