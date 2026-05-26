import { motion } from 'framer-motion';
import { useT, useUserStore } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';

export function HomePage() {
  const theme = useTheme();
  const t = useT();
  const profile = useUserStore((s) => s.profile);
  const name = profile?.display_name ?? 'Athlete';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ fontSize: 40, fontWeight: 800, letterSpacing: -0.8, margin: 0 }}
      >
        {t('home.greeting', { name })}
      </motion.h1>

      <GlassCard>
        <Label theme={theme}>{t('home.next_workout')}</Label>
        <div style={{ fontSize: 24, fontWeight: 700, marginTop: 6 }}>Push — Chest & Triceps</div>
        <div style={{ color: theme.colors.textMuted, marginTop: 6 }}>
          7 exercises · 52 min · ai-tuned to your fatigue
        </div>
        <div style={{ marginTop: 18 }}>
          <PrimaryButton label={t('workouts.start')} />
        </div>
      </GlassCard>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        <GlassCard>
          <Label theme={theme}>{t('home.streak', { days: 12 })}</Label>
          <div style={{ fontSize: 40, fontWeight: 800, color: theme.colors.accent, letterSpacing: -1 }}>
            12
          </div>
        </GlassCard>
        <GlassCard>
          <Label theme={theme}>{t('home.recovery')}</Label>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            {[
              theme.colors.recoveryFresh,
              theme.colors.recoveryMild,
              theme.colors.recoveryFatigued,
              theme.colors.recoveryFresh,
            ].map((c, i) => (
              <span key={i} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Label({
  children,
  theme,
}: {
  children: React.ReactNode;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <div
      style={{
        fontSize: 11,
        textTransform: 'uppercase',
        letterSpacing: 1.4,
        color: theme.colors.textSubtle,
      }}
    >
      {children}
    </div>
  );
}
