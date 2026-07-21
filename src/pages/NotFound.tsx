import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/Button';
import { ShieldOff, Home, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const FloatingCircle = ({
  size,
  x,
  y,
  delay,
}: {
  size: number;
  x: string;
  y: string;
  delay: number;
}) => (
  <motion.div
    className="absolute rounded-full bg-gradient-to-br from-sky-400/20 to-teal-400/20 dark:from-sky-500/10 dark:to-teal-500/10"
    style={{ width: size, height: size, left: x, top: y }}
    animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 4, repeat: Infinity, delay, ease: 'easeInOut' }}
  />
);

export default function NotFound() {
  const { t } = useApp();

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-50 px-4 dark:bg-gray-950">
      <FloatingCircle size={120} x="10%" y="15%" delay={0} />
      <FloatingCircle size={80} x="75%" y="10%" delay={1} />
      <FloatingCircle size={60} x="20%" y="70%" delay={0.5} />
      <FloatingCircle size={90} x="80%" y="65%" delay={1.5} />
      <FloatingCircle size={40} x="50%" y="5%" delay={2} />
      <FloatingCircle size={50} x="5%" y="45%" delay={0.8} />
      <FloatingCircle size={30} x="90%" y="40%" delay={1.2} />

      <div className="absolute left-1/4 top-1/3 h-2 w-2 rounded-full bg-sky-400/40 dark:bg-sky-500/30" />
      <div className="absolute right-1/3 top-1/4 h-1.5 w-1.5 rounded-full bg-teal-400/40 dark:bg-teal-500/30" />
      <div className="absolute bottom-1/3 left-1/3 h-1 w-1 rounded-full bg-emerald-400/40 dark:bg-emerald-500/30" />
      <div className="absolute bottom-1/4 right-1/4 h-2.5 w-2.5 rounded-full bg-violet-400/30 dark:bg-violet-500/20" />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        className="relative z-10 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-6"
        >
          <span className="bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 bg-clip-text text-[10rem] font-extrabold leading-none text-transparent sm:text-[12rem]">
            404
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500 text-white shadow-lg shadow-sky-500/25"
        >
          <ShieldOff className="h-10 w-10" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl"
        >
          {t('Page Not Found', 'الصفحة غير موجودة')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mx-auto mb-10 max-w-md text-gray-600 dark:text-gray-400"
        >
          {t(
            "The page you're looking for doesn't exist or has been moved.",
            'الصفحة التي تبحث عنها غير موجودة أو تم نقلها.'
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link to="/">
            <Button size="lg" icon={<Home className="h-5 w-5" />}>
              {t('Go Home', 'الرئيسية')}
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary" size="lg" icon={<Headphones className="h-5 w-5" />}>
              {t('Contact Support', 'اتصل بالدعم')}
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
