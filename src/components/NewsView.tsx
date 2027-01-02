import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Newspaper,
  Play,
  Youtube,
} from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  NEWS_ARTICLES,
  NEWS_CATEGORY_LABELS,
  NewsCategory,
} from '../data/newsData';
import {
  LiveNewsArticle,
  LiveYouTubeVideo,
  NEWS_FEED_WEB_APP_URL,
  buildCuratedVideosForLanguage,
  fetchLiveNewsFeed,
  getNewsChannelForLanguage,
  isAllowedForSiteLanguage,
  isConfiguredFeedUrl,
} from '../data/newsFeed';
import { pickText } from '../data/lifeStageData';
import { reapplyGoogleTranslate } from '../utils/googleTranslate';
import { STRENGTH_GUIDE_ARTICLE } from '../data/strengthGuideArticle';
import { RichArticleView } from './RichArticleView';
import { PracticeAutoLink } from './PracticeAutoLink';

interface NewsViewProps {
  language: LanguageCode;
  initialArticleId?: string;
  onSelectArticle?: (articleId: string) => void;
}

const MEDIA_COPY: Record<
  LanguageCode,
  {
    channelSubtitle: string;
    latestVideosHeading: string;
    visitChannelLabel: string;
    emptyVideosLabel: string;
    openLinkLabel: string;
    dateUnavailableLabel: string;
  }
> = {
  en: {
    channelSubtitle: 'Official English & Hindi YouTube Channel',
    latestVideosHeading: 'Latest YouTube Videos',
    visitChannelLabel: 'Visit Channel',
    emptyVideosLabel: 'No videos are available for the selected language right now.',
    openLinkLabel: 'Open Update',
    dateUnavailableLabel: 'Latest Upload',
  },
  te: {
    channelSubtitle: 'అధికారిక తెలుగు యూట్యూబ్ ఛానల్',
    latestVideosHeading: 'తాజా యూట్యూబ్ వీడియోలు',
    visitChannelLabel: 'ఛానల్ చూడండి',
    emptyVideosLabel: 'ఎంచుకున్న భాషకు ప్రస్తుతం వీడియోలు అందుబాటులో లేవు.',
    openLinkLabel: 'అప్‌డేట్ చూడండి',
    dateUnavailableLabel: 'తాజా వీడియో',
  },
  hi: {
    channelSubtitle: 'आधिकारिक अंग्रेज़ी एवं हिंदी यूट्यूब चैनल',
    latestVideosHeading: 'नवीनतम यूट्यूब वीडियो',
    visitChannelLabel: 'चैनल देखें',
    emptyVideosLabel: 'चयनित भाषा के लिए अभी कोई वीडियो उपलब्ध नहीं है।',
    openLinkLabel: 'अपडेट खोलें',
    dateUnavailableLabel: 'नवीनतम अपलोड',
  },
};

