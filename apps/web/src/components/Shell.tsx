import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useT } from '@fits/core';
import { useTheme } from '../theme/ThemeProvider';

const NAV = [
  { to: '/', key: 'nav.home' as const, glyph: '⌂' },
  { to: '/workouts', key: 'nav.workouts' as const, glyph: '◇' },
  { to: '/chat', key: 'nav.chat' as const, glyph: '✦' },
  { to: '/progress', key: 'nav.progress' as const, glyph: '↗' },
  { to: '/profile', key: 'nav.profile' as const, glyph: '◉' },
];

/**
 * Responsive shell:
 *   - desktop ≥ 900px: left sidebar
 *   - tablet/mobile: top bar with the AI chat icon visually elevated
 */
export function Shell() {
  const theme = useTheme();
  const t = useT();
  const isDesktop = typeof window !== 'undefined' ? window.innerWidth >= 900 : true;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isDesktop ? '260px 1fr' : '1fr',
        minHeight: '100vh',
        background: theme.colors.background,
      }}
    >
      <nav
        style={{
          padding: 24,
          borderRight: isDesktop ? `1px solid ${theme.colors.border}` : 'none',
          borderBottom: !isDesktop ? `1px solid ${theme.colors.border}` : 'none',
          background: `linear-gradient(180deg, ${theme.gradients.hero[0]}, ${theme.gradients.hero[1]})`,
          display: 'flex',
          flexDirection: isDesktop ? 'column' : 'row',
          alignItems: isDesktop ? 'stretch' : 'center',
          gap: 12,
          position: isDesktop ? 'sticky' : 'static',
          top: 0,
          height: isDesktop ? '100vh' : 'auto',
        }}
      >
        {isDesktop && (
          <div style={{ marginBottom: 24 }}>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: -0.5,
                background: `linear-gradient(90deg, ${theme.gradients.accent[0]}, ${theme.gradients.accent[1]})`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              FitS
            </div>
            <div style={{ fontSize: 12, color: theme.colors.textSubtle, marginTop: 2 }}>
              {t('app.tagline')}
            </div>
          </div>
        )}

        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            style={({ isActive }) => ({
              textDecoration: 'none',
              color: isActive ? theme.colors.accent : theme.colors.textMuted,
              padding: '10px 14px',
              borderRadius: 12,
              fontWeight: 600,
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              background: isActive ? theme.colors.accentMuted : 'transparent',
              border: `1px solid ${isActive ? theme.colors.accent : 'transparent'}`,
              transition: 'all 220ms var(--transition-base)',
              ...(item.to === '/chat' && {
                boxShadow: `0 0 24px -6px ${theme.colors.aiGlow}`,
              }),
            })}
          >
            <span style={{ fontSize: 18 }}>{item.glyph}</span>
            {isDesktop && t(item.key)}
          </NavLink>
        ))}
      </nav>

      <motion.main
        key={typeof window !== 'undefined' ? window.location.pathname : 'page'}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        style={{ padding: '32px 36px', maxWidth: 1280, width: '100%', margin: '0 auto' }}
      >
        <Outlet />
      </motion.main>
    </div>
  );
}
