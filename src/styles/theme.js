import { lightColors, darkColors } from './colors';

export const lightTheme = {
  dark: false,
  colors: {
    ...lightColors,
    card: lightColors.surface,
    notification: lightColors.primary,
  },
};

export const darkTheme = {
  dark: true,
  colors: {
    ...darkColors,
    card: darkColors.surface,
    notification: darkColors.primary,
  },
};

// 공통 스타일
export const commonStyles = {
  borderRadius: {
    small: 2,
    medium: 4,
    large: 8,
    xlarge: 16,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
  },
  fontWeight: {
    light: '300',
    regular: '400',
    medium: '500',
    bold: '700',
  },
};
