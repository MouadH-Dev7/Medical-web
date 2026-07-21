import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronDown,
  Heart,
  Sparkles,
  Brain,
  Bone,
  Baby,
  Syringe,
  Stethoscope,
  Users,
} from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { departments, doctors } from '@/data';
import { useApp } from '@/context/AppContext';

const iconMap: Record<string, React.ReactNode> = {
  Heart: <Heart className="h-6 w-6" />,
  Sparkles: <Sparkles className="h-6 w-6" />,
  Brain: <Brain className="h-6 w-6" />,
  Bone: <Bone className="h-6 w-6" />,
  Baby: <Baby className="h-6 w-6" />,
  Syringe: <Syringe className="h-6 w-6" />,
};

export default function Departments() {
  const { t, isRtl } = useApp();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-teal-500 to-emerald-500 py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:20px_20px]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/80">
            <Link to="/" className="hover:text-white transition-colors">{t('Home', 'الرئيسية')}</Link>
            <ChevronRight className={`h-4 w-4 ${isRtl ? 'rotate-180' : ''}`} />
            <span className="text-white">{t('Departments', 'الأقسام')}</span>
          </nav>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">{t('Our Departments', 'أقسامنا')}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            {t('Comprehensive medical care across specialized departments', 'رعاية طبية شاملة عبر أقسام متخصصة')}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t('Medical', 'طبي')}
          title={t('Specialized Medical Departments', 'الأقسام الطبية المتخصصة')}
          subtitle={t(
            'Our departments are staffed by board-certified specialists using the latest diagnostic and treatment technologies.',
            'أقسامنا يقودها أطباء متخصصون معتمدون يستخدمون أحدث تقنيات التشخيص والعلاج.'
          )}
          centered
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept, index) => {
            const deptDoctors = doctors.filter((d) => d.department === dept.id);
            const isExpanded = expandedId === dept.id;

            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                layout
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-xl dark:border-gray-700 dark:bg-gray-900"
                >
                  <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-5" style={{ backgroundColor: dept.color }} />

                  <div className="p-6">
                    <div className="mb-4 flex items-start justify-between">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl"
                        style={{ backgroundColor: `${dept.color}15` }}
                      >
                        <div style={{ color: dept.color }}>
                          {iconMap[dept.icon] || <Stethoscope className="h-6 w-6" />}
                        </div>
                      </div>
                      <Badge variant="info" className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {dept.doctorCount} {t('Doctors', 'أطباء')}
                      </Badge>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {t(dept.name, dept.nameAr)}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      {t(dept.description, dept.descriptionAr)}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {dept.services.slice(0, 3).map((svc) => (
                        <span
                          key={svc}
                          className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                        >
                          {svc}
                        </span>
                      ))}
                      {dept.services.length > 3 && (
                        <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-500 dark:bg-gray-800">
                          +{dept.services.length - 3}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggle(dept.id)}
                      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-750"
                    >
                      {isExpanded ? t('Show Less', 'عرض أقل') : t('View Details', 'عرض التفاصيل')}
                      <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </button>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-gray-100 bg-gray-50 px-6 py-5 dark:border-gray-800 dark:bg-gray-800/50">
                          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500">
                            {t('All Services', 'جميع الخدمات')}
                          </h4>
                          <div className="mb-5 flex flex-wrap gap-2">
                            {dept.services.map((svc) => (
                              <span
                                key={svc}
                                className="rounded-full px-3 py-1.5 text-xs font-medium text-white"
                                style={{ backgroundColor: dept.color }}
                              >
                                {svc}
                              </span>
                            ))}
                          </div>

                          {deptDoctors.length > 0 && (
                            <>
                              <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500">
                                {t('Doctors in this Department', 'أطباء هذا القسم')}
                              </h4>
                              <div className="space-y-3">
                                {deptDoctors.map((doc) => (
                                  <div key={doc.id} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm dark:bg-gray-900">
                                    <img src={doc.image} alt={doc.name} loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                                    <div className="flex-1">
                                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{doc.name}</p>
                                      <p className="text-xs text-gray-500">{doc.specialization}</p>
                                    </div>
                                    <Badge variant={doc.available ? 'success' : 'danger'} dot>
                                      {doc.available ? t('Available', 'متاح') : t('Unavailable', 'غير متاح')}
                                    </Badge>
                                  </div>
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white px-12 py-8 shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500">
              <Stethoscope className="h-7 w-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t("Can't find what you're looking for?", 'لا تجد ما تبحث عنه؟')}
            </h3>
            <p className="text-gray-500 dark:text-gray-400">
              {t('Our team is here to help you find the right specialist.', 'فريقنا هنا لمساعدتك في العثور على المتخصص المناسب.')}
            </p>
            <Button as="a">
              <Link to="/contact" className="flex items-center gap-2">
                {t('Contact Us', 'اتصل بنا')}
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
