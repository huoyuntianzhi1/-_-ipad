/**
 * 可爱按钮组件 - 支持多种主题风格
 */

import React from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../../lib/ThemeContext';
import { cn } from '../../lib/utils';
import { Loader2 } from 'lucide-react';

export interface CuteButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function CuteButton({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  children,
  className,
  type = 'button',
  onClick,
}: CuteButtonProps) {
  const { theme } = useTheme();

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return {
          background: theme.colors.secondary,
          border: theme.colors.border,
          color: theme.colors.text.primary,
          shadow: 'none',
        };
      case 'outline':
        return {
          background: 'transparent',
          border: theme.colors.primary,
          color: theme.colors.primary,
          shadow: 'none',
        };
      case 'ghost':
        return {
          background: 'transparent',
          border: 'transparent',
          color: theme.colors.text.primary,
          shadow: 'none',
        };
      default:
        return {
          background: theme.styles.buttonStyle.bg,
          border: theme.styles.buttonStyle.border,
          color: theme.colors.text.primary,
          shadow: theme.styles.buttonStyle.shadow,
        };
    }
  };

  const variantStyles = getVariantStyles();

  return (
    <motion.button
      type={type}
      whileHover={{ scale: parseFloat(theme.animation.hoverScale) }}
      whileTap={{ scale: parseFloat(theme.animation.pressScale) }}
      transition={{
        duration: parseFloat(theme.animation.duration) / 1000,
        ease: theme.animation.easing,
      }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
        sizeStyles[size],
        className
      )}
      style={{
        background: variantStyles.background,
        border: `${theme.styles.borderWidth} solid ${variantStyles.border}`,
        color: variantStyles.color,
        boxShadow: variantStyles.shadow,
        borderRadius: theme.styles.borderRadius,
      }}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : icon ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}
      {children}
    </motion.button>
  );
}
