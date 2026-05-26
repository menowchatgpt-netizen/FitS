import 'react-native-url-polyfill/auto';
import 'react-native-gesture-handler';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { configureFitsEnv, useAuthStore } from '@fits/core';
import Constants from 'expo-constants';
import { RootNavigator } from './src/navigation/RootNavigator';
import { ThemeProvider } from './src/theme/ThemeProvider';

const extra = (Constants.expoConfig?.extra ?? {}) as Record<string, string>;

configureFitsEnv({
  PLATFORM: 'mobile',
  SUPABASE_URL: extra.supabaseUrl ?? '',
  SUPABASE_ANON_KEY: extra.supabaseAnonKey ?? '',
  GEMINI_API_KEY: extra.geminiApiKey ?? '',
  EXERCISEDB_API_KEY: extra.exerciseDbApiKey ?? '',
  EXERCISEDB_HOST: extra.exerciseDbHost ?? 'exercisedb.p.rapidapi.com',
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: 1 },
  },
});

export default function App() {
  const init = useAuthStore((s) => s.init);

  useEffect(() => {
    void init();
  }, [init]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <StatusBar style="light" />
            <RootNavigator />
          </ThemeProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
