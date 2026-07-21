import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown, Search, MessageCircle, HelpCircle } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { faqs } from '@/data';
import { useApp } from '@/context/AppContext';

export default function FAQ() {
  const { t, isRtl } = useApp();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return faqs;
    const q = searchQuery.toLowerCase();
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(q) ||
        faq.questionAr.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q) ||
        faq.answerAr.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const toggle = (index: number) => {
    setExpandedIndex((prev) => (prev === index ? null : index));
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
            <span className="text-white">{t('FAQ', 'الأسئلة الشائعة')}</span>
          </nav>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            {t('Frequently Asked Questions', 'الأسئلة الشائعة')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            {t('Find answers to common questions about our services', 'اعثر على إجابات للأسئلة الشائعة حول خدماتنا')}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t('Support', 'الدعم')}
          title={t('How Can We Help?', 'كيف يمكننا المساعدة؟')}
          subtitle={t(
            'Browse through our frequently asked questions or search for a specific topic.',
            'تصفح أسئلتنا الشائعة أو ابحث عن موضوع محدد.'
          )}
          centered
        />

        <div className="relative mb-10">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t('Search questions...', 'ابحث عن أسئلة...')}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setExpandedIndex(null);
            }}
            className="w-full rounded-2xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-gray-900 shadow-sm transition-all focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:border-sky-400"
          />
        </div>

        <div className="space-y-3">
          {filteredFaqs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-4 rounded-2xl border border-gray-200 bg-white py-16 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <HelpCircle className="h-12 w-12 text-gray-300 dark:text-gray-600" />
              <p className="text-gray-500 dark:text-gray-400">
                {t('No results found. Try a different search term.', 'لم يتم العثور على نتائج. جرب مصطلح بحث مختلف.')}
              </p>
            </motion.div>
          )}

          {filteredFaqs.map((faq, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 dark:bg-gray-900 ${
                  isExpanded
                    ? 'border-sky-300 shadow-lg shadow-sky-500/5 dark:border-sky-700'
                    : 'border-gray-200 shadow-sm hover:shadow-md dark:border-gray-700'
                }`}
              >
                <div className={`${isExpanded ? 'border-l-4 border-l-sky-500' : ''}`}>
                  <button
                    onClick={() => toggle(index)}
                    className="flex w-full items-center gap-4 p-5 text-left"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isExpanded
                          ? 'bg-sky-100 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400'
                          : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      <HelpCircle className="h-5 w-5" />
                    </div>
                    <span
                      className={`flex-1 text-base font-semibold transition-colors ${
                        isExpanded
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-gray-900 dark:text-white'
                      }`}
                    >
                      {t(faq.question, faq.questionAr)}
                    </span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className={`shrink-0 ${isExpanded ? 'text-sky-500' : 'text-gray-400'}`}
                    >
                      <ChevronDown className="h-5 w-5" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pl-19">
                          <div className="ml-14 rounded-xl bg-gray-50 p-4 dark:bg-gray-800/50">
                            <p className="leading-relaxed text-gray-600 dark:text-gray-300">
                              {t(faq.answer, faq.answerAr)}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="rounded-2xl border border-gray-200 bg-white px-8 py-12 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-teal-500">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
            <h3 className="mb-3 text-2xl font-bold text-gray-900 dark:text-white">
              {t('Still Have Questions?', 'لا تزال لديك أسئلة؟')}
            </h3>
            <p className="mb-6 text-gray-500 dark:text-gray-400">
              {t(
                "Our friendly team is ready to help you with anything you need.",
                'فريقنا الجاهز لمساعدتك في أي شيء تحتاجه.'
              )}
            </p>
            <Button as="a" size="lg">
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
