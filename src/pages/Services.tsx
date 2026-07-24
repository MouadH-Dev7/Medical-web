
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Check,
  Calendar,
  Stethoscope,
  HeartPulse,
  Sparkles,
  Brain,
  Baby,
  Bone,
  Clock,
  DollarSign,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { services, departments } from '@/data';
import { useApp } from '@/hooks/useApp';

const serviceIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope,
  HeartPulse,
  Sparkles,
  Brain,
  Baby,
  Bone,
};

function getServiceIcon(iconName: string) {
  return serviceIconMap[iconName] || Stethoscope;
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Services() {
  const { t, isRtl } = useApp();

  function getDeptName(deptId: string) {
    const dept = departments.find((d) => d.id === deptId);
    if (!dept) return deptId;
    return t(dept.name, dept.nameAr);
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-teal-600 to-emerald-600 py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/80">
            <Link to="/" className="hover:text-white transition-colors">{t('Home', 'الرئيسية')}</Link>
            <ChevronRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
            <span className="text-white font-medium">{t('Services', 'الخدمات')}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {t('Our Services', 'خدماتنا')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-2xl text-lg text-white/80"
          >
            {t(
              'Comprehensive healthcare services designed to keep you and your family healthy.',
              'خدمات صحية شاملة مصممة للحفاظ على صحتك وصحة عائلتك.'
            )}
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('What We Offer', 'ما نقدمه')}
            title={t('Comprehensive Healthcare Services', 'خدمات رعاية صحية شاملة')}
            centered
            titleGradient
            subtitle={t(
              'From routine check-ups to specialized treatments, we offer a full spectrum of medical services.',
              'من الفحوصات الروتينية إلى العلاجات المتخصصة، نقدم طيفاً كاملاً من الخدمات الطبية.'
            )}
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = getServiceIcon(service.icon);
              return (
                <motion.div key={service.id} variants={fadeUp}>
                  <Card hover className="flex h-full flex-col overflow-hidden">
                    {/* Icon Header */}
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500 p-4 shadow-lg shadow-sky-500/20">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                          {t(service.name, service.nameAr)}
                        </h3>
                        <Badge variant="primary" className="mt-1">
                          {getDeptName(service.department)}
                        </Badge>
                      </div>
                    </div>

                    <p className="mt-4 flex-1 text-sm text-gray-600 dark:text-gray-400">
                      {t(service.description, service.descriptionAr)}
                    </p>

                    {/* Price & Duration */}
                    <div className="mt-4 flex items-center gap-4">
                      <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 dark:bg-emerald-950/30">
                        <DollarSign className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                        <span className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                          {service.price}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 rounded-lg bg-sky-50 px-3 py-1.5 dark:bg-sky-950/30">
                        <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                        <span className="text-sm font-semibold text-sky-700 dark:text-sky-400">
                          {service.duration}
                        </span>
                      </div>
                    </div>

                    {/* Features */}
                    <ul className="mt-4 space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          {t(feature, service.featuresAr[idx])}
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="mt-6">
                      <Link to="/appointment">
                        <Button className="w-full">
                          <Calendar className="h-4 w-4" />
                          {t('Book This Service', 'احجز هذه الخدمة')}
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Custom Package CTA */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="relative overflow-hidden bg-gradient-to-br from-sky-600 to-teal-600 p-12 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {t('Need a Custom Package?', 'تحتاج حزمة مخصصة؟')}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
                {t(
                  'We can create a tailored healthcare package that meets your specific needs and budget.',
                  'يمكننا إنشاء باقة رعاية صحية مخصصة تلبي احتياجاتك وميزانيتك الخاصة.'
                )}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link to="/appointment">
                  <Button size="lg" className="bg-white text-sky-600 hover:bg-gray-100 shadow-lg shadow-white/20">
                    <Calendar className="h-5 w-5" />
                    {t('Book Appointment', 'احجز موعد')}
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="secondary" className="border-white text-white hover:bg-white/10">
                    {t('Contact Us', 'تواصل معنا')}
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
