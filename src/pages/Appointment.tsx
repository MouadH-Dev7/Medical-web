import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Stethoscope,
  FileText,
  Home,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { departments, doctors } from '@/data';
import { useApp } from '@/context/AppContext';
import type { Appointment } from '@/types';

type FormData = Appointment;

const initialData: FormData = {
  patientName: '',
  phone: '',
  email: '',
  department: '',
  doctor: '',
  date: '',
  time: '',
  reason: '',
  notes: '',
};

const STEPS = [
  { key: 'personal', label: 'Personal Info' },
  { key: 'department', label: 'Department' },
  { key: 'doctor', label: 'Doctor' },
  { key: 'datetime', label: 'Date & Time' },
  { key: 'details', label: 'Details' },
  { key: 'confirm', label: 'Confirmation' },
];

function getNext14Days() {
  const days: { date: string; label: string; dayName: string; dayNum: number }[] = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      date: d.toISOString().split('T')[0],
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: d.getDate(),
    });
  }
  return days;
}

const MORNING_SLOTS = Array.from({ length: 7 }, (_, i) => {
  const h = 9 + Math.floor(i / 2);
  const m = i % 2 === 0 ? '00' : '30';
  return `${h}:${m}`;
});
const AFTERNOON_SLOTS = Array.from({ length: 7 }, (_, i) => {
  const h = 14 + Math.floor(i / 2);
  const m = i % 2 === 0 ? '00' : '30';
  return `${h}:${m}`;
});

