import { useMemo, useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Newspaper } from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  NEWS_ARTICLES,
  NEWS_CATEGORY_LABELS,
  NewsCategory,
} from '../data/newsData';
import { pickText } from '../data/lifeStageData';

interface NewsViewProps {
  language: LanguageCode;
  initialArticleId?: string;
  onSelectArticle?: (articleId: string) => void;
}

export function NewsView({ language, initialArticleId, onSelectArticle }: NewsViewProps) {
  const strings = UI_STRINGS[language];
  const [category, setCategory] = useState<'all' | NewsCategory>('all');
  const [expandedId, setExpandedId] = useState<string>(
    initialArticleId || NEWS_ARTICLES[0].id
  );

  const filtered = useMemo(() => {
    if (category === 'all') return NEWS_ARTICLES;
    return NEWS_ARTICLES.filter((item) => item.category === category);
  }, [category]);

  const toggleArticle = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
    onSelectArticle?.(id);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D4AF37]/45 pb-6">
        <p className="text-xs text-[#3B1E14]/65 mb-1">{strings.newsEyebrow}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] flex items-center gap-3">
          <Newspaper className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.6} />
          <span>{strings.newsTitle}</span>
        </h2>
        <p className="text-sm text-[#2A2018]/80 mt-2 max-w-2xl leading-relaxed">
          {strings.newsIntro}
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {(['all', 'announcement', 'curriculum', 'media', 'wellness'] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F]'
                    : 'bg-white text-[#14452F] border-[#D4AF37]/45 hover:bg-[#F3EFE4]'
                }`}
              >
                {pickText(NEWS_CATEGORY_LABELS[cat], language)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Articles Feed */}
      <div className="space-y-5">
        {filtered.map((article) => {
          const isOpen = expandedId === article.id;
          return (
            <article
              key={article.id}
              className={`rounded-md border overflow-hidden transition-colors ${
                article.featured
                  ? 'bg-[#FAF8F2] border-[#D4AF37]'
                  : 'bg-white border-[#D4AF37]/40'
              }`}
            >
              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#3B1E14]/70">
                  <span className="font-semibold text-[#14452F]">
                    {pickText(NEWS_CATEGORY_LABELS[article.category], language)}
                  </span>
                  {article.featured && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#B69228] font-semibold">
                        {strings.featuredLabel}
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {strings.publishedOnLabel}: {article.date}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F] leading-snug">
                  {pickText(article.title, language)}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#2A2018]/85 leading-relaxed max-w-3xl">
                  {pickText(article.summary, language)}
                </p>

                {isOpen && (
                  <div className="pt-4 mt-4 border-t border-[#D4AF37]/30 space-y-3 text-sm sm:text-[15px] text-[#2A2018]/90 leading-[1.75] max-w-3xl">
                    {article.body[language].map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => toggleArticle(article.id)}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14452F] hover:text-[#2E7D32] pt-2 cursor-pointer"
                >
                  <span>{isOpen ? strings.closeArticleLabel : strings.readArticleLabel}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#D4AF37]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="bg-[#F3EFE4] border border-dashed border-[#D4AF37] rounded-md px-5 py-4 text-xs sm:text-sm text-[#3B1E14]">
        {strings.futureUpdatesNote}
      </div>
    </div>
  );
}
