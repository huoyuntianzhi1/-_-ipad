/**
 * 可爱输入框组件 - 温柔的文本输入
 */

import React, { forwardRef, useState } from 'react';
import { motion } from 'motion/react';
import { useTheme } from '../../lib/ThemeContext';
import { cn } from '../../lib/utils';

export interface CuteInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const CuteInput = forwardRef<HTMLInputElement, CuteInputProps>(
  ({ label, error, icon, className, type = 'text', ...props }, ref) => {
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

        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              {icon}
            </div>
          )}

          <motion.input
            ref={ref}
            type={type}
            className={cn(
              'w-full px-4 py-3 rounded-xl transition-all duration-200 outline-none',
              'placeholder:text-muted-foreground',
              icon && 'pl-10',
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
        </div>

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

CuteInput.displayName = 'CuteInput';

export default CuteInput;
