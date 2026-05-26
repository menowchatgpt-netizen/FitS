import { useT, useWorkoutStore } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';

export function WorkoutsPage() {
  const t = useT();
  const theme = useTheme();
  const upcoming = useWorkoutStore((s) => s.upcoming);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -0.6, margin: 0 }}>
          {t('nav.workouts')}
        </h1>
        <PrimaryButton label={t('workouts.generate')} />
      </header>

      {upcoming.length === 0 ? (
        <GlassCard>
          <p style={{ color: theme.colors.textMuted, lineHeight: 1.6 }}>
            No workouts scheduled. Tap “{t('workouts.generate')}” or chat with your coach to start.
          </p>
        </GlassCard>
      ) : (
        upcoming.map((w) => (
          <GlassCard key={w.id}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{w.name}</div>
            <div style={{ color: theme.colors.textMuted, marginTop: 4 }}>
              {t('workouts.duration', { minutes: w.duration_minutes })} · {w.exercises.length} exercises
            </div>
          </GlassCard>
        ))
      )}
    </div>
  );
}
