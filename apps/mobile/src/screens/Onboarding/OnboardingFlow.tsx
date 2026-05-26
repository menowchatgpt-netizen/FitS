import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useAuthStore, useT, useUserStore, type OnboardingAnswers } from '@fits/core';
import { Screen } from '../../components/Screen';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useTheme } from '../../theme/ThemeProvider';

const STEPS = ['gender', 'age', 'height', 'weight', 'goal', 'experience', 'equipment', 'location', 'weekly_days', 'style', 'injuries', 'dietary'] as const;

/**
 * MVP onboarding screen — the spec lists 12 questions; each step is a card.
 * The full UI for every selector ships in M2; this skeleton wires the flow,
 * persists to Supabase, and unblocks development.
 */
export function OnboardingFlow() {
  const theme = useTheme();
  const t = useT();
  const userId = useAuthStore((s) => s.userId);
  const save = useUserStore((s) => s.saveOnboarding);
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const stepKey = STEPS[step]!;

  const finish = async () => {
    if (!userId) return;
    setBusy(true);
    const answers: OnboardingAnswers = {
      user_id: userId,
      gender: 'prefer_not_to_say',
      age: 28,
      height_cm: 178,
      weight_kg: 75,
      goal: 'build_muscle',
      experience: 'intermediate',
      injuries: [],
      equipment: ['dumbbell', 'barbell', 'bench', 'pull_up_bar'],
      location: 'gym',
      weekly_days: 4,
      style: 'hypertrophy',
      disliked_exercises: [],
      dietary: 'no_preference',
      completed_at: new Date().toISOString(),
    };
    try {
      await save(answers);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen hero>
      <ScrollView contentContainerStyle={styles.wrap}>
        <Text style={[styles.step, { color: theme.colors.textSubtle }]}>
          {t('onboarding.step', { current: step + 1, total: STEPS.length })}
        </Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>{t('onboarding.title')}</Text>
        <Text style={[styles.subtitle, { color: theme.colors.textMuted }]}>
          {t('onboarding.subtitle')}
        </Text>

        <Animated.View
          key={stepKey}
          entering={FadeIn.duration(300)}
          exiting={FadeOut.duration(200)}
          style={[styles.card, { borderColor: theme.colors.border, backgroundColor: theme.colors.surface }]}
        >
          <Text style={[styles.q, { color: theme.colors.text }]}>
            {t(`onboarding.${stepKey}` as never)}
          </Text>
          <Text style={[styles.placeholder, { color: theme.colors.textMuted }]}>
            (UI selectors land in M2 — flow + storage are wired now.)
          </Text>
        </Animated.View>

        <View style={styles.actions}>
          {step > 0 && (
            <PrimaryButton variant="ghost" label={t('onboarding.back')} onPress={() => setStep((s) => s - 1)} />
          )}
          {step < STEPS.length - 1 ? (
            <PrimaryButton label={t('onboarding.next')} onPress={() => setStep((s) => s + 1)} />
          ) : (
            <PrimaryButton label={busy ? '…' : t('onboarding.finish')} onPress={finish} />
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 28, gap: 12 },
  step: { fontSize: 13, letterSpacing: 1.4, textTransform: 'uppercase' },
  title: { fontSize: 32, fontWeight: '800', letterSpacing: -0.6 },
  subtitle: { fontSize: 15, marginBottom: 28 },
  card: { borderWidth: 1, borderRadius: 22, padding: 24, gap: 12 },
  q: { fontSize: 22, fontWeight: '700', letterSpacing: -0.3 },
  placeholder: { fontSize: 14 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 24, justifyContent: 'flex-end' },
});
