import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';
import { useTheme } from '../theme/ThemeProvider';

interface Props extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
}

export function GlassCard({ children, style, ...rest }: Props) {
  const theme = useTheme();
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
      style={{
        position: 'relative',
        borderRadius: theme.radius.lg,
        padding: 24,
        background: `linear-gradient(180deg, ${theme.gradients.cardSheen[0]}, ${theme.gradients.cardSheen[1]})`,
        backdropFilter: 'blur(18px) saturate(140%)',
        WebkitBackdropFilter: 'blur(18px) saturate(140%)',
        border: `1px solid ${theme.colors.border}`,
        boxShadow: theme.shadows.card,
        color: theme.colors.text,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}
