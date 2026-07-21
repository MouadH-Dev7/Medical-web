import { type FC, type ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type CardPadding = 'none' | 'sm' | 'md' | 'lg';

type CardProps = HTMLMotionProps<'div'> & {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  padding?: CardPadding;
};

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6 lg:p-7',
  lg: 'p-8 lg:p-10',
};

export const Card: FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  glass = false,
  padding = 'md',
  ...props
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={[
        'rounded-2xl transition-all duration-300',
        glass
          ? 'bg-white/60 dark:bg-gray-900/60 backdrop-blur-2xl border border-white/30 dark:border-gray-700/20 shadow-inner-glow'
          : 'bg-white dark:bg-gray-900/80 border border-gray-100 dark:border-gray-800/60',
        hover
          ? 'shadow-premium hover:shadow-premium-hover cursor-pointer'
          : 'shadow-premium',
        paddingClasses[padding],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </motion.div>
  );
};
