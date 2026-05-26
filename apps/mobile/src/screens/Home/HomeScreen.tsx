import { ScrollView, View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useT, useUserStore } from '@fits/core';
import { Screen } from '../../components/Screen';
import { GlassCard } from '../../components/GlassCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useTheme } from '../../theme/ThemeProvider';

export function HomeScreen() {
  const theme = useTheme();
  const t = useT();
  const profile = useUserStore((s) => s.profile);
  const name = profile?.display_name ?? 'Athlete';

  return (
    <Screen hero>
      <ScrollView contentContainerStyle={styles.wrap}>
        <Animated.Text
          entering={FadeInDown.duration(700)}
          style={[styles.greeting, { color: theme.colors.text }]}
        >
          {t('home.greeting', { name })}
        </Animated.Text>

        <Animated.View entering={FadeInDown.delay(120).duration(600)}>
          <GlassCard style={{ marginBottom: 16 }}>
            <Text style={[styles.label, { color: theme.colors.textSubtle }]}>
              {t('home.next_workout')}
            </Text>
            <Text style={[styles.title, { color: theme.colors.text }]}>Push — Chest & Triceps</Text>
            <Text style={[styles.meta, { color: theme.colors.textMuted }]}>
              7 exercises · 52 min · ai-tuned to your fatigue
            </Text>
            <PrimaryButton label={t('workouts.start')} style={{ marginTop: 18, alignSelf: 'flex-start' }} />
          </GlassCard>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(220).duration(600)} style={{ flexDirection: 'row', gap: 12 }}>
          <GlassCard style={{ flex: 1 }}>
            <Text style={[styles.label, { color: theme.colors.textSubtle }]}>{t('home.streak', { days: 12 })}</Text>
            <Text style={[styles.metric, { color: theme.colors.accent }]}>12</Text>
          </GlassCard>
          <GlassCard style={{ flex: 1 }}>
            <Text style={[styles.label, { color: theme.colors.textSubtle }]}>{t('home.recovery')}</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
              <Dot color={theme.colors.recoveryFresh} />
              <Dot color={theme.colors.recoveryMild} />
              <Dot color={theme.colors.recoveryFatigued} />
              <Dot color={theme.colors.recoveryFresh} />
            </View>
          </GlassCard>
        </Animated.View>
      </ScrollView>
    </Screen>
  );
}

function Dot({ color }: { color: string }) {
  return <View style={{ width: 14, height: 14, borderRadius: 7, backgroundColor: color }} />;
}

const styles = StyleSheet.create({
  wrap: { padding: 24, paddingBottom: 120 },
  greeting: { fontSize: 30, fontWeight: '800', letterSpacing: -0.5, marginBottom: 24 },
  label: { fontSize: 12, textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 8 },
  title: { fontSize: 22, fontWeight: '700' },
  meta: { fontSize: 14, marginTop: 6 },
  metric: { fontSize: 36, fontWeight: '800', letterSpacing: -1, marginTop: 6 },
});
