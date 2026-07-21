import { type FC, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

type ScrollToTopProps = {
  className?: string;
  threshold?: number;
};

export const ScrollToTop: FC<ScrollToTopProps> = ({
  className = '',
  threshold = 300,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > threshold);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToTop}
          className={[
            'fixed bottom-8 right-8 z-40',
            'flex h-12 w-12 items-center justify-center rounded-full',
            'bg-gradient-to-br from-sky-500 to-teal-500 text-white',
            'shadow-lg shadow-sky-500/30 hover:shadow-xl hover:shadow-sky-500/40',
            'transition-shadow duration-300',
            'focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:ring-offset-2 dark:focus:ring-offset-gray-900',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
