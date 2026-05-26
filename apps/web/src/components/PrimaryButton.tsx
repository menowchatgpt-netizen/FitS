import { motion, type HTMLMotionProps } from 'framer-motion';
import { useTheme } from '../theme/ThemeProvider';

interface Props extends Omit<HTMLMotionProps<'button'>, 'children'> {
  label: string;
  variant?: 'accent' | 'ghost';
}

export function PrimaryButton({ label, variant = 'accent', style, ...rest }: Props) {
  const theme = useTheme();
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...rest}
      style={{
        cursor: 'pointer',
        border: 'none',
        padding: '14px 24px',
        borderRadius: 999,
        fontSize: 15,
        fontWeight: 700,
        letterSpacing: 0.2,
        ...(variant === 'accent'
          ? {
              color: theme.name === 'dark' ? '#06070A' : '#FFFFFF',
              background: `linear-gradient(135deg, ${theme.gradients.accent[0]}, ${theme.gradients.accent[1]})`,
            }
          : {
              color: theme.colors.text,
              background: 'transparent',
              border: `1px solid ${theme.colors.borderStrong}`,
            }),
        ...style,
      }}
    >
      {label}
    </motion.button>
  );
}
