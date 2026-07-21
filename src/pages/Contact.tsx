import { useState } from 'react';
import { useApp } from '@/hooks/useApp';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  ChevronRight,
  Home,
} from 'lucide-react';
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from '@/components/common/SocialIcons';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
};

const contactCards = [
  {
    icon: MapPin,
    titleKey: ['Location', 'الموقع'],
    lines: ['123 Medical Center Drive', 'Healthcare City, HC 12345'],
    color: 'from-sky-500 to-blue-600',
  },
  {
    icon: Phone,
    titleKey: ['Phone', 'الهاتف'],
    lines: ['+1 (555) 123-4567', 'Emergency: 911'],
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Mail,
    titleKey: ['Email', 'البريد الإلكتروني'],
    lines: ['info@meridianhealth.com'],
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: Clock,
    titleKey: ['Hours', 'الساعات'],
    lines: ['Mon-Fri: 8AM-6PM', 'Sat: 9AM-2PM', 'Sun: Emergency Only'],
    color: 'from-amber-500 to-orange-600',
  },
  {
    icon: MessageCircle,
    titleKey: ['WhatsApp', 'واتساب'],
    lines: ['+1 (555) 987-6543'],
    color: 'from-green-500 to-emerald-600',
  },
];

const socialLinks = [
  { icon: FacebookIcon, href: '#', label: 'Facebook' },
  { icon: TwitterIcon, href: '#', label: 'Twitter' },
  { icon: InstagramIcon, href: '#', label: 'Instagram' },
  { icon: LinkedinIcon, href: '#', label: 'LinkedIn' },
  { icon: YoutubeIcon, href: '#', label: 'YouTube' },
];

export default function Contact() {
  const { t, isRtl } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-teal-600 to-emerald-600 py-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDJ2LTJoMzRtMC00SDJ2MmgzNHptMC00SDJ2MmgzNHptMC00SDJ2MmgzNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/70">
            <Link to="/" className="flex items-center gap-1 hover:text-white transition-colors">
              <Home className="h-4 w-4" />
              {t('Home', 'الرئيسية')}
            </Link>
            <ChevronRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
            <span className="text-white">{t('Contact', 'اتصل بنا')}</span>
          </nav>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            {t('Contact Us', 'اتصل بنا')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            {t(
              "We'd love to hear from you. Get in touch with our team.",
              'نحب أن نسمع منك. تواصل مع فريقنا.'
            )}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <SectionHeader
              badge={t('Get in Touch', 'تواصل معنا')}
              title={t('Send Us a Message', 'أرسل لنا رسالة')}
              titleGradient
              subtitle={t(
                'Fill out the form and our team will respond within 24 hours',
                'املأ النموذج وسيرد فريقنا خلال 24 ساعة'
              )}
            />
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('Full Name', 'الاسم الكامل')}
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder={t('John Doe', 'محمد أحمد')}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('Email', 'البريد الإلكتروني')}
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('Phone', 'الهاتف')}
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t('Subject', 'الموضوع')}
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder={t('How can we help?', 'كيف يمكننا المساعدة؟')}
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('Message', 'الرسالة')}
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t('Write your message here...', 'اكتب رسالتك هنا...')}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                />
              </div>
              <Button type="submit" size="lg" icon={<Send className="h-4 w-4" />}>
                {t('Send Message', 'إرسال الرسالة')}
              </Button>
            </form>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactCards.map((card) => (
              <Card key={card.titleKey[0]} hover className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${card.color} text-white`}
                >
                  <card.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {t(card.titleKey[0], card.titleKey[1])}
                  </h3>
                  {card.lines.map((line, i) => (
                    <p key={i} className="text-sm text-gray-600 dark:text-gray-400">
                      {line}
                    </p>
                  ))}
                </div>
              </Card>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="flex h-64 items-center justify-center bg-gray-100 dark:bg-gray-800">
            <div className="text-center">
              <MapPin className="mx-auto mb-3 h-12 w-12 text-gray-400" />
              <p className="text-lg font-medium text-gray-600 dark:text-gray-300">
                {t('Interactive Map', 'خطة تفاعلية')}
              </p>
              <p className="text-sm text-gray-400">
                {t('123 Medical Center Drive, Healthcare City', '123 طريق المركز الطبي، مدينة الرعاية الصحية')}
              </p>
            </div>
          </Card>
        </motion.div>

        <div className="mt-12 flex justify-center gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              aria-label={social.label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 transition-all hover:border-sky-500 hover:bg-sky-50 hover:text-sky-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-sky-500 dark:hover:bg-sky-950"
            >
              <social.icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
