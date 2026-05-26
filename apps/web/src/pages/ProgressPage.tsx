import { useT } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';
import { GlassCard } from '../components/GlassCard';

export function ProgressPage() {
  const t = useT();
  const theme = useTheme();
  const muscles = [
    { name: 'Pectorals', value: 22, color: theme.colors.recoveryFresh },
    { name: 'Lats', value: 48, color: theme.colors.recoveryMild },
    { name: 'Quads', value: 76, color: theme.colors.recoveryOvertrained },
    { name: 'Delts', value: 34, color: theme.colors.recoveryFresh },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -0.6, margin: 0 }}>
        {t('progress.title')}
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
        <GlassCard>
          <Label theme={theme}>{t('progress.volume')}</Label>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>42,890 kg</div>
          <div style={{ color: theme.colors.success, marginTop: 4 }}>+8.4% vs last week</div>
        </GlassCard>
        <GlassCard>
          <Label theme={theme}>{t('progress.one_rep_max')}</Label>
          <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>147 kg</div>
          <div style={{ color: theme.colors.textMuted, marginTop: 4 }}>Bench press</div>
        </GlassCard>
      </div>

      <GlassCard>
        <Label theme={theme}>{t('progress.fatigue')}</Label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
          {muscles.map((m) => (
            <div key={m.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{m.name}</span>
                <span style={{ color: theme.colors.textMuted }}>{m.value}%</span>
              </div>
              <div
                style={{
                  height: 6,
                  background: theme.colors.border,
                  borderRadius: 4,
                  marginTop: 6,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${m.value}%`,
                    height: '100%',
                    background: m.color,
                    transition: 'width 600ms cubic-bezier(0.22,1,0.36,1)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function Label({ children, theme }: { children: React.ReactNode; theme: ReturnType<typeof useTheme> }) {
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
