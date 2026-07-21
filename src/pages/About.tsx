import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Hospital,
  Star,
  Heart,
  Lightbulb,
  ChevronRight,
  Calendar,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { doctors } from '@/data';
import { useApp } from '@/context/AppContext';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const timeline = [
  { year: '2010', title: 'Founded', description: 'Meridian Health Clinic opened its doors with a team of 5 physicians and a vision for world-class healthcare.' },
  { year: '2013', title: 'First Expansion', description: 'Expanded to include dermatology and neurology departments, doubling our patient capacity.' },
  { year: '2016', title: 'Technology Upgrade', description: 'Invested in state-of-the-art diagnostic equipment and launched our digital patient portal.' },
  { year: '2019', title: 'Award Win', description: 'Received the National Healthcare Excellence Award for outstanding patient satisfaction.' },
  { year: '2022', title: 'New Wing', description: 'Opened a new surgical wing with advanced operating rooms and recovery suites.' },
];

const values = [
  { icon: Star, titleEn: 'Excellence', titleAr: 'التميز', descriptionEn: 'We strive for the highest standards in every aspect of patient care, continuously improving our practices.', descriptionAr: 'نسعى لأعلى المعايير في كل جانب من جوانب رعاية المرضى، ونحسّن ممارساتنا باستمرار.' },
  { icon: Heart, titleEn: 'Compassion', titleAr: 'التعاطف', descriptionEn: 'We treat every patient with genuine care, empathy, and respect, making comfort our priority.', descriptionAr: 'نتعامل مع كل مريض بعناية حقيقية وتعاطف واحترام، ونجعل الراحة أولويتنا.' },
  { icon: Lightbulb, titleEn: 'Innovation', titleAr: 'الابتكار', descriptionEn: 'We embrace new technologies and medical advancements to provide cutting-edge treatments.', descriptionAr: 'نتبنى التقنيات الجديدة والتطورات الطبية لتقديم علاجات متطورة.' },
];

