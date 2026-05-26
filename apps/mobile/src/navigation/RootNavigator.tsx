import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthStore } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';
import { TabsNavigator } from './TabsNavigator';
import { OnboardingNavigator } from './OnboardingNavigator';
import { AuthScreen } from '../screens/Auth/AuthScreen';
import { useEffect, useState } from 'react';
import { onboarding } from '@fits/core/supabase';

const Stack = createNativeStackNavigator();

export function RootNavigator() {
  const status = useAuthStore((s) => s.status);
  const userId = useAuthStore((s) => s.userId);
  const theme = useTheme();
  const [onboarded, setOnboarded] = useState<boolean | null>(null);

  useEffect(() => {
    if (!userId) {
      setOnboarded(null);
      return;
    }
    onboarding.isComplete(userId).then(setOnboarded).catch(() => setOnboarded(false));
  }, [userId]);

  const navTheme = {
    ...(theme.name === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(theme.name === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.text,
      border: theme.colors.border,
      primary: theme.colors.accent,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
        {status !== 'authenticated' ? (
          <Stack.Screen name="Auth" component={AuthScreen} />
        ) : onboarded === false ? (
          <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
        ) : (
          <Stack.Screen name="Tabs" component={TabsNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
