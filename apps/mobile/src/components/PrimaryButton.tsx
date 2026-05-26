import { Text, Pressable, ViewStyle, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useTheme } from '../theme/ThemeProvider';

interface Props {
  label: string;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'accent' | 'ghost';
}

const APressable = Animated.createAnimatedComponent(Pressable);

export function PrimaryButton({ label, onPress, style, variant = 'accent' }: Props) {
  const theme = useTheme();
  const pressed = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * 0.04 }],
    opacity: 1 - pressed.value * 0.1,
  }));

  return (
    <APressable
      onPressIn={() => {
        pressed.value = withSpring(1, theme.motion.spring);
        void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }}
      onPressOut={() => {
        pressed.value = withSpring(0, theme.motion.spring);
      }}
      onPress={onPress}
      style={[{ borderRadius: theme.radius.pill, overflow: 'hidden' }, style, animStyle]}
    >
      {variant === 'accent' ? (
        <LinearGradient
          colors={theme.gradients.accent as unknown as readonly [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ paddingVertical: 16, paddingHorizontal: 28, alignItems: 'center' }}
        >
          <Text
            style={{
              color: theme.name === 'dark' ? '#06070A' : '#FFFFFF',
              fontWeight: '700',
              fontSize: 16,
              letterSpacing: 0.2,
            }}
          >
            {label}
          </Text>
        </LinearGradient>
      ) : (
        <View
          style={{
            paddingVertical: 16,
            paddingHorizontal: 28,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: theme.colors.borderStrong,
            borderRadius: theme.radius.pill,
          }}
        >
          <Text style={{ color: theme.colors.text, fontWeight: '600', fontSize: 16 }}>{label}</Text>
        </View>
      )}
    </APressable>
  );
}
