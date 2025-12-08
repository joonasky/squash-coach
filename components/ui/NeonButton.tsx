import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { spacing, radii, getShadows } from '@/constants/Theme';

type NeonButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'accent';
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
};

export const NeonButton = React.forwardRef<React.ElementRef<typeof TouchableOpacity>, NeonButtonProps>(
  ({ title, onPress, variant = 'primary', style, disabled }, ref) => {
    const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
    const c = Colors[mode];
    const shadows = getShadows(mode);

    const bg = variant === 'primary' ? c.primary : variant === 'secondary' ? c.secondary : c.accent;
    const glow = variant === 'primary' ? shadows.glowPrimary : variant === 'secondary' ? shadows.glowSecondary : shadows.glowPrimary;

    return (
      <TouchableOpacity
        ref={ref}
        onPress={onPress}
        disabled={disabled}
        style={[styles.base, { backgroundColor: bg, borderColor: c.border }, glow, disabled && styles.disabled, style]}
        activeOpacity={0.8}
      >
        <Text style={[styles.label, { color: mode === 'dark' ? '#000' : '#0A0A0A' }]}>{title}</Text>
      </TouchableOpacity>
    );
  }
);

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: radii.pill,
    borderWidth: 1,
  },
  label: {
    fontWeight: '800',
    letterSpacing: 0.5,
    fontSize: 16,
  },
  disabled: {
    opacity: 0.6,
  },
});
