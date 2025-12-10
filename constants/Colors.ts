/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

// 80s neon palette
const neon = {
  hotPink: '#FF2DAA',
  electricBlue: '#1FB6FF',
  limeGreen: '#32FF7E',
  sunshineYellow: '#FFD166',
  purpleGlow: '#A259FF',
  neonRed: '#FF3B3B',
  deepBlack: '#0A0A0A',
  inkBlack: '#121212',
  offWhite: '#F9FAFB',
  slate: '#1E293B',
};

const medal = {
  gold: '#FFD700',
  silver: '#C0C0C0',
  bronze: '#CD7F32',
};

const tintColorLight = neon.electricBlue;
const tintColorDark = neon.hotPink;

export const Colors = {
  light: {
    // Base
    text: '#11181C',
    background: neon.offWhite,
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    // Semantic
    primary: tintColorLight,
    secondary: neon.hotPink,
    accent: neon.limeGreen,
    warning: neon.sunshineYellow,
    danger: neon.neonRed,
    card: '#FFFFFF',
    surface: '#FFFFFF',
    border: '#E5E7EB',
    mutedText: '#4B5563',
  },
  dark: {
    // Base
    text: '#ECEDEE',
    background: neon.inkBlack,
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    // Semantic
    primary: tintColorDark,
    secondary: neon.electricBlue,
    accent: neon.limeGreen,
    warning: neon.sunshineYellow,
    danger: neon.neonRed,
    card: '#171717',
    surface: neon.deepBlack,
    border: '#262626',
    mutedText: '#9CA3AF',
  },
  medals: medal
};
