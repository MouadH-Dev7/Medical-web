import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Cross,
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from '@/components/common/SocialIcons';
import { useApp } from '@/context/AppContext';

const quickLinks = [
  { en: 'About Us', ar: 'عنا', href: '/about' },
  { en: 'Our Doctors', ar: 'أطباؤنا', href: '/doctors' },
  { en: 'Services', ar: 'الخدمات', href: '/services' },
  { en: 'Departments', ar: 'الأقسام', href: '/departments' },
  { en: 'Blog', ar: 'المدونة', href: '/blog' },
  { en: 'Contact Us', ar: 'اتصل بنا', href: '/contact' },
];

const services = [
  { en: 'General Checkup', ar: 'فحص عام', href: '/services' },
  { en: 'Cardiology', ar: 'أمراض القلب', href: '/services' },
  { en: 'Dental Care', ar: 'العناية بالأسنان', href: '/services' },
  { en: 'Eye Care', ar: 'العناية بالعيون', href: '/services' },
  { en: 'Orthopedics', ar: 'جراحة العظام', href: '/services' },
  { en: 'Pediatrics', ar: 'طب الأطفال', href: '/services' },
];

const socialLinks = [
  { icon: FacebookIcon, href: '#', label: 'Facebook' },
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
  { icon: LinkedinIcon, href: '#', label: 'Linkedin' },
  { icon: YoutubeIcon, href: '#', label: 'Youtube' },
];

export default function Footer() {
  const { t, language } = useApp();
  const isRtl = language === 'ar';

  return (
    <footer className="relative bg-[#0B1120] text-gray-400" dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* Subtle mesh */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-[20%] h-64 w-64 rounded-full bg-primary/[0.03] blur-[100px]" />
        <div className="absolute bottom-0 right-[20%] h-64 w-64 rounded-full bg-secondary/[0.03] blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-premium flex items-center justify-center shadow-premium">
                <Cross className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-extrabold text-gradient tracking-tight">
                {t('Meridian', 'ميريديان')}
              </span>
            </Link>
            <p className="text-sm text-gray-400/80 leading-relaxed mb-6">
              {t(
                'Providing exceptional healthcare services with compassion and innovation. Your health is our priority.',
                'نقدم خدمات رعاية صحية استثنائية برحمة وابتكار. صحتك هي أولويتنا.',
              )}
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-primary/15 flex items-center justify-center text-gray-400 hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5 text-sm">
              {t('Quick Links', 'روابط سريعة')}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <motion.div
                    whileHover={{ x: isRtl ? -3 : 3 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Link
                      to={link.href}
                      className="inline-flex items-center gap-1.5 text-sm text-gray-400/80 hover:text-primary transition-colors duration-300"
                    >
                      <ArrowRight
                        className={`w-3 h-3 opacity-50 ${isRtl ? 'rotate-180' : ''}`}
                      />
                      {t(link.en, link.ar)}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5 text-sm">
              {t('Services', 'الخدمات')}
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.en}>
                  <motion.div
                    whileHover={{ x: isRtl ? -3 : 3 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Link
                      to={service.href}
                      className="inline-flex items-center gap-1.5 text-sm text-gray-400/80 hover:text-primary transition-colors duration-300"
                    >
                      <ArrowRight
                        className={`w-3 h-3 opacity-50 ${isRtl ? 'rotate-180' : ''}`}
                      />
                      {t(service.en, service.ar)}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-5 text-sm">
              {t('Contact Info', 'معلومات الاتصال')}
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400/80">
                  {t(
                    '123 Healthcare Avenue, Medical City, NY 10001',
                    '123 شارع الرعاية الصحية، المدينة الطبية، نيويورك 10001',
                  )}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-sm text-gray-400/80 hover:text-primary transition-colors duration-300"
                >
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href="mailto:info@meridianhealth.com"
                  className="text-sm text-gray-400/80 hover:text-primary transition-colors duration-300"
                >
                  info@meridianhealth.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div className="text-sm text-gray-400/80">
                  <p>{t('Mon - Fri: 8:00 AM - 8:00 PM', 'الإثنين - الجمعة: ٨ صباحاً - ٨ مساءً')}</p>
                  <p>{t('Sat: 9:00 AM - 5:00 PM', 'السبت: ٩ صباحاً - ٥ مساءً')}</p>
                  <p>{t('Sun: Closed', 'الأحد: مغلق')}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/[0.06]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div>
              <h4 className="text-white text-sm font-semibold mb-3">
                {t('Subscribe to Our Newsletter', 'اشترك في نشرتنا البريدية')}
              </h4>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="email"
                    placeholder={t('Enter your email', 'أدخل بريدك الإلكتروني')}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all duration-300"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-premium text-white text-sm font-semibold shadow-premium hover:shadow-glow-primary transition-all duration-300 shrink-0"
                >
                  {t('Subscribe', 'اشتراك')}
                </motion.button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            {t('Meridian Health. All rights reserved.', 'ميريديان هيلث. جميع الحقوق محفوظة.')}
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="hover:text-primary transition-colors duration-300"
            >
              {t('Privacy Policy', 'سياسة الخصوصية')}
            </Link>
            <span className="text-white/10">|</span>
            <Link
              to="/terms"
              className="hover:text-primary transition-colors duration-300"
            >
              {t('Terms', 'الشروط')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