export default function AppointmentPage() {
  const { t } = useApp();
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);

  const dates = useMemo(() => getNext14Days(), []);

  const filteredDoctors = useMemo(() => {
    if (!data.department) return doctors;
    return doctors.filter((d) => d.department === data.department);
  }, [data.department]);

  const selectedDepartment = departments.find((d) => d.id === data.department);
  const selectedDoctor = doctors.find((d) => d.id === data.doctor);

  const update = (field: keyof FormData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!data.patientName.trim()) e.patientName = t('Required', 'مطلوب');
      if (!data.phone.trim()) e.phone = t('Required', 'مطلوب');
      if (!data.email.trim()) e.email = t('Required', 'مطلوب');
    } else if (step === 1) {
      if (!data.department) e.department = t('Select a department', 'اختر قسماً');
    } else if (step === 2) {
      if (!data.doctor) e.doctor = t('Select a doctor', 'اختر طبيباً');
    } else if (step === 3) {
      if (!data.date) e.date = t('Select a date', 'اختر تاريخاً');
      if (!data.time) e.time = t('Select a time', 'اختر وقتاً');
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validate()) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const prev = () => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  };

  const [booked, setBooked] = useState(false);

  const confirm = () => {
    setBooked(true);
  };

  if (booked) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <section className="relative overflow-hidden bg-gradient-to-br from-sky-600 via-teal-500 to-emerald-500 py-20">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,white_1px,transparent_1px)] bg-[length:20px_20px]" />
          </div>
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav className="mb-6 flex items-center gap-2 text-sm text-white/80">
              <Link to="/" className="hover:text-white transition-colors">{t('Home', 'الرئيسية')}</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-white">{t('Appointment', 'الموعد')}</span>
            </nav>
            <h1 className="text-4xl font-bold text-white sm:text-5xl">{t('Appointment Confirmed!', 'تم تأكيد الموعد!')}</h1>
          </div>
        </section>

        <div className="mx-auto max-w-2xl px-4 py-16 text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-xl shadow-emerald-500/30"
          >
            <CheckCircle className="h-14 w-14 text-white" />
          </motion.div>

          <div className="relative mb-8">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: Math.random() * 12 + 4,
                  height: Math.random() * 12 + 4,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  background: ['#06b6d4', '#14b8a6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'][i % 6],
                }}
                initial={{ y: 0, opacity: 0, scale: 0 }}
                animate={{
                  y: [0, -30 - Math.random() * 40],
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0.5],
                }}
                transition={{
                  duration: 2 + Math.random(),
                  delay: 0.3 + Math.random() * 0.5,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 2,
                }}
              />
            ))}
            <motion.h2
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-3xl font-bold text-gray-900 dark:text-white"
            >
              {t('Appointment Confirmed!', 'تم تأكيد الموعد!')}
            </motion.h2>
          </div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="rounded-2xl border border-gray-200 bg-white p-8 text-left shadow-lg dark:border-gray-700 dark:bg-gray-900"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-sky-500" />
                <div>
                  <p className="text-xs text-gray-500">{t('Patient', 'المريض')}</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{data.patientName}</p>
                </div>
              </div>
              {selectedDoctor && (
                <div className="flex items-center gap-3">
                  <Stethoscope className="h-5 w-5 text-teal-500" />
                  <div>
                    <p className="text-xs text-gray-500">{t('Doctor', 'الطبيب')}</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedDoctor.name}</p>
                  </div>
                </div>
              )}
              {selectedDepartment && (
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-emerald-500" />
                  <div>
                    <p className="text-xs text-gray-500">{t('Department', 'القسم')}</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{selectedDepartment.name}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-purple-500" />
                <div>
                  <p className="text-xs text-gray-500">{t('Date', 'التاريخ')}</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{data.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-amber-500" />
                <div>
                  <p className="text-xs text-gray-500">{t('Time', 'الوقت')}</p>
                  <p className="font-semibold text-gray-900 dark:text-white">{data.time}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-8">
            <Button as="a" size="lg">
              <Link to="/" className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                {t('Back to Home', 'العودة للرئيسية')}
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -300 : 300, opacity: 0 }),
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="space-y-6">
            <Input
              label={t('Patient Name', 'اسم المريض')}
              placeholder={t('Enter your full name', 'أدخل اسمك الكامل')}
              icon={<User className="h-5 w-5 text-gray-400" />}
              value={data.patientName}
              onChange={(e) => update('patientName', e.target.value)}
              error={errors.patientName}
            />
            <Input
              label={t('Phone Number', 'رقم الهاتف')}
              placeholder={t('Enter your phone number', 'أدخل رقم هاتفك')}
              icon={<Phone className="h-5 w-5 text-gray-400" />}
              value={data.phone}
              onChange={(e) => update('phone', e.target.value)}
              error={errors.phone}
            />
            <Input
              label={t('Email Address', 'البريد الإلكتروني')}
              placeholder={t('Enter your email', 'أدخل بريدك الإلكتروني')}
              type="email"
              icon={<Mail className="h-5 w-5 text-gray-400" />}
              value={data.email}
              onChange={(e) => update('email', e.target.value)}
              error={errors.email}
            />
          </div>
        );
      case 1:
        return (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept) => (
              <motion.button
                key={dept.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => update('department', dept.id)}
                className={`rounded-2xl border-2 p-6 text-left transition-all duration-200 ${
                  data.department === dept.id
                    ? 'border-sky-500 bg-sky-50 shadow-lg shadow-sky-500/10 dark:bg-sky-950/30'
                    : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-gray-600'
                }`}
              >
                <div
                  className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${dept.color}20` }}
                >
                  <Stethoscope className="h-6 w-6" style={{ color: dept.color }} />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white">{dept.name}</h3>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{dept.description}</p>
                <Badge variant="info" className="mt-3">{dept.doctorCount} {t('Doctors', 'أطباء')}</Badge>
              </motion.button>
            ))}
            {errors.department && (
              <p className="sm:col-span-2 lg:col-span-3 text-sm text-red-500">{errors.department}</p>
            )}
          </div>
        );
      case 2:
        return (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doc) => (
              <motion.button
                key={doc.id}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => update('doctor', doc.id)}
                className={`rounded-2xl border-2 p-5 text-left transition-all duration-200 ${
                  data.doctor === doc.id
                    ? 'border-sky-500 bg-sky-50 shadow-lg shadow-sky-500/10 dark:bg-sky-950/30'
                    : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-gray-600'
                }`}
              >
                <img
                  src={doc.image}
                  alt={doc.name}
                  loading="lazy"
                  className="mb-4 h-20 w-20 rounded-full object-cover ring-2 ring-gray-200 dark:ring-gray-700"
                />
                <h3 className="font-bold text-gray-900 dark:text-white">{doc.name}</h3>
                <p className="text-sm text-sky-600 dark:text-sky-400">{doc.specialization}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm text-amber-500">★ {doc.rating}</span>
                  <Badge variant={doc.available ? 'success' : 'danger'} dot>
                    {doc.available ? t('Available', 'متاح') : t('Unavailable', 'غير متاح')}
                  </Badge>
                </div>
              </motion.button>
            ))}
            {errors.doctor && (
              <p className="sm:col-span-2 lg:col-span-3 text-sm text-red-500">{errors.doctor}</p>
            )}
          </div>
        );
      case 3:
        return (
          <div className="space-y-8">
            <div>
              <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">{t('Select Date', 'اختر التاريخ')}</h3>
              <div className="grid grid-cols-7 gap-2">
                {dates.map((d) => (
                  <motion.button
                    key={d.date}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => update('date', d.date)}
                    className={`flex flex-col items-center rounded-xl border-2 p-3 transition-all ${
                      data.date === d.date
                        ? 'border-sky-500 bg-sky-50 shadow-md shadow-sky-500/10 dark:bg-sky-950/30'
                        : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900'
                    }`}
                  >
                    <span className="text-xs font-medium text-gray-500">{d.dayName}</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">{d.dayNum}</span>
                    <span className="text-xs text-gray-400">{d.label}</span>
                  </motion.button>
                ))}
              </div>
              {errors.date && <p className="mt-2 text-sm text-red-500">{errors.date}</p>}
            </div>

            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                <span className="mr-2 text-sm text-gray-500">☀</span>{t('Morning', 'صباحاً')}
              </h3>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {MORNING_SLOTS.map((slot) => (
                  <motion.button
                    key={slot}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => update('time', slot)}
                    className={`rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-all ${
                      data.time === slot
                        ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-md dark:bg-sky-950/30 dark:text-sky-300'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300'
                    }`}
                  >
                    {slot}
                  </motion.button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
                <span className="mr-2 text-sm text-gray-500">🌙</span>{t('Afternoon', 'مساءً')}
              </h3>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {AFTERNOON_SLOTS.map((slot) => (
                  <motion.button
                    key={slot}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => update('time', slot)}
                    className={`rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-all ${
                      data.time === slot
                        ? 'border-sky-500 bg-sky-50 text-sky-700 shadow-md dark:bg-sky-950/30 dark:text-sky-300'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300'
                    }`}
                  >
                    {slot}
                  </motion.button>
                ))}
              </div>
              {errors.time && <p className="mt-2 text-sm text-red-500">{errors.time}</p>}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <Textarea
              label={t('Reason for Visit', 'سبب الزيارة')}
              placeholder={t('Describe your symptoms or reason for visit...', 'صف أعراضك أو سبب زيارتك...')}
              rows={4}
              value={data.reason}
              onChange={(e) => update('reason', e.target.value)}
            />
            <Textarea
              label={t('Additional Notes', 'ملاحظات إضافية')}
              placeholder={t('Any additional information...', 'أي معلومات إضافية...')}
              rows={3}
              value={data.notes}
              onChange={(e) => update('notes', e.target.value)}
            />
          </div>
        );
      case 5:
        return (
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-900">
            <div className="space-y-4">
              <SummaryRow icon={<User className="h-5 w-5 text-sky-500" />} label={t('Patient Name', 'اسم المريض')} value={data.patientName} />
              <SummaryRow icon={<Phone className="h-5 w-5 text-teal-500" />} label={t('Phone', 'الهاتف')} value={data.phone} />
              <SummaryRow icon={<Mail className="h-5 w-5 text-emerald-500" />} label={t('Email', 'البريد')} value={data.email} />
              <SummaryRow icon={<Stethoscope className="h-5 w-5 text-purple-500" />} label={t('Department', 'القسم')} value={selectedDepartment?.name || '-'} />
              <SummaryRow icon={<User className="h-5 w-5 text-amber-500" />} label={t('Doctor', 'الطبيب')} value={selectedDoctor?.name || '-'} />
              <SummaryRow icon={<Calendar className="h-5 w-5 text-rose-500" />} label={t('Date', 'التاريخ')} value={data.date} />
              <SummaryRow icon={<Clock className="h-5 w-5 text-cyan-500" />} label={t('Time', 'الوقت')} value={data.time} />
              {data.reason && <SummaryRow icon={<FileText className="h-5 w-5 text-indigo-500" />} label={t('Reason', 'السبب')} value={data.reason} />}
              {data.notes && <SummaryRow icon={<FileText className="h-5 w-5 text-gray-400" />} label={t('Notes', 'ملاحظات')} value={data.notes} />}
            </div>
            <div className="mt-6">
              <Button onClick={confirm} className="w-full" size="lg">
                {t('Confirm Booking', 'تأكيد الحجز')}
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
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
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{t('Book Appointment', 'حجز موعد')}</span>
          </nav>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">{t('Book an Appointment', 'احجز موعداً')}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            {t('Schedule your visit with our expert medical team', 'حدد زيارتك مع فريقنا الطبي المتخصص')}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t('Step', 'الخطوة')} 
          title={`${t('Step', 'الخطوة')} ${step + 1} ${t('of', 'من')} ${STEPS.length}: ${STEPS[step].label}`}
          centered
        />

        <div className="mb-10 flex items-center justify-center gap-2">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex items-center">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 ${
                  i < step
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white'
                    : i === step
                    ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-white shadow-lg shadow-sky-500/30 scale-110'
                    : 'bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                }`}
              >
                {i < step ? '✓' : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-0.5 w-8 transition-all duration-300 ${
                    i < step ? 'bg-gradient-to-r from-sky-500 to-teal-500' : 'bg-gray-200 dark:bg-gray-800'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="relative min-h-[400px] overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 shadow-lg dark:border-gray-700 dark:bg-gray-900">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-between">
          <Button
            variant="ghost"
            onClick={prev}
            disabled={step === 0}
            icon={<ChevronLeft className="h-5 w-5" />}
          >
            {t('Back', 'رجوع')}
          </Button>
          {step < STEPS.length - 1 && (
            <Button
              onClick={next}
              icon={<ChevronRight className="h-5 w-5" />}
              iconPosition="right"
            >
              {t('Next', 'التالي')}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 dark:bg-gray-800">
      {icon}
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="font-semibold text-gray-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}
