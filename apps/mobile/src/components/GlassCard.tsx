import { ReactNode } from 'react';
import { View, ViewStyle, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../theme/ThemeProvider';

interface GlassCardProps {
  children: ReactNode;
  style?: ViewStyle;
  intensity?: number;
}

export function GlassCard({ children, style, intensity = 28 }: GlassCardProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        {
          borderRadius: theme.radius.lg,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: theme.colors.border,
          backgroundColor: Platform.OS === 'android' ? theme.colors.surface : 'transparent',
        },
        style,
      ]}
    >
      {Platform.OS !== 'android' && (
        <BlurView
          intensity={intensity}
          tint={theme.name === 'dark' ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
      )}
      <LinearGradient
        colors={theme.gradients.cardSheen as unknown as readonly [string, string]}
        style={StyleSheet.absoluteFill}
      />
      <View style={{ padding: theme.spacing(5) }}>{children}</View>
    </View>
  );
}
