import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Stethoscope,
  HeartPulse,
  Sparkles,
  Brain,
  Baby,
  Bone,
  Syringe,
  Shield,
  Clock,
  CalendarCheck,
  UserCheck,
  Cpu,
  Heart,
  Star,
  ArrowRight,
  Quote,
  CheckCircle,
  LayoutGrid,
  User,
  Scan,
  Bot,
  Radiation,
  FlaskConical,
  MapPin,
  FileText,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { useCounter } from '@/hooks';
import { useApp } from '@/hooks/useApp';
import { doctors, departments, testimonials, blogPosts, insurancePartners } from '@/data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const deptIconMap: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Heart,
  Sparkles,
  Brain,
  Bone,
  Baby,
  Syringe,
};

function getDeptIcon(icon: string) {
  return deptIconMap[icon] || Stethoscope;
}

const whyUsFeatures = [
  { icon: UserCheck, titleEn: 'Expert Doctors', titleAr: 'أطباء متخصصون', descEn: 'Board-certified physicians with decades of experience', descAr: 'أطباء معتمدون بعقود من الخبرة' },
  { icon: Cpu, titleEn: 'Modern Technology', titleAr: 'تكنولوجيا حديثة', descEn: 'State-of-the-art diagnostic and treatment equipment', descAr: 'أحدث معدات التشخيص والعلاج' },
  { icon: Clock, titleEn: '24/7 Emergency', titleAr: 'طوارئ على مدار الساعة', descEn: 'Round-the-clock emergency care when you need it most', descAr: 'رعاية طوارئ على مدار الساعة' },
  { icon: Shield, titleEn: 'Insurance Accepted', titleAr: 'التأمين مقبول', descEn: 'We work with all major insurance providers', descAr: 'نعمل مع جميع مزودي التأمين الرئيسيين' },
  { icon: CalendarCheck, titleEn: 'Online Booking', titleAr: 'حجز إلكتروني', descEn: 'Book appointments easily through our website', descAr: 'احجز مواعيدك بسهولة عبر موقعنا' },
  { icon: Heart, titleEn: 'Patient First', titleAr: 'المريض أولاً', descEn: 'Compassionate care centered around your needs', descAr: 'رعاية حانية تتمحور حول احتياجاتك' },
];

const appointmentSteps = [
  { icon: LayoutGrid, num: '01', titleEn: 'Choose Department', titleAr: 'اختر القسم', descEn: 'Select the medical department you need', descAr: 'اختر القسم الطبي الذي تحتاجه' },
  { icon: User, num: '02', titleEn: 'Select Doctor', titleAr: 'اختر الطبيب', descEn: 'Pick from our team of expert physicians', descAr: 'اختر من فريقنا من الأطباء المتخصصين' },
  { icon: CalendarCheck, num: '03', titleEn: 'Pick Date & Time', titleAr: 'اختر التاريخ والوقت', descEn: 'Choose a convenient date and time slot', descAr: 'اختر التاريخ والوقت المناسب لك' },
  { icon: CheckCircle, num: '04', titleEn: 'Get Confirmed', titleAr: 'احصل على التأكيد', descEn: 'Receive instant confirmation and reminders', descAr: 'احصل على تأكيد فوري وتذكيرات' },
];

const techItems = [
  { icon: Scan, titleEn: 'MRI & CT Scan', titleAr: 'التصوير بالرنين المغناطيسي والأشعة المقطعية', descEn: 'Advanced imaging for accurate diagnosis', descAr: 'تصوير متقدم لتشخيص دقيق' },
  { icon: Bot, titleEn: 'Robotic Surgery', titleAr: 'الجراحة الروبوتية', descEn: 'Minimally invasive procedures with precision', descAr: 'إجراءات طفيفة التوسع بدقة عالية' },
  { icon: Radiation, titleEn: 'Digital X-Ray', titleAr: 'الأشعة السينية الرقمية', descEn: 'Low-radiation, high-resolution imaging', descAr: 'تصوير عالي الدقة بإشعاع منخفض' },
  { icon: FlaskConical, titleEn: 'Lab & Diagnostics', titleAr: 'المختبر والتشخيصات', descEn: 'Comprehensive testing with rapid results', descAr: 'فحوصات شاملة بنتائج سريعة' },
];

