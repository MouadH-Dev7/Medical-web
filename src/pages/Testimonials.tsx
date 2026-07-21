import { useApp } from '@/hooks/useApp';
import { testimonials } from '@/data';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Quote, Star, ChevronRight, Home } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100 } },
};

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300 dark:text-gray-600'}`}
      />
    ))}
  </div>
);

export default function Testimonials() {
  const { t, isRtl } = useApp();

  const totalReviews = testimonials.length;
  const avgRating = testimonials.reduce((sum, t) => sum + t.rating, 0) / totalReviews;
  const starCounts = [5, 4, 3, 2, 1].map(
    (star) => testimonials.filter((te) => te.rating === star).length
  );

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
            <span className="text-white">{t('Testimonials', 'الشهادات')}</span>
          </nav>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            {t('Patient Testimonials', 'شهادات المرضى')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            {t(
              'Real stories from patients who trusted us with their care',
              'قصص حقيقية من مرضى وثقوا بنا في رعايتهم'
            )}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Card className="mb-12 flex flex-col items-center gap-8 p-8 sm:flex-row sm:justify-around">
          <div className="text-center">
            <div className="text-5xl font-bold text-gray-900 dark:text-white">
              {avgRating.toFixed(1)}
            </div>
            <div className="mt-1 flex justify-center gap-1">
              <StarRating rating={Math.round(avgRating)} />
            </div>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t('Average Rating', 'متوسط التقييم')}
            </p>
          </div>
          <div className="text-center sm:text-left">
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {totalReviews} {t('Reviews', 'تقييم')}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {t('From verified patients', 'من مرضى معتمدين')}
            </p>
          </div>
          <div className="w-full max-w-xs space-y-2">
            {starCounts.map((count, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-8 text-sm text-gray-600 dark:text-gray-400">
                  {5 - i}★
                </span>
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-700"
                    style={{ width: `${totalReviews ? (count / totalReviews) * 100 : 0}%` }}
                  />
                </div>
                <span className="w-8 text-right text-sm text-gray-500 dark:text-gray-400">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <SectionHeader
          badge={t('Testimonials', 'الشهادات')}
          title={t('Stories of Healing and Hope', 'قصص الشفاء والأمل')}
          titleGradient
          subtitle={t(
            'Hear from our patients about their transformative healthcare experiences',
            'اسمع من مرضىنا عن تجاربهم الصحية التحولية'
          )}
          centered
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={item}
              className={index % 5 === 0 ? 'md:col-span-2' : ''}
            >
              <Card hover className="relative flex h-full flex-col overflow-hidden">
                <Quote className="absolute right-4 top-4 h-10 w-10 text-sky-100 dark:text-sky-900/50" />
                <div className="relative z-10 flex flex-1 flex-col p-2">
                  <p className="mb-6 flex-1 text-gray-700 dark:text-gray-300 leading-relaxed">
                    "{t(testimonial.content, testimonial.contentAr)}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={t(testimonial.name, testimonial.nameAr)}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-sky-100 dark:ring-sky-900"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {t(testimonial.name, testimonial.nameAr)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {t(testimonial.role, testimonial.roleAr)}
                      </p>
                    </div>
                    <StarRating rating={testimonial.rating} />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
