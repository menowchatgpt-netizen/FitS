import { ReactNode } from 'react';
import { View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';

interface ScreenProps {
  children: ReactNode;
  style?: ViewStyle;
  hero?: boolean;
}

/**
 * Screen primitive — provides safe area + cinematic gradient background.
 */
export function Screen({ children, style, hero }: ScreenProps) {
  const theme = useTheme();
  const gradient = hero ? theme.gradients.hero : ([theme.colors.background, theme.colors.background] as const);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <LinearGradient colors={gradient as readonly [string, string, ...string[]]} style={{ flex: 1 }}>
        <SafeAreaView style={[{ flex: 1 }, style]} edges={['top', 'left', 'right']}>
          {children}
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}
