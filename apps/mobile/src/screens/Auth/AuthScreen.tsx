import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { useAuthStore, useT } from '@fits/core';
import { Screen } from '../../components/Screen';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useTheme } from '../../theme/ThemeProvider';

export function AuthScreen() {
  const theme = useTheme();
  const t = useT();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [busy, setBusy] = useState(false);
  const signIn = useAuthStore((s) => s.signInWithEmail);
  const signUp = useAuthStore((s) => s.signUpWithEmail);
  const google = useAuthStore((s) => s.signInWithGoogle);

  const submit = async () => {
    if (!email || !password) return;
    setBusy(true);
    try {
      if (mode === 'in') await signIn(email, password);
      else await signUp(email, password);
    } catch (e) {
      Alert.alert('Auth', (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen hero>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.wrap}>
          <Animated.Text
            entering={FadeIn.duration(700)}
            style={[styles.brand, { color: theme.colors.text }]}
          >
            FitS
          </Animated.Text>
          <Animated.Text
            entering={FadeIn.delay(200).duration(700)}
            style={[styles.tagline, { color: theme.colors.textMuted }]}
          >
            {t('app.tagline')}
          </Animated.Text>

          <Animated.View entering={FadeInDown.delay(350).duration(600)} style={styles.form}>
            <TextInput
              placeholder={t('auth.email')}
              placeholderTextColor={theme.colors.textSubtle}
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border }]}
            />
            <TextInput
              placeholder={t('auth.password')}
              placeholderTextColor={theme.colors.textSubtle}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={[styles.input, { color: theme.colors.text, borderColor: theme.colors.border }]}
            />
            <PrimaryButton
              label={busy ? '…' : mode === 'in' ? t('auth.sign_in') : t('auth.sign_up')}
              onPress={submit}
            />
            <PrimaryButton
              variant="ghost"
              label={t('auth.continue_with_google')}
              onPress={() => void google('fits://auth-callback')}
            />
            <Text
              style={[styles.toggle, { color: theme.colors.textMuted }]}
              onPress={() => setMode((m) => (m === 'in' ? 'up' : 'in'))}
            >
              {mode === 'in' ? t('auth.sign_up') : t('auth.sign_in')}
            </Text>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, paddingHorizontal: 28, justifyContent: 'center', gap: 12 },
  brand: { fontSize: 56, fontWeight: '800', letterSpacing: -1.5 },
  tagline: { fontSize: 16, marginBottom: 36 },
  form: { gap: 14 },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 16,
  },
  toggle: { marginTop: 12, textAlign: 'center', fontSize: 14 },
});
