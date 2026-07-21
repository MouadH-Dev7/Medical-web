import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Cross, Globe, Sun, Moon, Menu, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useScrollDirection } from '@/hooks';

const navLinks = [
  { en: 'Home', ar: 'الرئيسية', href: '/' },
  { en: 'About', ar: 'عنا', href: '/about' },
  { en: 'Doctors', ar: 'الأطباء', href: '/doctors' },
  { en: 'Services', ar: 'الخدمات', href: '/services' },
  { en: 'Departments', ar: 'الأقسام', href: '/departments' },
  { en: 'Blog', ar: 'المدونة', href: '/blog' },
  { en: 'Contact', ar: 'اتصل بنا', href: '/contact' },
];

export default function Navbar() {
  const { t, language, toggleLanguage, toggleTheme, theme } = useApp();
  const { scrollDirection, isAtTop } = useScrollDirection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const hidden = scrollDirection === 'down' && !isAtTop;

  return (
    <>
      <motion.nav
        initial={false}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isAtTop
            ? 'bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl'
            : 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl shadow-[0_1px_3px_rgba(0,0,0,0.04),0_4px_24px_rgba(14,165,233,0.04)]'
        }`}
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[4.5rem]">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-premium flex items-center justify-center shadow-premium group-hover:shadow-glow-primary transition-shadow duration-500">
                <Cross className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-gradient tracking-tight">
                {t('Meridian', 'ميريديان')}
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`relative px-4 py-2 text-[0.8rem] font-medium rounded-lg transition-colors duration-200 ${
                      isActive
                        ? 'text-primary'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                    }`}
                  >
                    {t(link.en, link.ar)}
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute inset-0 bg-primary/8 dark:bg-primary/15 rounded-lg -z-10"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={toggleLanguage}
                className="relative w-10 h-10 rounded-xl border border-gray-200/60 dark:border-gray-700/40 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-primary/40 dark:hover:border-primary/40 hover:text-primary transition-all duration-300"
                aria-label={t('Toggle language', 'تغيير اللغة')}
              >
                <Globe className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 text-[9px] font-bold text-primary bg-white dark:bg-gray-900 rounded-full px-1">
                  {language === 'en' ? 'EN' : 'AR'}
                </span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={toggleTheme}
                className="w-10 h-10 rounded-xl border border-gray-200/60 dark:border-gray-700/40 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-primary/40 dark:hover:border-primary/40 hover:text-primary transition-all duration-300"
                aria-label={t('Toggle theme', 'تغيير المظهر')}
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </motion.button>

              <Link
                to="/appointment"
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-premium text-white text-[0.8rem] font-semibold shadow-premium hover:shadow-glow-primary hover:scale-[1.03] transition-all duration-300"
              >
                {t('Book Appointment', 'احجز موعد')}
              </Link>

              <motion.button
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileOpen(true)}
                className="lg:hidden w-10 h-10 rounded-xl border border-gray-200/60 dark:border-gray-700/40 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:border-primary/40 hover:text-primary transition-all duration-300"
                aria-label={t('Open menu', 'فتح القائمة')}
              >
                <Menu className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
            />

            <motion.div
              initial={{ x: language === 'ar' ? 300 : -300 }}
              animate={{ x: 0 }}
              exit={{ x: language === 'ar' ? 300 : -300 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className={`fixed top-0 ${
                language === 'ar' ? 'right-0' : 'left-0'
              } bottom-0 w-72 z-50 bg-white dark:bg-gray-900 shadow-2xl lg:hidden`}
              dir={language === 'ar' ? 'rtl' : 'ltr'}
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-premium flex items-center justify-center">
                    <Cross className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-lg font-extrabold text-gradient">
                    {t('Meridian', 'ميريديان')}
                  </span>
                </Link>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMobileOpen(false)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-gray-700 dark:hover:text-gray-200"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              <div className="p-4 space-y-1">
                {navLinks.map((link, i) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-light'
                            : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                        }`}
                      >
                        {t(link.en, link.ar)}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 dark:border-gray-800">
                <Link
                  to="/appointment"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-premium text-white text-sm font-semibold shadow-premium"
                >
                  {t('Book Appointment', 'احجز موعد')}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