export default function Home() {
  const { t } = useApp();

  const counter1 = useCounter(15);
  const counter2 = useCounter(50000);
  const counter3 = useCounter(30);
  const counter4 = useCounter(10);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white dark:bg-slate-900 pt-24 pb-20 lg:pt-32 lg:pb-28">
        {/* Mesh gradient background */}
        <div className="absolute inset-0 bg-mesh dark:bg-mesh-dark" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80 dark:to-slate-900/80" />

        {/* Decorative orbs */}
        <div className="absolute top-20 left-[10%] h-72 w-72 rounded-full bg-primary/[0.04] blur-[100px]" />
        <div className="absolute bottom-20 right-[10%] h-96 w-96 rounded-full bg-secondary/[0.04] blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-accent/[0.02] blur-[150px]" />

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <Badge variant="primary" className="mb-6 px-4 py-1.5 text-xs font-semibold tracking-wider">
                  {t('Welcome to Meridian Health', 'مرحباً بكم في ميريديان هيلث')}
                </Badge>
              </motion.div>

              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
                {t('Your Health,', 'صحتك,')}
                <span className="block mt-1 text-gradient-vivid">{t('Our Priority', 'أولويتنا')}</span>
              </h1>

              <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-gray-500 dark:text-gray-400">
                {t(
                  'Experience world-class healthcare with our team of expert physicians. We combine cutting-edge technology with compassionate care.',
                  'استمتع برعاية صحية على مستوى عالمي مع فريقنا من الأطباء المتخصصين. نجمع بين أحدث التقنيات والرعاية الحانية.'
                )}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/appointment">
                  <Button size="lg" icon={<CalendarCheck className="h-5 w-5" />}>
                    {t('Book Appointment', 'احجز موعد')}
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="secondary" icon={<Stethoscope className="h-5 w-5" />}>
                    {t('Our Services', 'خدماتنا')}
                  </Button>
                </Link>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="mt-10 flex items-center gap-3 rounded-2xl border border-sky-100 bg-sky-50/80 px-5 py-3 dark:border-sky-900/30 dark:bg-sky-950/30 backdrop-blur-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/20">
                  <Stethoscope className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">{t('Available 24/7', 'متاح على مدار الساعة')}</p>
                  <p className="text-lg font-bold text-sky-700 dark:text-sky-300">{t('Emergency Care', 'رعاية الطوارئ')}</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative hidden lg:block"
            >
              <div className="relative mx-auto w-full max-w-lg">
                {/* Floating decorative elements */}
                <motion.div
                  animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-8 -left-8 h-28 w-28 rounded-3xl bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-sm border border-primary/10"
                />
                <motion.div
                  animate={{ y: [6, -10, 6], rotate: [0, -3, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -bottom-8 -right-8 h-36 w-36 rounded-3xl bg-gradient-to-br from-secondary/10 to-secondary/5 backdrop-blur-sm border border-secondary/10"
                />
                <motion.div
                  animate={{ y: [4, -6, 4] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                  className="absolute top-1/3 -right-12 h-20 w-20 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 backdrop-blur-sm border border-accent/10"
                />
                <motion.div
                  animate={{ y: [-5, 7, -5], x: [-3, 3, -3] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute top-10 -right-4 h-14 w-14 rounded-xl bg-white dark:bg-gray-800 shadow-premium flex items-center justify-center"
                >
                  <HeartPulse className="h-6 w-6 text-red-500" />
                </motion.div>
                <motion.div
                  animate={{ y: [3, -5, 3], x: [2, -2, 2] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                  className="absolute bottom-16 -left-4 h-14 w-14 rounded-xl bg-white dark:bg-gray-800 shadow-premium flex items-center justify-center"
                >
                  <Sparkles className="h-6 w-6 text-amber-500" />
                </motion.div>

                {/* Main hero card */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/8 via-white to-secondary/8 dark:from-primary/5 dark:via-gray-900 dark:to-secondary/5 p-10 shadow-premium-lg border border-primary/10 dark:border-primary/5">
                  <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
                  <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-secondary/10 blur-3xl" />

                  <div className="relative flex flex-col items-center text-center">
                    <motion.div
                      animate={{ scale: [1, 1.03, 1] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="mb-6 rounded-[1.5rem] bg-gradient-to-br from-primary via-primary-dark to-secondary p-8 shadow-lg shadow-primary/20"
                    >
                      <Stethoscope className="h-20 w-20 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {t('Comprehensive Healthcare', 'رعاية صحية شاملة')}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                      {t('Excellence in every diagnosis', 'التمييز في كل تشخيص')}
                    </p>

                    <div className="mt-6 flex items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>{t('Certified', 'معتمد')}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>{t('Trusted', 'موثوق')}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>{t('24/7', 'طوال الوقت')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Statistics */}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { counter: counter1, suffix: '+', labelEn: 'Years Experience', labelAr: 'سنوات خبرة' },
              { counter: counter2, suffix: '+', labelEn: 'Patients Served', labelAr: 'مريض تم خدمتهم' },
              { counter: counter3, suffix: '+', labelEn: 'Expert Doctors', labelAr: 'طبيب متخصص' },
              { counter: counter4, suffix: '+', labelEn: 'Departments', labelAr: 'قسم طبي' },
            ].map((stat, i) => (
              <motion.div
                key={stat.labelEn}
                ref={stat.counter.ref}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-2xl border border-gray-100/80 dark:border-gray-800/60 bg-white dark:bg-gray-900/60 p-6 text-center shadow-premium backdrop-blur-sm"
              >
                <p className="text-3xl font-extrabold text-gradient-vivid sm:text-4xl">
                  {stat.counter.count.toLocaleString()}{stat.suffix}
                </p>
                <p className="mt-1.5 text-sm font-medium text-gray-400 dark:text-gray-500">{t(stat.labelEn, stat.labelAr)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-gray-50/50 to-white dark:from-slate-900 dark:via-gray-900/30 dark:to-slate-900" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Our Team', 'فريقنا')}
            title={t('Meet Our Expert Doctors', 'تعرّف على أطبائنا المتخصصين')}
            subtitle={t(
              'World-class physicians dedicated to your health and well-being.',
              'أطباء على مستوى العالم مكرمون لصحتك ورفاهيتك.'
            )}
            centered
            titleGradient
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {doctors.slice(0, 3).map((doc) => (
              <motion.div key={doc.id} variants={fadeUp}>
                <Card hover className="overflow-hidden">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform duration-700 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <div className="absolute bottom-3 right-3">
                      <Badge variant={doc.available ? 'success' : 'danger'} dot className="backdrop-blur-md">
                        {doc.available ? t('Available', 'متاح') : t('Unavailable', 'غير متاح')}
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{doc.name}</h3>
                    <p className="text-sm font-medium text-primary">{doc.specialization}</p>
                    <div className="mt-2 flex items-center gap-3 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {doc.experience} {t('years', 'سنوات')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        {doc.rating} ({doc.reviews})
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1">
                      {doc.languages.map((lang) => (
                        <Badge key={lang} variant="info" className="text-[10px]">{lang}</Badge>
                      ))}
                    </div>
                    <Link to="/appointment" className="mt-4 block">
                      <Button className="w-full" size="sm">
                        {t('Book Now', 'احجز الآن')}
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 text-center">
            <Link to="/doctors">
              <Button variant="secondary" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                {t('View All Doctors', 'عرض جميع الأطباء')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-gray-900/40" />
        <div className="absolute inset-0 bg-mesh dark:bg-mesh-dark opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Departments', 'الأقسام')}
            title={t('Our Medical Departments', 'أقسامنا الطبية')}
            subtitle={t(
              'Specialized care across a wide range of medical disciplines.',
              'رعاية متخصصة عبر مجموعة واسعة من التخصصات الطبية.'
            )}
            centered
            titleGradient
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {departments.map((dept) => {
              const Icon = getDeptIcon(dept.icon);
              return (
                <motion.div key={dept.id} variants={fadeUp}>
                  <Card hover className="h-full">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-shadow duration-300"
                        style={{ backgroundColor: `${dept.color}10` }}
                      >
                        <Icon className="h-7 w-7" style={{ color: dept.color }} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          {t(dept.name, dept.nameAr)}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                          {t(dept.description, dept.descriptionAr)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {dept.services.slice(0, 2).map((svc) => (
                            <span key={svc} className="rounded-full bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-xs font-medium text-gray-500 dark:text-gray-400">
                              {svc}
                            </span>
                          ))}
                        </div>
                        <p className="mt-2.5 text-xs font-semibold text-primary">
                          {dept.doctorCount} {t('Doctors', 'أطباء')}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50/50 dark:from-slate-900 dark:to-gray-900/30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={fadeUp}
            >
              <SectionHeader
                badge={t('Why Choose Us', 'لماذا تختارنا')}
                title={t('Why Patients Choose Meridian Health', 'لماذا يختار المرضى ميريديان هيلث')}
                subtitle={t(
                  'We deliver exceptional healthcare experiences through our commitment to excellence, innovation, and patient-centered care.',
                  'نقدم تجارب رعاية صحية استثنائية من خلال التزامنا بالتميز والابتكار والرعاية المتمحورة حول المريض.'
                )}
              />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={stagger}
              className="grid gap-4 sm:grid-cols-2"
            >
              {whyUsFeatures.map((feature) => (
                <motion.div key={feature.titleEn} variants={fadeUp}>
                  <Card hover className="h-full" padding="md">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mt-3 font-bold text-gray-900 dark:text-white">
                      {t(feature.titleEn, feature.titleAr)}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {t(feature.descEn, feature.descAr)}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* How Appointment Works */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-gray-900/40" />
        <div className="absolute inset-0 bg-mesh dark:bg-mesh-dark opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('How It Works', 'كيف يعمل')}
            title={t('Booking Made Simple', 'الحجز ببساطة')}
            subtitle={t(
              'Schedule your visit in just a few simple steps.',
              'حدد زيارتك في بضع خطوات بسيطة.'
            )}
            centered
            titleGradient
          />

          <div className="relative mt-16">
            <div className="absolute left-0 right-0 top-8 hidden h-0.5 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 lg:block" />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {appointmentSteps.map((step, index) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  className="relative text-center"
                >
                  <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-premium text-2xl font-extrabold text-white shadow-lg shadow-primary/25">
                    {step.num}
                  </div>
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white dark:bg-gray-800 shadow-premium border border-gray-100 dark:border-gray-700/50">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {t(step.titleEn, step.titleAr)}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    {t(step.descEn, step.descAr)}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Patient Reviews */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-gray-50/30 dark:from-slate-900 dark:to-gray-900/20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Testimonials', 'الشهادات')}
            title={t('What Our Patients Say', 'ماذا يقول مرضانا')}
            centered
            titleGradient
          />

          <div className="mt-12 overflow-hidden">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              variants={stagger}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {testimonials.slice(0, 3).map((testimonial) => (
                <motion.div key={testimonial.id} variants={fadeUp}>
                  <Card hover className="relative h-full">
                    <Quote className="absolute right-4 top-4 h-10 w-10 text-primary/[0.06]" />
                    <div className="relative">
                      <div className="mb-4 flex gap-0.5">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="mb-6 text-gray-600 dark:text-gray-400 italic leading-relaxed">
                        &ldquo;{t(testimonial.content, testimonial.contentAr)}&rdquo;
                      </p>
                      <div className="flex items-center gap-3">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          loading="lazy"
                          className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/10"
                        />
                        <div>
                          <p className="text-sm font-semibold text-gray-900 dark:text-white">
                            {t(testimonial.name, testimonial.nameAr)}
                          </p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">
                            {t(testimonial.role, testimonial.roleAr)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="mt-10 text-center">
            <Link to="/testimonials">
              <Button variant="secondary" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                {t('Read All Reviews', 'اقرأ جميع التقييمات')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Medical Technologies */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-gray-900/40" />
        <div className="absolute inset-0 bg-mesh dark:bg-mesh-dark opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Technology', 'التكنولوجيا')}
            title={t('Advanced Medical Technology', 'تكنولوجيا طبية متقدمة')}
            subtitle={t(
              'Equipped with the latest medical equipment for accurate diagnosis and effective treatment.',
              'مجهزة بأحدث المعدات الطبية للتشخيص الدقيق والعلاج الفعال.'
            )}
            centered
            titleGradient
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {techItems.map((tech) => (
              <motion.div key={tech.titleEn} variants={fadeUp}>
                <Card glass hover className="h-full text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10">
                    <tech.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white">
                    {t(tech.titleEn, tech.titleAr)}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    {t(tech.descEn, tech.descAr)}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Insurance Partners */}
      <section className="relative py-16">
        <div className="absolute inset-0 bg-gradient-to-b from-white to-transparent dark:from-slate-900 dark:to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="mb-8 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
              {t('Trusted By Leading Insurance Providers', 'موثوق من قبل مزودي التأمين الرئيسيين')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {insurancePartners.map((partner) => (
                <span
                  key={partner}
                  className="rounded-full border border-gray-200/60 dark:border-gray-700/40 bg-white/60 dark:bg-gray-900/40 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-gray-500 transition-all duration-300 hover:border-primary/30 hover:text-primary hover:bg-primary/5 dark:hover:text-primary-light"
                >
                  {partner}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-gray-900/40" />
        <div className="absolute inset-0 bg-mesh dark:bg-mesh-dark opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Blog', 'المدونة')}
            title={t('Latest Health Articles', 'أحدث المقالات الصحية')}
            centered
            titleGradient
          />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {blogPosts.slice(0, 3).map((post) => (
              <motion.div key={post.id} variants={fadeUp}>
                <Card hover className="overflow-hidden">
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/10">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FileText className="h-14 w-14 text-primary/20" />
                    </div>
                    <div className="absolute left-4 top-4">
                      <Badge variant="primary" className="backdrop-blur-sm">{t(post.category, post.categoryAr)}</Badge>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="line-clamp-2 font-bold text-gray-900 dark:text-white">
                      {t(post.title, post.titleAr)}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-gray-500 dark:text-gray-400">
                      {t(post.excerpt, post.excerptAr)}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
                      <span>{post.author}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime} {t('min read', 'دقيقة قراءة')}
                      </span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-10 text-center">
            <Link to="/blog">
              <Button variant="secondary" icon={<ArrowRight className="h-4 w-4" />} iconPosition="right">
                {t('View All Articles', 'عرض جميع المقالات')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-dark to-secondary p-12 text-center shadow-premium-lg sm:p-16 noise-overlay">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white blur-3xl" />
              <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white blur-3xl" />
            </div>
            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl"
              >
                {t('Ready to Take Control of Your Health?', 'مستعد لت takeover صحتك؟')}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mx-auto mt-4 max-w-xl text-lg text-white/80"
              >
                {t(
                  'Book your appointment today and experience healthcare like never before.',
                  'احجز موعدك اليوم واستمتع بتجربة رعاية صحية لم تختبرها من قبل.'
                )}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-4"
              >
                <Link to="/appointment">
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-lg shadow-white/20">
                    {t('Book Now', 'احجز الآن')}
                  </Button>
                </Link>
                <Button size="lg" variant="secondary" className="border-white text-white hover:bg-white/10" icon={<CalendarCheck className="h-5 w-5" />}>
                  {t('Contact Us', 'تواصل معنا')}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gray-50/80 dark:bg-gray-900/40" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge={t('Location', 'الموقع')}
            title={t('Find Us Here', 'اعثر علينا هنا')}
            centered
            titleGradient
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8"
          >
            <Card className="flex h-64 items-center justify-center bg-gray-100 dark:bg-gray-800 overflow-hidden">
              <div className="text-center">
                <MapPin className="mx-auto mb-3 h-12 w-12 text-gray-300 dark:text-gray-600" />
                <p className="text-lg font-medium text-gray-600 dark:text-gray-300">
                  {t('Interactive Map', 'خريطة تفاعلية')}
                </p>
                <p className="text-sm text-gray-400">
                  {t('123 Medical Center Drive, Healthcare City', '123 طريق المركز الطبي، مدينة الرعاية الصحية')}
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