export function NewsView({ language, initialArticleId, onSelectArticle }: NewsViewProps) {
  const strings = UI_STRINGS[language];
  const mediaCopy = MEDIA_COPY[language];
  const activeChannel = getNewsChannelForLanguage(language);

  const [category, setCategory] = useState<'all' | NewsCategory>('all');
  const [expandedId, setExpandedId] = useState<string>(
    initialArticleId || NEWS_ARTICLES[0].id
  );
  const [liveVideos, setLiveVideos] = useState<LiveYouTubeVideo[] | null>(null);
  const [liveArticles, setLiveArticles] = useState<LiveNewsArticle[]>([]);
  const [loadingFeed, setLoadingFeed] = useState<boolean>(
    isConfiguredFeedUrl(NEWS_FEED_WEB_APP_URL)
  );

  useEffect(() => {
    if (!isConfiguredFeedUrl(NEWS_FEED_WEB_APP_URL)) {
      setLoadingFeed(false);
      return;
    }

    const controller = new AbortController();
    setLoadingFeed(true);

    fetchLiveNewsFeed(NEWS_FEED_WEB_APP_URL, controller.signal)
      .then((payload) => {
        if (!payload) return;
        setLiveVideos(payload.videos);
        setLiveArticles(payload.articles);
      })
      .catch(() => {
        // Silently fall back to curated language-matched channel videos & articles
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingFeed(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!initialArticleId) return;
    setCategory('all');
    setExpandedId(initialArticleId);
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`news-article-${initialArticleId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [initialArticleId]);

  useEffect(() => {
    reapplyGoogleTranslate();
  }, [expandedId, category, language]);

  // Strictly filter videos by header language:
  // TE -> ONLY "TE" or "ALL"; EN / HI -> ONLY "EN_HI" or "ALL"
  const visibleVideos = useMemo(() => {
    const source =
      liveVideos && liveVideos.length > 0
        ? liveVideos
        : buildCuratedVideosForLanguage(language);
    return source.filter((video) => isAllowedForSiteLanguage(video.language, language));
  }, [liveVideos, language]);

  const visibleLiveArticles = useMemo(() => {
    return liveArticles.filter((article) => {
      if (!isAllowedForSiteLanguage(article.language, language)) return false;
      if (category === 'all') return true;
      return article.category === category;
    });
  }, [liveArticles, language, category]);

  const filteredCurated = useMemo(() => {
    if (category === 'all') return NEWS_ARTICLES;
    return NEWS_ARTICLES.filter((item) => item.category === category);
  }, [category]);

  const showMediaSection = category === 'all' || category === 'media';

  const toggleArticle = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
    onSelectArticle?.(id);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D4AF37]/60 pb-6">
        <div className="section-ribbon rounded-lg px-5 py-3.5 max-w-3xl">
          <p className="text-xs text-[#F6E3A1] mb-1">{strings.newsEyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] flex items-center gap-3 leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
            <Newspaper className="w-8 h-8 text-[#D4AF37]" strokeWidth={1.6} />
            <span>{strings.newsTitle}</span>
          </h2>
          <p className="text-sm text-[#FAF8F2]/90 mt-1.5 max-w-2xl leading-relaxed">
            {strings.newsIntro}
          </p>
        </div>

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
                    : 'glass-card text-[#14452F] hover:bg-white/[0.94]'
                }`}
              >
                {pickText(NEWS_CATEGORY_LABELS[cat], language)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Language-Specific Official YouTube Channel & Latest Videos (shown in Audio & Video and All Updates) */}
      {showMediaSection && (
        <section className="space-y-6" aria-label={mediaCopy.latestVideosHeading}>
          {/* Single Language-Matched Official Channel Card */}
          <div className="bg-[#14452F] text-[#FAF8F2] border border-[#D4AF37]/60 rounded-md p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-start gap-4 min-w-0">
              <div className="w-12 h-12 rounded-md bg-[#FAF8F2]/10 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                <Youtube className="w-6 h-6 text-[#D4AF37]" />
              </div>
              <div className="min-w-0 space-y-1">
                <p className="text-xs text-[#D4AF37] font-medium">
                  {mediaCopy.channelSubtitle}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
                  {activeChannel.name}
                </h3>
                <p className="text-sm text-[#FAF8F2]/80 font-mono truncate">
                  {activeChannel.handle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={activeChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37] text-[#14452F] text-xs sm:text-sm font-semibold rounded-md hover:bg-[#E5C158] transition-colors whitespace-nowrap"
              >
                <span>{mediaCopy.visitChannelLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={`${activeChannel.url}?sub_confirmation=1`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D4AF37]/70 text-[#FAF8F2] text-xs sm:text-sm font-medium rounded-md hover:bg-[#FAF8F2]/10 transition-colors whitespace-nowrap"
              >
                <Youtube className="w-4 h-4 text-[#D4AF37]" />
                <span>{activeChannel.subscribeLabel}</span>
              </a>
            </div>
          </div>

          {/* Latest Synced Videos Grid */}
          <div className="space-y-4">
            <div className="flex items-end justify-between gap-3 border-b border-[#D4AF37]/35 pb-2.5">
              <h3 className="font-display text-2xl font-semibold text-[#14452F]">
                {mediaCopy.latestVideosHeading}
              </h3>
              <span className="text-xs text-[#3B1E14]/65 font-mono">
                {activeChannel.handle}
              </span>
            </div>

            {loadingFeed ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[0, 1, 2].map((slot) => (
                  <div
                    key={slot}
                    className="glass-card rounded-md overflow-hidden animate-pulse"
                  >
                    <div className="aspect-video bg-[#14452F]/10" />
                    <div className="p-5 space-y-3">
                      <div className="h-3 w-24 bg-[#14452F]/10 rounded" />
                      <div className="h-5 w-full bg-[#14452F]/15 rounded" />
                      <div className="h-9 w-36 bg-[#14452F]/15 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : visibleVideos.length === 0 ? (
              <div className="glass-card rounded-md p-8 text-center text-sm text-[#3B1E14]/75">
                {mediaCopy.emptyVideosLabel}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleVideos.map((video) => (
                  <article
                    key={`${language}-${video.id}`}
                    className="glass-card rounded-md overflow-hidden flex flex-col border hover:border-[#14452F]/50 transition-colors group"
                  >
                    <a
                      href={video.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative aspect-video w-full bg-[#0E3121] overflow-hidden block"
                      aria-label={video.title}
                    >
                      {video.thumbnail ? (
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#14452F] text-[#D4AF37]">
                          <Youtube className="w-10 h-10" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <span className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                        <span className="w-12 h-12 rounded-full bg-[#14452F]/85 border border-[#D4AF37] flex items-center justify-center shadow-lg">
                          <Play className="w-5 h-5 text-[#FAF8F2] fill-[#FAF8F2] ml-0.5" />
                        </span>
                      </span>
                    </a>

                    <div className="p-5 flex-1 flex flex-col gap-3">
                      <div className="flex items-center gap-1.5 text-xs text-[#3B1E14]/70 font-mono tabular-nums">
                        <Calendar className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{video.date || mediaCopy.dateUnavailableLabel}</span>
                      </div>

                      <h4 className="font-display text-xl font-semibold text-[#14452F] leading-snug line-clamp-2 flex-1">
                        {video.title}
                      </h4>

                      <div className="pt-3 border-t border-[#D4AF37]/25">
                        <a
                          href={video.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#14452F] text-[#FAF8F2] text-xs font-semibold rounded-md hover:bg-[#2E7D32] transition-colors whitespace-nowrap"
                        >
                          <Youtube className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{strings.watchOnYouTube}</span>
                          <ExternalLink className="w-3 h-3 opacity-80" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Articles Feed (Live synced text updates first, then curated updates) */}
      <div className="space-y-5">
        {visibleLiveArticles.map((article) => {
          const isOpen = expandedId === article.id;
          return (
            <article
              key={`live-${article.id}`}
              className="rounded-md border overflow-hidden transition-colors glass-card"
            >
              <div className="p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#3B1E14]/70">
                  <span className="font-semibold text-[#14452F]">
                    {pickText(NEWS_CATEGORY_LABELS[article.category], language)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                    <Calendar className="w-3.5 h-3.5" />
                    {strings.publishedOnLabel}: {article.date}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F] leading-snug">
                  {article.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#2A2018]/85 leading-relaxed max-w-3xl">
                  {article.summary}
                </p>

                {isOpen && article.body && (
                  <div className="pt-4 mt-4 border-t border-[#D4AF37]/30 space-y-3 text-sm sm:text-[15px] text-[#2A2018]/90 leading-[1.75] max-w-3xl">
                    {article.body.split(/\n+/).map((para, idx) => (
                      <p key={idx}>
                        <PracticeAutoLink text={para} />
                      </p>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  {article.body && (
                    <button
                      type="button"
                      onClick={() => toggleArticle(article.id)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14452F] hover:text-[#2E7D32] cursor-pointer"
                    >
                      <span>{isOpen ? strings.closeArticleLabel : strings.readArticleLabel}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#D4AF37]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
                      )}
                    </button>
                  )}
                  {article.externalUrl && (
                    <a
                      href={article.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14452F] hover:text-[#2E7D32]"
                    >
                      <span>{mediaCopy.openLinkLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {filteredCurated.map((article) => {
          const isOpen = expandedId === article.id;
          return (
            <article
              key={article.id}
              id={`news-article-${article.id}`}
              className={`rounded-md border overflow-hidden transition-colors glass-card scroll-mt-44 ${
                article.featured ? 'ring-1 ring-[#D4AF37]/70' : ''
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

                {isOpen &&
                  (article.id === STRENGTH_GUIDE_ARTICLE.id ? (
                    <RichArticleView />
                  ) : (
                    <div className="pt-4 mt-4 border-t border-[#D4AF37]/30 space-y-3 text-sm sm:text-[15px] text-[#2A2018]/90 leading-[1.75] max-w-3xl">
                      {article.body[language].map((para, idx) => (
                        <p key={idx}>
                          <PracticeAutoLink text={para} />
                        </p>
                      ))}
                    </div>
                  ))}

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
