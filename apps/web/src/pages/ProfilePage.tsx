import { useAuthStore, useLocaleStore, useT, useThemeStore } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';

export function ProfilePage() {
  const theme = useTheme();
  const t = useT();
  const locale = useLocaleStore((s) => s.locale);
  const setLocale = useLocaleStore((s) => s.setLocale);
  const themeMode = useThemeStore((s) => s.mode);
  const setMode = useThemeStore((s) => s.setMode);
  const signOut = useAuthStore((s) => s.signOut);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: -0.6, margin: 0 }}>
        {t('profile.title')}
      </h1>

      <GlassCard>
        <Label theme={theme}>{t('profile.language')}</Label>
        <Row>
          <Toggle active={locale === 'en'} label="EN" onClick={() => setLocale('en')} />
          <Toggle active={locale === 'ru'} label="RU" onClick={() => setLocale('ru')} />
        </Row>
      </GlassCard>

      <GlassCard>
        <Label theme={theme}>{t('profile.theme')}</Label>
        <Row>
          <Toggle active={themeMode === 'dark'} label={t('profile.theme_dark')} onClick={() => setMode('dark')} />
          <Toggle active={themeMode === 'light'} label={t('profile.theme_light')} onClick={() => setMode('light')} />
          <Toggle active={themeMode === 'system'} label={t('profile.theme_system')} onClick={() => setMode('system')} />
        </Row>
      </GlassCard>

      <PrimaryButton variant="ghost" label={t('profile.sign_out')} onClick={() => void signOut()} />
    </div>
  );
}

function Row({ children }: { children: React.ReactNode }) {
  return <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>{children}</div>;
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

function Toggle({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  const theme = useTheme();
  return (
    <button
      onClick={onClick}
      style={{
        cursor: 'pointer',
        padding: '8px 16px',
        borderRadius: 999,
        background: active ? theme.colors.accentMuted : 'transparent',
        color: active ? theme.colors.accent : theme.colors.text,
        border: `1px solid ${active ? theme.colors.accent : theme.colors.border}`,
        fontWeight: 600,
        fontSize: 14,
      }}
    >
      {label}
    </button>
  );
}
