import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { useAuthStore, useLocaleStore, useT, useThemeStore } from '@fits/core';
import { Screen } from '../../components/Screen';
import { GlassCard } from '../../components/GlassCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useTheme } from '../../theme/ThemeProvider';

export function ProfileScreen() {
  const theme = useTheme();
  const t = useT();
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const themeMode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);
  const signOut = useAuthStore((s) => s.signOut);

  return (
    <Screen hero>
      <ScrollView contentContainerStyle={styles.wrap}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{t('profile.title')}</Text>

        <GlassCard style={{ marginBottom: 12 }}>
          <Text style={[styles.label, { color: theme.colors.textSubtle }]}>{t('profile.language')}</Text>
          <View style={styles.row}>
            <Toggle active={locale === 'en'} label="EN" onPress={() => setLocale('en')} />
            <Toggle active={locale === 'ru'} label="RU" onPress={() => setLocale('ru')} />
          </View>
        </GlassCard>

        <GlassCard style={{ marginBottom: 12 }}>
          <Text style={[styles.label, { color: theme.colors.textSubtle }]}>{t('profile.theme')}</Text>
          <View style={styles.row}>
            <Toggle active={themeMode === 'dark'} label={t('profile.theme_dark')} onPress={() => setMode('dark')} />
            <Toggle active={themeMode === 'light'} label={t('profile.theme_light')} onPress={() => setMode('light')} />
            <Toggle active={themeMode === 'system'} label={t('profile.theme_system')} onPress={() => setMode('system')} />
          </View>
        </GlassCard>

        <View style={{ marginTop: 16 }}>
          <PrimaryButton variant="ghost" label={t('profile.sign_out')} onPress={() => void signOut()} />
        </View>
      </ScrollView>
    </Screen>
  );
}

function Toggle({
  active,
  label,
  onPress,
}: {
  active: boolean;
  label: string;
  onPress: () => void;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 999,
        backgroundColor: active ? theme.colors.accentMuted : 'transparent',
        borderWidth: 1,
        borderColor: active ? theme.colors.accent : theme.colors.border,
      }}
    >
      <Text style={{ color: active ? theme.colors.accent : theme.colors.text, fontWeight: '600' }}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 24, paddingBottom: 120 },
  title: { fontSize: 32, fontWeight: '800', letterSpacing: -0.6, marginBottom: 24 },
  label: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 12 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
});
