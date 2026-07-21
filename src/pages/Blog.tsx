import { useState } from 'react';
import { useApp } from '@/hooks/useApp';
import { blogPosts } from '@/data';
import { Badge } from '@/components/ui/Badge';
import { Search, ChevronRight, Home, Clock, User, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = ['All', 'Cardiology', 'Dermatology', 'Pediatrics', 'Surgery', 'Orthopedics', 'Neurology'];

const categoryArMap: Record<string, string> = {
  Cardiology: 'أمراض القلب',
  Dermatology: 'الأمراض الجلدية',
  Pediatrics: 'طب الأطفال',
  Surgery: 'الجراحة',
  Orthopedics: 'جراحة العظام',
  Neurology: 'الأمراض العصبية',
};

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 120 } },
};

export default function Blog() {
  const { t, isRtl } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch =
      search === '' ||
      t(post.title, post.titleAr).toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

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
            <span className="text-white">{t('Blog', 'المدونة')}</span>
          </nav>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            {t('Health Blog', 'مدونة الصحة')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            {t(
              'Expert insights and the latest in healthcare news',
              'رؤى متخصصة وأحدث أخبار الرعاية الصحية'
            )}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                    : 'bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800'
                }`}
              >
                {cat === 'All' ? t('All', 'الكل') : t(cat, categoryArMap[cat] || cat)}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={t('Search articles...', 'بحث في المقالات...')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder:text-gray-500"
            />
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((post, index) => (
            <motion.article
              key={post.id}
              variants={item}
              className={`group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-premium transition-shadow hover:shadow-premium-hover dark:border-gray-800 dark:bg-gray-900 ${
                index === 0 ? 'md:col-span-2 md:row-span-1' : ''
              }`}
            >
              <div
                className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-sky-400 to-teal-500 ${
                  index === 0 ? 'h-56 md:h-72' : 'h-48'
                }`}
              >
                <FileText className="h-16 w-16 text-white/40" />
                <div className="absolute left-4 top-4">
                  <Badge variant="primary" className="backdrop-blur-sm bg-sky-500/90 text-white border-0">
                    {t(post.category, post.categoryAr)}
                  </Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-lg font-bold text-gray-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {t(post.title, post.titleAr)}
                </h3>
                <p className="mb-4 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
                  {t(post.excerpt, post.excerptAr)}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <User className="h-3.5 w-3.5" />
                      {post.author}
                    </span>
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <Badge variant="info" className="text-[10px]">
                    <Clock className="h-3 w-3" />
                    {post.readTime} {t('min read', 'دقيقة قراءة')}
                  </Badge>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-20 text-center text-gray-500 dark:text-gray-400">
            <FileText className="mx-auto mb-4 h-12 w-12 opacity-40" />
            <p className="text-lg">{t('No articles found', 'لم يتم العثور على مقالات')}</p>
          </div>
        )}
      </div>
    </div>
  );
}


