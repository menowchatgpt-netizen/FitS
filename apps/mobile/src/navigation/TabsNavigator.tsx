import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { useT } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';
import { HomeScreen } from '../screens/Home/HomeScreen';
import { WorkoutsScreen } from '../screens/Workouts/WorkoutsScreen';
import { ChatScreen } from '../screens/Chat/ChatScreen';
import { ProgressScreen } from '../screens/Progress/ProgressScreen';
import { ProfileScreen } from '../screens/Profile/ProfileScreen';

const Tabs = createBottomTabNavigator();

const ICONS: Record<string, string> = {
  Home: '⌂',
  Workouts: '◇',
  Chat: '✦',
  Progress: '↗',
  Profile: '◉',
};

export function TabsNavigator() {
  const theme = useTheme();
  const t = useT();

  return (
    <Tabs.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          borderTopColor: theme.colors.border,
          backgroundColor: Platform.OS === 'ios' ? 'transparent' : theme.colors.surface,
          height: 86,
          paddingTop: 10,
          paddingBottom: 26,
        },
        tabBarBackground: () =>
          Platform.OS === 'ios' ? (
            <BlurView
              intensity={60}
              tint={theme.name === 'dark' ? 'dark' : 'light'}
              style={StyleSheet.absoluteFill}
            />
          ) : null,
        tabBarActiveTintColor: theme.colors.accent,
        tabBarInactiveTintColor: theme.colors.textSubtle,
        tabBarIcon: ({ color, focused }) => (
          <View
            style={[
              styles.iconWrap,
              route.name === 'Chat' && {
                shadowColor: theme.colors.aiGlow,
                shadowOpacity: focused ? 0.8 : 0.4,
                shadowRadius: 14,
                shadowOffset: { width: 0, height: 0 },
              },
            ]}
          >
            <Text style={{ color, fontSize: route.name === 'Chat' ? 22 : 18 }}>
              {ICONS[route.name]}
            </Text>
          </View>
        ),
      })}
    >
      <Tabs.Screen name="Home" component={HomeScreen} options={{ title: t('nav.home') }} />
      <Tabs.Screen
        name="Workouts"
        component={WorkoutsScreen}
        options={{ title: t('nav.workouts') }}
      />
      <Tabs.Screen name="Chat" component={ChatScreen} options={{ title: t('nav.chat') }} />
      <Tabs.Screen
        name="Progress"
        component={ProgressScreen}
        options={{ title: t('nav.progress') }}
      />
      <Tabs.Screen name="Profile" component={ProfileScreen} options={{ title: t('nav.profile') }} />
    </Tabs.Navigator>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
