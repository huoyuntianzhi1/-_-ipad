/**
 * 可爱卡片组件 - 柔软舒适的卡片容器
 */

import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../../lib/ThemeContext';
import { cn } from '../../lib/utils';

export interface CuteCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export default function CuteCard({
  children,
  className,
  hover = true,
  onClick,
}: CuteCardProps) {
  const { theme } = useTheme();

  const cardContent = (
    <motion.div
      whileHover={hover ? { scale: parseFloat(theme.animation.hoverScale) } : undefined}
      transition={{
        duration: parseFloat(theme.animation.duration) / 1000,
        ease: theme.animation.easing,
      }}
      className={cn('rounded-2xl p-6', onClick && 'cursor-pointer', className)}
      style={{
        backgroundColor: theme.styles.cardStyle.bg,
        border: `${theme.styles.borderWidth} solid ${theme.styles.cardStyle.border}`,
        boxShadow: theme.styles.cardStyle.shadow,
        borderRadius: theme.styles.borderRadius,
      }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );

  return cardContent;
}
