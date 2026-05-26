import { View, Text, StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useT, useWorkoutStore } from '@fits/core';
import { Screen } from '../../components/Screen';
import { GlassCard } from '../../components/GlassCard';
import { PrimaryButton } from '../../components/PrimaryButton';
import { useTheme } from '../../theme/ThemeProvider';

export function WorkoutsScreen() {
  const theme = useTheme();
  const t = useT();
  const upcoming = useWorkoutStore((s) => s.upcoming);

  return (
    <Screen hero>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>{t('nav.workouts')}</Text>
        <PrimaryButton label={t('workouts.generate')} />
      </View>

      <FlashList
        data={upcoming}
        estimatedItemSize={140}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={
          <GlassCard>
            <Text style={[styles.empty, { color: theme.colors.textMuted }]}>
              No workouts scheduled. Tap “{t('workouts.generate')}” or chat with your coach to start.
            </Text>
          </GlassCard>
        }
        renderItem={({ item }) => (
          <GlassCard>
            <Text style={[styles.cardTitle, { color: theme.colors.text }]}>{item.name}</Text>
            <Text style={{ color: theme.colors.textMuted, marginTop: 4 }}>
              {t('workouts.duration', { minutes: item.duration_minutes })} ·{' '}
              {item.exercises.length} exercises
            </Text>
          </GlassCard>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { padding: 24, gap: 16 },
  title: { fontSize: 32, fontWeight: '800', letterSpacing: -0.6 },
  cardTitle: { fontSize: 18, fontWeight: '700' },
  empty: { fontSize: 14, lineHeight: 22 },
});
