import { type FC } from 'react';
import { motion } from 'framer-motion';

type SectionHeaderProps = {
  badge?: string;
  title: string;
  titleGradient?: boolean;
  subtitle?: string;
  centered?: boolean;
  className?: string;
};

export const SectionHeader: FC<SectionHeaderProps> = ({
  badge,
  title,
  titleGradient = false,
  subtitle,
  centered = false,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={[
        'mb-14 max-w-3xl',
        centered ? 'mx-auto text-center' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {badge && (
        <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:bg-primary/20">
          <span className="h-1 w-1 rounded-full bg-primary" />
          {badge}
        </span>
      )}
      <h2
        className={[
          'text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.6rem] leading-tight',
          titleGradient
            ? 'text-gradient-vivid'
            : 'text-gray-900 dark:text-gray-50',
        ].join(' ')}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-gray-500 dark:text-gray-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
