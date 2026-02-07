import { Platform } from 'react-native';

// 시스템 기본 폰트 사용
export const fontWeights = {
  light: Platform.select({
    ios: 'System',
    android: 'sans-serif-light',
  }),
  regular: Platform.select({
    ios: 'System',
    android: 'sans-serif',
  }),
  medium: Platform.select({
    ios: 'System',
    android: 'sans-serif-medium',
  }),
  bold: Platform.select({
    ios: 'System',
    android: 'sans-serif',
  }),
};

// 폰트 굵기
export const fontWeightValues = {
  light: '300',
  regular: '400',
  medium: '500',
  bold: '700',
};
