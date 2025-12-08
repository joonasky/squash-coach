import { StyleSheet } from 'react-native';
import { Colors } from '@/constants/Colors';

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const radii = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
};

export const getShadows = (mode: 'light' | 'dark') => {
  const isDark = mode === 'dark';
  return StyleSheet.create({
    glowPrimary: {
      shadowColor: Colors[mode].primary,
      shadowOpacity: isDark ? 0.6 : 0.4,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 0 },
      elevation: 8,
    },
    glowSecondary: {
      shadowColor: Colors[mode].secondary,
      shadowOpacity: isDark ? 0.6 : 0.4,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 0 },
      elevation: 8,
    },
  });
};

export const getTypography = (mode: 'light' | 'dark') => ({
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors[mode].text,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors[mode].mutedText,
  },
  body: {
    fontSize: 16,
    color: Colors[mode].text,
  },
  caption: {
    fontSize: 12,
    color: Colors[mode].mutedText,
  },
});
