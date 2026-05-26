import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore, useT } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';
import { PrimaryButton } from '../components/PrimaryButton';

export function AuthPage() {
  const theme = useTheme();
  const t = useT();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'in' | 'up'>('in');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const signIn = useAuthStore((s) => s.signInWithEmail);
  const signUp = useAuthStore((s) => s.signUpWithEmail);
  const google = useAuthStore((s) => s.signInWithGoogle);

  const submit = async () => {
    setErr(null);
    setBusy(true);
    try {
      if (mode === 'in') await signIn(email, password);
      else await signUp(email, password);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        background: `linear-gradient(160deg, ${theme.gradients.hero[0]}, ${theme.gradients.hero[1]}, ${theme.gradients.hero[2]})`,
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: '100%',
          maxWidth: 420,
          padding: 40,
          borderRadius: 24,
          border: `1px solid ${theme.colors.border}`,
          background: `linear-gradient(180deg, ${theme.gradients.cardSheen[0]}, ${theme.gradients.cardSheen[1]})`,
          backdropFilter: 'blur(20px) saturate(160%)',
          boxShadow: theme.shadows.modal,
        }}
      >
        <div
          style={{
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: -1,
            background: `linear-gradient(90deg, ${theme.gradients.accent[0]}, ${theme.gradients.accent[1]})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          FitS
        </div>
        <p style={{ color: theme.colors.textMuted, marginTop: 4 }}>{t('app.tagline')}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 28 }}>
          <input
            placeholder={t('auth.email')}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle(theme)}
          />
          <input
            placeholder={t('auth.password')}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle(theme)}
          />
          {err && <div style={{ color: theme.colors.danger, fontSize: 13 }}>{err}</div>}
          <PrimaryButton
            label={busy ? '…' : mode === 'in' ? t('auth.sign_in') : t('auth.sign_up')}
            onClick={submit}
            disabled={busy}
          />
          <PrimaryButton
            variant="ghost"
            label={t('auth.continue_with_google')}
            onClick={() => void google(window.location.origin)}
          />
          <button
            onClick={() => setMode((m) => (m === 'in' ? 'up' : 'in'))}
            style={{
              background: 'transparent',
              border: 'none',
              color: theme.colors.textMuted,
              cursor: 'pointer',
              marginTop: 8,
              fontSize: 13,
            }}
          >
            {mode === 'in' ? t('auth.sign_up') : t('auth.sign_in')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

function inputStyle(theme: ReturnType<typeof useTheme>): React.CSSProperties {
  return {
    width: '100%',
    padding: '14px 16px',
    fontSize: 15,
    borderRadius: 14,
    border: `1px solid ${theme.colors.border}`,
    background: theme.colors.surface,
    color: theme.colors.text,
    outline: 'none',
  };
}
