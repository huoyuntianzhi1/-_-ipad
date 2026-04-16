/**
 * 可爱文本域组件 - 用于写日记的温柔文本框
 */

import React, { forwardRef, useState } from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../../lib/ThemeContext';
import { cn } from '../../lib/utils';

export interface CuteTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  minHeight?: string;
}

const CuteTextarea = forwardRef<HTMLTextAreaElement, CuteTextareaProps>(
  ({ label, error, minHeight = '200px', className, ...props }, ref) => {
    const { theme } = useTheme();
    const [focused, setFocused] = useState(false);

    return (
      <div className="w-full">
        {label && (
          <label
            className="block text-sm font-medium mb-2"
            style={{ color: theme.colors.text.primary }}
          >
            {label}
          </label>
        )}

        <motion.textarea
          ref={ref}
          className={cn(
            'w-full px-4 py-3 rounded-xl transition-all duration-200 outline-none resize-none',
            'placeholder:text-muted-foreground',
            error && 'border-red-400',
            className
          )}
          style={{
            backgroundColor: theme.styles.inputStyle.bg,
            border: `${focused ? '3px' : theme.styles.borderWidth} solid ${
              error ? '#ef4444' : focused ? theme.styles.inputStyle.focusBorder : theme.styles.inputStyle.border
            }`,
            color: theme.colors.text.primary,
            boxShadow: focused ? theme.styles.inputStyle.shadow : 'none',
            borderRadius: theme.styles.borderRadius,
            minHeight,
          }}
          onFocus={(e) => {
            setFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            props.onBlur?.(e);
          }}
          {...props}
        />

        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1.5 text-sm text-red-500"
          >
            {error}
          </motion.p>
        )}
      </div>
    );
  }
);

CuteTextarea.displayName = 'CuteTextarea';

export default CuteTextarea;
