import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  Star,
  Clock,
  Globe,
  GraduationCap,
  Award,
  Calendar,
  Stethoscope,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { doctors, departments } from '@/data';
import { useApp } from '@/context/AppContext';
import type { Doctor } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Doctors() {
  const { t, isRtl } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      const matchesSearch =
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specialization.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === 'all' || doc.department === selectedDept;
      return matchesSearch && matchesDept;
    });
  }, [searchQuery, selectedDept]);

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
            <span className="text-white font-medium">{t('Doctors', 'الأطباء')}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {t('Our Medical Team', 'فريقنا الطبي')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-2xl text-lg text-white/80"
          >
            {t(
              'Meet our team of world-class physicians dedicated to your health and well-being.',
              'تعرّف على فريقنا من الأطباء على مستوى العالم المكرمين لصحتك ورفاهيتك.'
            )}
          </motion.p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            <div className="relative max-w-xl">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={t('Search doctors by name or specialization...', 'ابحث عن الأطباء بالاسم أو التخصص...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-gray-900 shadow-sm transition-all focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedDept('all')}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  selectedDept === 'all'
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-500/25'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
                }`}
              >
                {t('All', 'الكل')}
              </button>
              {departments.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDept(dept.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    selectedDept === dept.id
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-500/25'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700'
                  }`}
                >
                  {dept.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctor Cards */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredDoctors.length === 0 ? (
            <div className="py-20 text-center">
              <Stethoscope className="mx-auto h-16 w-16 text-gray-300 dark:text-gray-600" />
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                {t('No doctors found matching your search.', 'لم يتم العثور على أطباء يطابقون بحثك.')}
              </p>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredDoctors.map((doc) => {
                return (
                  <motion.div key={doc.id} variants={fadeUp}>
                    <Card
                      hover
                      className="cursor-pointer overflow-hidden"
                      onClick={() => setSelectedDoctor(doc)}
                    >
                      <img
                        src={doc.image}
                        alt={doc.name}
                        loading="lazy"
                        className="h-48 w-full rounded-2xl object-cover"
                      />
                      <div className="mt-4">
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                            {doc.name}
                          </h3>
                        </div>
                        <p className="text-sm text-sky-600 dark:text-sky-400">{doc.specialization}</p>
                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                          {t('Experience:', 'الخبرة:')} {doc.experience} {t('years', 'سنوات')}
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                              {doc.rating}
                            </span>
                          </div>
                          <span className="text-xs text-gray-400">
                            ({doc.reviews} {t('reviews', 'تقييمات')})
                          </span>
                        </div>

                        <div className="mt-3 flex flex-wrap gap-1">
                          {doc.languages.map((lang) => (
                            <Badge key={lang} variant="info" className="text-[10px]">
                              {lang}
                            </Badge>
                          ))}
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                doc.available ? 'bg-emerald-500' : 'bg-red-500'
                              }`}
                            />
                            <span className="text-xs text-gray-600 dark:text-gray-400">
                              {doc.available ? t('Available', 'متاح') : t('Unavailable', 'غير متاح')}
                            </span>
                          </div>
                          <Button size="sm">
                            <Calendar className="h-3.5 w-3.5" />
                            {t('Book', 'احجز')}
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* Doctor Modal */}
      <Modal
        isOpen={!!selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        title={selectedDoctor?.name}
        size="lg"
      >
        {selectedDoctor && (
          <div className="max-h-[70vh] overflow-y-auto">
            <div className="flex flex-col gap-6 sm:flex-row">
              <div className="shrink-0">
                <img
                  src={selectedDoctor.image}
                  alt={selectedDoctor.name}
                  loading="lazy"
                  className="h-40 w-40 rounded-2xl object-cover"
                />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                  {selectedDoctor.name}
                </h3>
                <p className="text-sky-600 dark:text-sky-400">{selectedDoctor.specialization}</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold">{selectedDoctor.rating}</span>
                    <span className="text-xs text-gray-400">({selectedDoctor.reviews})</span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {selectedDoctor.experience} {t('years experience', 'سنوات خبرة')}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      selectedDoctor.available ? 'bg-emerald-500' : 'bg-red-500'
                    }`}
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedDoctor.available
                      ? t('Available for appointments', 'متاح للمواعيد')
                      : t('Currently unavailable', 'غير متاح حالياً')}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                  <Clock className="h-4 w-4 text-sky-500" />
                  {t('About', 'نبذة')}
                </h4>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {selectedDoctor.bio}
                </p>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                  <GraduationCap className="h-4 w-4 text-sky-500" />
                  {t('Education', 'التعليم')}
                </h4>
                <ul className="mt-2 space-y-1">
                  {selectedDoctor.education.map((edu) => (
                    <li key={edu} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="h-1 w-1 rounded-full bg-sky-500" />
                      {edu}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                  <Award className="h-4 w-4 text-sky-500" />
                  {t('Certifications', 'الشهادات')}
                </h4>
                <ul className="mt-2 space-y-1">
                  {selectedDoctor.certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="h-1 w-1 rounded-full bg-teal-500" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-gray-100">
                  <Globe className="h-4 w-4 text-sky-500" />
                  {t('Languages', 'اللغات')}
                </h4>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedDoctor.languages.map((lang) => (
                    <Badge key={lang} variant="info">{lang}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Link to="/appointment" className="flex-1">
                <Button className="w-full">
                  <Calendar className="h-4 w-4" />
                  {t('Book Appointment', 'احجز موعد')}
                </Button>
              </Link>
              <Button variant="secondary" onClick={() => setSelectedDoctor(null)}>
                {t('Close', 'إغلاق')}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