export default function About() {
  const { t, isRtl } = useApp();
  const leadership = doctors.slice(0, 3);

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
            <span className="text-white font-medium">{t('About', 'من نحن')}</span>
          </nav>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {t('About Meridian Health', 'عن ميريديان هيلث')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 max-w-2xl text-lg text-white/80"
          >
            {t(
              'Dedicated to providing world-class healthcare with compassion, excellence, and innovation since 2010.',
              'مكرسة لتقديم رعاية صحية عالمية المستوى بالتعاطف والتميز والابتكار منذ 2010.'
            )}
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
            >
              <SectionHeader
                badge={t('Our Story', 'قصتنا')}
                title={t('A Legacy of Care', 'إرث من الرعاية')}
                titleGradient
              />
              <div className="space-y-4 text-gray-600 dark:text-gray-400">
                <p>
                  {t(
                    'Founded in 2010, Meridian Health Clinic was born from a simple yet powerful vision: to create a healthcare facility where medical excellence meets genuine compassion. Our founders, a group of passionate physicians, believed that every patient deserves not just treatment, but a holistic healing experience.',
                    'تأسست عيادة ميريديان هيلث في 2010 من رؤية بسيطة لكنها قوية: إنشاء مرفق صحي يلتقي فيه التميز الطبي بالتعاطف الحقيقي. صانعونا، مجموعة من الأطباء المتحمسين، آمنوا بأن كل مريض يستحق ليس فقط العلاج، بل تجربة شفاء شاملة.'
                  )}
                </p>
                <p>
                  {t(
                    'Over the past decade, we have grown from a small clinic to a comprehensive medical center, serving thousands of patients each year. Our mission remains unchanged: to provide accessible, affordable, and exceptional healthcare to every person who walks through our doors.',
                    'على مدى العقد الماضي، نمونا من عيادة صغيرة إلى مركز طبي شامل، نخدم آلاف المرضى كل عام. مهمتنا لم تتغير: تقديم رعاية صحية في المتناول وبأسعار معقولة واستثنائية لكل شخص يعبر أبوابنا.'
                  )}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
            >
              <Card className="relative overflow-hidden bg-gradient-to-br from-sky-50 to-teal-50 dark:from-sky-950/30 dark:to-teal-950/30 p-10">
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6 rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500 p-6 shadow-lg shadow-sky-500/20">
                    <Hospital className="h-16 w-16 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {t('Meridian Health Clinic', 'عيادة ميريديان هيلث')}
                  </h3>
                  <p className="mt-2 text-gray-500 dark:text-gray-400">
                    {t('Established 2010', 'تأسست عام 2010')}
                  </p>
                  <div className="mt-6 grid grid-cols-3 gap-6">
                    <div>
                      <p className="text-3xl font-bold text-sky-600 dark:text-sky-400">15+</p>
                      <p className="text-xs text-gray-500">{t('Years', 'سنوات')}</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-teal-600 dark:text-teal-400">50+</p>
                      <p className="text-xs text-gray-500">{t('Doctors', 'أطباء')}</p>
                    </div>
                    <div>
                      <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">50k+</p>
                      <p className="text-xs text-gray-500">{t('Patients', 'مرضى')}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Our Values', 'قيمنا')}
            title={t('Mission & Values', 'المهمة والقيم')}
            centered
            titleGradient
            subtitle={t(
              'The principles that guide everything we do at Meridian Health.',
              'المبادئ التي توجه كل ما نفعله في ميريديان هيلث.'
            )}
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="grid gap-8 md:grid-cols-3"
          >
            {values.map((value) => (
              <motion.div key={value.titleEn} variants={fadeUp}>
                <Card hover className="h-full text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500 shadow-lg shadow-sky-500/20">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                    {t(value.titleEn, value.titleAr)}
                  </h3>
                  <p className="mt-3 text-gray-600 dark:text-gray-400">
                    {t(value.descriptionEn, value.descriptionAr)}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Our Journey', 'رحلتنا')}
            title={t('Milestones', 'الإنجازات')}
            centered
            titleGradient
          />
          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-sky-500 to-teal-500 md:left-1/2 md:-translate-x-1/2" />
            {timeline.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative mb-12 flex flex-col md:flex-row ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                <div className="ml-12 md:ml-0 md:w-1/2 md:px-12">
                  <Card hover className="h-full">
                    <Badge variant="primary" className="mb-2">{item.year}</Badge>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                  </Card>
                </div>
                <div className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-sky-500 bg-white dark:bg-gray-900 md:left-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Leadership */}
      <section className="bg-gray-50 py-20 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Leadership', 'القيادة')}
            title={t('Meet Our Leadership', 'تعرّف على قيادتنا')}
            centered
            titleGradient
          />
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="grid gap-8 md:grid-cols-3"
          >
            {leadership.map((doc) => (
              <motion.div key={doc.id} variants={fadeUp}>
                <Card hover className="overflow-hidden text-center">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    loading="lazy"
                    className="mx-auto h-32 w-32 rounded-2xl object-cover"
                  />
                  <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-gray-100">
                    {doc.name}
                  </h3>
                  <p className="text-sm text-sky-600 dark:text-sky-400">{doc.specialization}</p>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    {t(`${doc.experience} years experience`, `${doc.experience} سنوات خبرة`)}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Card className="relative overflow-hidden bg-gradient-to-br from-sky-600 to-teal-600 p-12 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white blur-3xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                {t('Join the Meridian Family', 'انضم لعائلة ميريديان')}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
                {t(
                  'Experience healthcare that puts you first. Book your appointment today.',
                  'جرّب رعاية صحية تضعك أولاً. احجز موعدك اليوم.'
                )}
              </p>
              <Link to="/appointment">
                <Button size="lg" className="mt-8 bg-white text-sky-600 hover:bg-gray-100 shadow-lg shadow-white/20">
                  <Calendar className="h-5 w-5" />
                  {t('Book Appointment', 'احجز موعد')}
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
