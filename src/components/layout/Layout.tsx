import { useState, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cross } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import { ScrollToTop } from '@/components/ui/ScrollToTop';

export default function Layout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const { t, language } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ScrollToTop />

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white dark:bg-slate-900"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
          >
            <div className="relative mb-6">
              {/* Outer ring pulse */}
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 h-20 w-20 rounded-full border-2 border-primary/30"
              />
              {/* Middle ring pulse */}
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
                className="absolute inset-2 h-16 w-16 rounded-full border-2 border-primary/20"
              />
              {/* Icon container */}
              <motion.div
                animate={{ scale: [1, 1.06, 1], rotate: [0, 3, -3, 0] }}
                transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
                className="relative h-20 w-20 rounded-2xl bg-gradient-premium flex items-center justify-center shadow-premium-lg"
              >
                <Cross className="w-9 h-9 text-white" />
              </motion.div>
            </div>

            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-2xl font-extrabold text-gradient tracking-tight"
            >
              {t('Meridian Health', 'ميريديان هيلث')}
            </motion.span>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-4 flex items-center gap-1.5"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  className="h-1.5 w-1.5 rounded-full bg-primary"
                />
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>

      <WhatsAppButton />
    </>
  );
}
