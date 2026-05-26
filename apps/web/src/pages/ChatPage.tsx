import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuthStore, useChatStore, useT, useUserStore } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';

export function ChatPage() {
  const theme = useTheme();
  const t = useT();
  const userId = useAuthStore((s) => s.userId);
  const profile = useUserStore((s) => s.profile);
  const onboarding = useUserStore((s) => s.onboarding);
  const messages = useChatStore((s) => s.messages);
  const thinking = useChatStore((s) => s.thinking);
  const load = useChatStore((s) => s.load);
  const send = useChatStore((s) => s.send);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (userId) void load(userId);
  }, [userId, load]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length, thinking]);

  const submit = async () => {
    if (!userId || !draft.trim()) return;
    const text = draft.trim();
    setDraft('');
    try {
      await send({
        userId,
        text,
        context: {
          locale: profile?.locale ?? 'en',
          profile_summary: onboarding
            ? `Goal: ${onboarding.goal}. Experience: ${onboarding.experience}. Days/week: ${onboarding.weekly_days}.`
            : 'New athlete.',
          recent_history: '(populated by engine in M2)',
          fatigue_snapshot: '(populated by engine in M2)',
          allowed_exercise_ids: [],
        },
      });
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 64px)',
      }}
    >
      <motion.div
        aria-hidden
        initial={{ opacity: 0.2 }}
        animate={{ opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(800px 400px at 30% 0%, ${theme.colors.aiGlow}30, transparent), radial-gradient(600px 400px at 80% 100%, ${theme.gradients.accent[0]}30, transparent)`,
          pointerEvents: 'none',
          borderRadius: 24,
        }}
      />

      <h1 style={{ fontSize: 32, fontWeight: 800, letterSpacing: -0.5, marginTop: 0 }}>
        {t('chat.title')}
      </h1>

      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 12,
          borderRadius: theme.radius.lg,
          border: `1px solid ${theme.colors.border}`,
          background: theme.colors.surface,
        }}
      >
        {messages.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60, color: theme.colors.textMuted }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: theme.colors.text }}>
              {t('chat.empty_title')}
            </div>
            <div style={{ marginTop: 8 }}>{t('chat.empty_subtitle')}</div>
          </div>
        ) : (
          messages.map((m) => {
            const mine = m.role === 'user';
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24 }}
                style={{
                  display: 'flex',
                  justifyContent: mine ? 'flex-end' : 'flex-start',
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    maxWidth: '78%',
                    padding: '12px 16px',
                    borderRadius: 18,
                    borderTopRightRadius: mine ? 4 : 18,
                    borderTopLeftRadius: mine ? 18 : 4,
                    background: mine ? theme.colors.accentMuted : theme.colors.surfaceElevated,
                    border: `1px solid ${theme.colors.border}`,
                    color: theme.colors.text,
                    lineHeight: 1.55,
                  }}
                >
                  {m.content}
                </div>
              </motion.div>
            );
          })
        )}
        {thinking && (
          <div style={{ color: theme.colors.textMuted, padding: '8px 12px' }}>
            {t('chat.thinking')}
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: 16,
          display: 'flex',
          gap: 8,
          padding: 8,
          borderRadius: 999,
          border: `1px solid ${theme.colors.border}`,
          background: theme.colors.glass,
          backdropFilter: 'blur(20px)',
        }}
      >
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder={t('chat.placeholder')}
          style={{
            flex: 1,
            padding: '12px 18px',
            border: 'none',
            background: 'transparent',
            color: theme.colors.text,
            fontSize: 15,
            outline: 'none',
          }}
        />
        <button
          onClick={submit}
          disabled={thinking}
          style={{
            border: 'none',
            cursor: 'pointer',
            background: `linear-gradient(135deg, ${theme.gradients.accent[0]}, ${theme.gradients.accent[1]})`,
            color: theme.name === 'dark' ? '#06070A' : '#FFFFFF',
            fontWeight: 700,
            padding: '0 20px',
            borderRadius: 999,
          }}
        >
          {thinking ? '…' : '→'}
        </button>
      </div>
    </div>
  );
}
