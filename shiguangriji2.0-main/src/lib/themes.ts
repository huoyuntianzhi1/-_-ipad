/**
 * 可爱风格主题系统
 * 3种主题：Claymorphism、Tactile/Jelly、Memphis
 */

export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: ThemeColors;
  styles: ThemeStyles;
  animation: ThemeAnimation;
}

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: {
    primary: string;
    secondary: string;
    muted: string;
  };
  border: string;
  shadow: string;
}

export interface ThemeStyles {
  borderRadius: string;
  borderWidth: string;
  buttonStyle: {
    bg: string;
    hoverBg: string;
    activeBg: string;
    border: string;
    shadow: string;
    hoverShadow: string;
  };
  cardStyle: {
    bg: string;
    border: string;
    shadow: string;
    hoverShadow: string;
  };
  inputStyle: {
    bg: string;
    border: string;
    focusBorder: string;
    shadow: string;
  };
}

export interface ThemeAnimation {
  duration: string;
  easing: string;
  hoverScale: string;
  pressScale: string;
  bounce: boolean;
}

// 主题定义
export const themes: Record<string, Theme> = {
  claymorphism: {
    id: 'claymorphism',
    name: '软陶风格',
    description: '像软陶玩具一样可爱的3D效果',
    colors: {
      primary: '#FFB5C5',
      secondary: '#FFDAC1',
      accent: '#FF6B9D',
      background: '#FFF5F7',
      surface: '#FFFFFF',
      text: {
        primary: '#5D4A5C',
        secondary: '#8B7B8C',
        muted: '#C4B6C0',
      },
      border: '#E8D5DD',
      shadow: 'rgba(255, 107, 157, 0.2)',
    },
    styles: {
      borderRadius: '20px',
      borderWidth: '3px',
      buttonStyle: {
        bg: '#FFB5C5',
        hoverBg: '#FFA5B5',
        activeBg: '#FF95A5',
        border: '#FF8DA8',
        shadow: 'inset -3px -3px 8px rgba(255, 182, 193, 0.8), 3px 3px 8px rgba(255, 107, 157, 0.3)',
        hoverShadow: 'inset -3px -3px 8px rgba(255, 182, 193, 0.8), 5px 5px 12px rgba(255, 107, 157, 0.4)',
      },
      cardStyle: {
        bg: '#FFFFFF',
        border: '#E8D5DD',
        shadow: 'inset -2px -2px 6px rgba(255, 255, 255, 0.9), 4px 4px 12px rgba(255, 107, 157, 0.15)',
        hoverShadow: 'inset -2px -2px 6px rgba(255, 255, 255, 0.9), 6px 6px 16px rgba(255, 107, 157, 0.25)',
      },
      inputStyle: {
        bg: '#FFFFFF',
        border: '#E8D5DD',
        focusBorder: '#FF6B9D',
        shadow: 'inset -2px -2px 6px rgba(0, 0, 0, 0.05), 2px 2px 6px rgba(255, 107, 157, 0.1)',
      },
    },
    animation: {
      duration: '200ms',
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      hoverScale: '1.05',
      pressScale: '0.95',
      bounce: true,
    },
  },

  tactile: {
    id: 'tactile',
    name: '果冻Q弹',
    description: '像果冻一样Q弹可爱的触感',
    colors: {
      primary: '#FF9ECD',
      secondary: '#FFB8DD',
      accent: '#FF7CC7',
      background: '#FFF0F8',
      surface: '#FFFFFF',
      text: {
        primary: '#6D4A5C',
        secondary: '#9B7B8C',
        muted: '#D4A8B8',
      },
      border: '#FFD5EB',
      shadow: 'rgba(255, 124, 199, 0.25)',
    },
    styles: {
      borderRadius: '24px',
      borderWidth: '0px',
      buttonStyle: {
        bg: 'linear-gradient(135deg, #FF9ECD 0%, #FF7CC7 100%)',
        hoverBg: 'linear-gradient(135deg, #FF8DC7 0%, #FF6CB7 100%)',
        activeBg: 'linear-gradient(135deg, #FF7CC7 0%, #FF5CA7 100%)',
        border: 'transparent',
        shadow: '0 8px 24px rgba(255, 124, 199, 0.35), 0 4px 12px rgba(255, 124, 199, 0.2)',
        hoverShadow: '0 12px 32px rgba(255, 124, 199, 0.45), 0 6px 16px rgba(255, 124, 199, 0.3)',
      },
      cardStyle: {
        bg: '#FFFFFF',
        border: 'transparent',
        shadow: '0 4px 20px rgba(255, 124, 199, 0.15), 0 2px 8px rgba(255, 124, 199, 0.1)',
        hoverShadow: '0 8px 28px rgba(255, 124, 199, 0.25), 0 4px 12px rgba(255, 124, 199, 0.15)',
      },
      inputStyle: {
        bg: '#FFFFFF',
        border: '2px solid #FFD5EB',
        focusBorder: '#FF7CC7',
        shadow: '0 4px 12px rgba(255, 124, 199, 0.1)',
      },
    },
    animation: {
      duration: '300ms',
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      hoverScale: '1.08',
      pressScale: '0.92',
      bounce: true,
    },
  },

  memphis: {
    id: 'memphis',
    name: '孟菲斯',
    description: '80年代俏皮几何风格',
    colors: {
      primary: '#FF71CE',
      secondary: '#FFCE5C',
      accent: '#86CCCA',
      background: '#FFFBF0',
      surface: '#FFFFFF',
      text: {
        primary: '#2D2D2D',
        secondary: '#5D5D5D',
        muted: '#9D9D9D',
      },
      border: '#2D2D2D',
      shadow: 'rgba(45, 45, 45, 0.2)',
    },
    styles: {
      borderRadius: '8px',
      borderWidth: '3px',
      buttonStyle: {
        bg: '#FF71CE',
        hoverBg: '#FF61BE',
        activeBg: '#FF51AE',
        border: '#2D2D2D',
        shadow: '4px 4px 0 #2D2D2D',
        hoverShadow: '6px 6px 0 #2D2D2D',
      },
      cardStyle: {
        bg: '#FFFFFF',
        border: '#2D2D2D',
        shadow: '4px 4px 0 rgba(45, 45, 45, 0.15)',
        hoverShadow: '6px 6px 0 rgba(45, 45, 45, 0.25)',
      },
      inputStyle: {
        bg: '#FFFFFF',
        border: '3px solid #2D2D2D',
        focusBorder: '#86CCCA',
        shadow: '3px 3px 0 rgba(45, 45, 45, 0.1)',
      },
    },
    animation: {
      duration: '150ms',
      easing: 'ease-out',
      hoverScale: '1.05',
      pressScale: '0.97',
      bounce: false,
    },
  },
};

// 主题上下台默认值
export const defaultTheme = themes.claymorphism;

// 获取当前主题
export const getTheme = (themeId: string): Theme => {
  return themes[themeId] || defaultTheme;
};

// 主题列表
export const themeList = Object.values(themes);
