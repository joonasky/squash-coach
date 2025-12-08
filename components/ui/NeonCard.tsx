import React, { forwardRef } from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { spacing, radii, getShadows } from '@/constants/Theme';

type NeonCardProps = ViewProps & {
  glow?: 'primary' | 'secondary';
};

export const NeonCard = forwardRef<View, NeonCardProps>(function NeonCard({ style, glow = 'secondary', ...rest }, ref) {
  const mode = (useColorScheme() ?? 'light') as 'light' | 'dark';
  const shadows = getShadows(mode);
  const glowStyle = glow === 'primary' ? shadows.glowPrimary : shadows.glowSecondary;

  return (
    <View
      ref={ref}
      style={[styles.base, { backgroundColor: Colors[mode].card, borderColor: Colors[mode].border }, glowStyle, style]}
      {...rest}
    />
  );
});

const styles = StyleSheet.create({
  base: {
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
  },
});
