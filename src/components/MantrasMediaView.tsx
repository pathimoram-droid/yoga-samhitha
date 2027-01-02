import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Headphones,
  LayoutGrid,
  Music2,
  RotateCcw,
  Sparkles,
  Youtube,
} from 'lucide-react';
import {
  MANTRAS_CATEGORIES,
  MANTRAS_DATA,
  MantraCategoryId,
  MantraDirectoryEntry,
  findMantraEntry,
} from '../data/mantrasData';
import { YOUTUBE_CHANNELS } from '../data/mudrasMantrasData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import { reapplyGoogleTranslate } from '../utils/googleTranslate';

export type MantraViewMode = 'detail' | 'list';

interface MantrasMediaViewProps {
  language: LanguageCode;
  initialMantraId?: string;
  initialCategory?: MantraCategoryId | 'all';
  initialViewMode?: MantraViewMode;
  onSelectMantra?: (mantraId: string, category?: MantraCategoryId) => void;
}

function AudioPlayerSlot({ entry }: { entry: MantraDirectoryEntry }) {
  const { youtubeUrl, sunoUrl, veenaUrl, description } = entry.audioSlot;
  const hasAnyLink = Boolean(youtubeUrl || sunoUrl || veenaUrl);

  return (
    <div className="bg-[#FAF8F2]/90 border border-dashed border-[#D4AF37]/80 rounded-md p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#14452F]">
          <Headphones className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>05. Audio / Soundscape Player Slot</span>
        </div>
        <span className="text-[11px] font-medium text-[#3B1E14]/65">
          {hasAnyLink ? 'Audio Available' : 'Ready for Future Embed'}
        </span>
      </div>

      {hasAnyLink ? (
        <div className="flex flex-wrap gap-2.5">
          {youtubeUrl && (
            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#14452F] text-[#FAF8F2] rounded hover:bg-[#2E7D32] transition-colors"
            >
              <Youtube className="w-4 h-4 text-[#D4AF37]" />
              <span>Play on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          )}
          {sunoUrl && (
            <a
              href={sunoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#14452F] text-[#FAF8F2] rounded hover:bg-[#2E7D32] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>Listen on Suno AI</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          )}
          {veenaUrl && (
            <a
              href={veenaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#14452F] text-[#FAF8F2] rounded hover:bg-[#2E7D32] transition-colors"
            >
              <Music2 className="w-4 h-4 text-[#D4AF37]" />
              <span>Play Classical Veena</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-[#3B1E14]/80 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap gap-2 text-xs font-medium text-[#14452F]/90">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#D4AF37]/45 rounded">
              <Youtube className="w-3.5 h-3.5 text-[#14452F]" />
              YouTube Embed Slot
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#D4AF37]/45 rounded">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              Suno AI Audio Slot
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-[#D4AF37]/45 rounded">
              <Music2 className="w-3.5 h-3.5 text-[#2E7D32]" />
              Classical Veena Slot
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function MantrasMediaView({
  language,
  initialMantraId,
  initialCategory,
  initialViewMode = 'detail',
  onSelectMantra,
}: MantrasMediaViewProps) {
  const strings = UI_STRINGS[language];
  const channel = YOUTUBE_CHANNELS[language];

  const [categoryFilter, setCategoryFilter] = useState<MantraCategoryId | 'all'>(
    initialCategory || 'all'
  );
  const [viewMode, setViewMode] = useState<MantraViewMode>(initialViewMode);
  const [selectedMantraId, setSelectedMantraId] = useState<string>(() => {
    const found = findMantraEntry(initialMantraId);
    return found ? found.id : MANTRAS_DATA[0].id;
  });
  const [japaCount, setJapaCount] = useState(0);

  // Sync external route/navigation changes
  useEffect(() => {
    if (initialViewMode === 'list') {
      setViewMode('list');
      setCategoryFilter(initialCategory || 'all');
      return;
    }

    if (initialMantraId) {
      const found = findMantraEntry(initialMantraId);
      if (found) {
        setSelectedMantraId(found.id);
        setCategoryFilter(initialCategory || found.category);
        setViewMode('detail');
        setJapaCount(0);
        return;
      }
    }

    if (initialCategory && initialCategory !== 'all') {
      setCategoryFilter(initialCategory);
      const firstInCat = MANTRAS_DATA.find((item) => item.category === initialCategory);
      if (firstInCat) {
        setSelectedMantraId(firstInCat.id);
        setJapaCount(0);
      }
      setViewMode('detail');
    } else if (initialCategory === 'all') {
      setCategoryFilter('all');
      setViewMode('detail');
    }
  }, [initialMantraId, initialCategory, initialViewMode]);

  useEffect(() => {
    reapplyGoogleTranslate();
  }, [categoryFilter, viewMode, selectedMantraId, language]);

  const visibleEntries = useMemo(() => {
    if (categoryFilter === 'all') return MANTRAS_DATA;
    return MANTRAS_DATA.filter((item) => item.category === categoryFilter);
  }, [categoryFilter]);

  const activeEntry = useMemo(() => {
    const matchInVisible = visibleEntries.find((item) => item.id === selectedMantraId);
    if (matchInVisible) return matchInVisible;
    return findMantraEntry(selectedMantraId) || visibleEntries[0] || MANTRAS_DATA[0];
  }, [visibleEntries, selectedMantraId]);

  const handleOpenEntry = (entry: MantraDirectoryEntry) => {
    setSelectedMantraId(entry.id);
    setViewMode('detail');
    setJapaCount(0);
    onSelectMantra?.(entry.id, entry.category);
  };

  const handleFilterTabClick = (nextCat: MantraCategoryId | 'all') => {
    setCategoryFilter(nextCat);
    if (nextCat === 'all') {
      setViewMode('list');
      return;
    }
    setViewMode('detail');
    const first = MANTRAS_DATA.find((item) => item.category === nextCat);
    if (first) {
      setSelectedMantraId(first.id);
      setJapaCount(0);
      onSelectMantra?.(first.id, first.category);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="border-b border-[#D4AF37]/60 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="section-ribbon rounded-lg px-5 py-3.5 max-w-3xl">
          <p className="text-xs text-[#F6E3A1] mb-1">
            {strings.mantrasEyebrowPrefix} {channel.name} ({channel.handle})
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
            Mantras &amp; Soundscapes
          </h2>
          <p className="text-sm sm:text-[15px] text-[#FAF8F2]/90 mt-1.5 max-w-3xl leading-relaxed">
            Browse the complete directory of classical Sacred Mantras and calming Soundscapes.
            Select any entry from the directory to open its structured practice guide, 108 Japa
            counter, and audio player slot.
          </p>
        </div>

        <a
          href={`${channel.url}?sub_confirmation=1`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14452F] border border-[#D4AF37]/70 text-[#FAF8F2] text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2E7D32] transition-colors whitespace-nowrap shrink-0 self-start shadow-md"
        >
          <Youtube className="w-4 h-4 text-[#D4AF37]" />
          <span>{strings.subscribeYouTube}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>

      {/* Top Bar: Category Filter Tabs */}
      <div className="glass-card rounded-lg p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#FAF8F2]/90 border border-[#D4AF37]/35 rounded-md p-1">
          <button
            type="button"
            onClick={() => handleFilterTabClick('all')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              viewMode === 'list' && categoryFilter === 'all'
                ? 'bg-[#14452F] text-[#FAF8F2]'
                : 'text-[#14452F] hover:bg-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>All Mantras &amp; Sounds List</span>
          </button>

          {MANTRAS_CATEGORIES.map((cat) => {
            const isActive = viewMode === 'detail' && categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleFilterTabClick(cat.id)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#14452F] text-[#FAF8F2]'
                    : 'text-[#14452F] hover:bg-white'
                }`}
              >
                {cat.index}. {cat.label}{' '}
                <span
                  className={`font-mono text-[11px] ml-0.5 ${
                    isActive ? 'text-[#D4AF37]' : 'text-[#3B1E14]/55'
                  }`}
                >
                  ({cat.count})
                </span>
              </button>
            );
          })}
        </div>

        {viewMode === 'detail' && (
          <button
            type="button"
            onClick={() => {
              setCategoryFilter('all');
              setViewMode('list');
            }}
            className="text-xs font-semibold text-[#14452F] hover:text-[#2E7D32] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>View Full Index Grid</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37]" />
          </button>
        )}
      </div>

      {/* FULL INDEX GRID MODE ("All Mantras & Sounds List") */}
      {viewMode === 'list' ? (
        <section className="space-y-8">
          {MANTRAS_CATEGORIES.map((cat) => {
            const catItems = MANTRAS_DATA.filter((item) => item.category === cat.id);
            return (
              <div key={cat.id} className="space-y-4">
                <div className="border-b border-[#D4AF37]/35 pb-2.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                    {cat.index}. {cat.label} ({cat.count})
                  </h3>
                  <p className="text-sm text-[#2A2018]/80 mt-1">{cat.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {catItems.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => handleOpenEntry(entry)}
                      className="text-left glass-card rounded-lg p-5 hover:border-[#14452F]/55 transition-colors flex flex-col justify-between gap-4 group cursor-pointer"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#3B1E14]/65">
                          <span className="font-mono tabular-nums">
                            {String(entry.index).padStart(2, '0')}
                          </span>
                          <span>{entry.categoryLabel}</span>
                        </div>
                        <h4 className="font-display text-2xl font-semibold text-[#14452F] group-hover:text-[#2E7D32] transition-colors leading-snug">
                          {entry.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#2A2018]/80 leading-relaxed line-clamp-3">
                          {entry.purpose}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-[#D4AF37]/25 text-xs font-semibold text-[#14452F] group-hover:text-[#2E7D32]">
                        <span>Open Detailed Guide</span>
                        <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      ) : (
        /* MASTER DIRECTORY + SINGLE DETAIL VIEW */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sticky Sidebar: Complete Mantras & Sounds Directory */}
          <aside className="lg:col-span-4 lg:sticky lg:top-[168px] glass-card rounded-lg overflow-hidden">
            <div className="bg-[#14452F] text-[#FAF8F2] px-4 py-3.5 border-b border-[#D4AF37]/40">
              <h3 className="text-sm font-semibold">
                Complete Mantras &amp; Sounds Directory
              </h3>
              <p className="text-[11px] text-[#FAF8F2]/75 mt-0.5">
                {visibleEntries.length} entries available · Select to read
              </p>
            </div>

            <nav
              aria-label="Mantras and Soundscapes directory"
              className="divide-y divide-[#D4AF37]/25 max-h-[65vh] overflow-y-auto"
            >
              {visibleEntries.map((entry) => {
                const isSelected = entry.id === activeEntry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleOpenEntry(entry)}
                    className={`w-full text-left px-4 py-3 transition-colors flex items-start gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#14452F] text-[#FAF8F2]'
                        : 'hover:bg-[#FAF8F2] text-[#2A2018]'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 mt-0.5 ${
                        isSelected ? 'text-[#D4AF37] font-semibold' : 'text-[#3B1E14]/50'
                      }`}
                    >
                      {String(entry.index).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-sm font-semibold leading-snug ${
                          isSelected ? 'text-[#FAF8F2]' : 'text-[#14452F]'
                        }`}
                      >
                        {entry.title}
                      </div>
                      <div
                        className={`text-[11px] truncate mt-0.5 ${
                          isSelected ? 'text-[#FAF8F2]/75' : 'text-[#3B1E14]/65'
                        }`}
                      >
                        {entry.categoryLabel}
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>

            {categoryFilter !== 'all' && (
              <div className="p-3 bg-[#FAF8F2]/90 border-t border-[#D4AF37]/30">
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter('all');
                  }}
                  className="w-full text-center text-xs font-semibold text-[#14452F] hover:text-[#2E7D32] py-1 cursor-pointer"
                >
                  Show All {MANTRAS_DATA.length} Entries in Sidebar
                </button>
              </div>
            )}
          </aside>

          {/* Right Main Panel: Selected Entry Detail View ONLY */}
          <article className="lg:col-span-8 glass-card rounded-lg p-6 sm:p-8 space-y-6">
            {/* Title & Category */}
            <div className="border-b border-[#D4AF37]/40 pb-5 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#3B1E14]/75">
                <span className="font-mono font-semibold text-[#14452F] bg-[#FAF8F2] border border-[#D4AF37]/50 rounded px-2 py-0.5 tabular-nums">
                  {String(activeEntry.index).padStart(2, '0')}
                </span>
                <span className="font-medium text-[#2E7D32]">
                  {activeEntry.categoryLabel}
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] leading-tight">
                {activeEntry.title}
              </h3>
              <p className="text-sm text-[#3B1E14]/75">{activeEntry.subtitle}</p>
            </div>

            {/* Sanskrit Text Box (for Sacred Mantras) */}
            {activeEntry.sanskritText && (
              <div className="bg-[#FAF8F2] border border-[#D4AF37]/45 rounded-md p-5 text-center space-y-2">
                <p className="text-xl sm:text-2xl font-medium text-[#3B1E14] leading-relaxed">
                  {activeEntry.sanskritText}
                </p>
                {activeEntry.transliteration && (
                  <p className="text-xs sm:text-sm italic text-[#14452F] leading-relaxed">
                    {activeEntry.transliteration}
                  </p>
                )}
              </div>
            )}

            {/* Structured 5-Section Detail Grid */}
            <div className="space-y-4 text-sm sm:text-[15px]">
              {/* 01. Spiritual & Mental Purpose */}
              <section className="bg-[#FAF8F2]/75 border border-[#D4AF37]/30 rounded-md p-5 space-y-1.5">
                <h4 className="text-xs font-bold tracking-wide uppercase text-[#14452F]">
                  01. Spiritual &amp; Mental Purpose
                </h4>
                <p className="text-[#2A2018]/90 leading-relaxed">{activeEntry.purpose}</p>
              </section>

              {/* 02. How to Chant / Practice (Step-by-Step) */}
              <section className="bg-[#FAF8F2]/75 border border-[#D4AF37]/30 rounded-md p-5 space-y-3">
                <h4 className="text-xs font-bold tracking-wide uppercase text-[#14452F]">
                  02. How to Chant / Practice (Step-by-Step)
                </h4>
                <ol className="space-y-2.5 text-sm text-[#2A2018]/90 leading-relaxed">
                  {activeEntry.steps.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-[#14452F] bg-white border border-[#D4AF37]/50 rounded px-1.5 py-0.5 tabular-nums shrink-0 mt-0.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* 03 & 04 Side-by-Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="bg-[#FAF8F2]/75 border border-[#D4AF37]/30 rounded-md p-5 space-y-1.5">
                  <h4 className="text-xs font-bold tracking-wide uppercase text-[#3B1E14]">
                    03. Recommended Count &amp; Duration
                  </h4>
                  <p className="text-sm text-[#2A2018]/90 leading-relaxed">
                    {activeEntry.countAndDuration}
                  </p>
                </section>

                <section className="bg-[#FAF8F2]/75 border border-[#D4AF37]/30 rounded-md p-5 space-y-1.5">
                  <h4 className="text-xs font-bold tracking-wide uppercase text-[#2E7D32]">
                    04. Best Timing &amp; Special Tips
                  </h4>
                  <p className="text-sm text-[#2A2018]/90 leading-relaxed">
                    {activeEntry.bestTimingAndTips}
                  </p>
                </section>
              </div>

              {/* 05. Audio / Soundscape Player Slot */}
              <AudioPlayerSlot entry={activeEntry} />
            </div>

            {/* Interactive 108 Japa Mala Counter (for Sacred Mantras) */}
            {activeEntry.category === 'sacred-mantras' && (
              <div className="bg-[#14452F] text-[#FAF8F2] rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-[#D4AF37] font-medium">
                    {strings.japaTitle}
                  </div>
                  <div className="font-mono text-3xl font-bold tabular-nums mt-0.5">
                    {japaCount}{' '}
                    <span className="text-base font-normal text-[#FAF8F2]/65">/ 108</span>
                  </div>
                  <div className="w-48 h-1.5 bg-[#FAF8F2]/20 rounded-full overflow-hidden mt-2">
                    <div
                      className="h-full bg-[#D4AF37] transition-all duration-150"
                      style={{ width: `${Math.min(100, (japaCount / 108) * 100)}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setJapaCount((c) => (c >= 108 ? 108 : c + 1))}
                    className="px-5 py-2.5 bg-[#D4AF37] text-[#14452F] font-semibold text-sm rounded-md hover:bg-[#e1be4d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {japaCount >= 108 ? strings.japaComplete : strings.japaCountBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setJapaCount(0)}
                    aria-label={strings.japaResetBtn}
                    className="p-2.5 border border-[#FAF8F2]/30 rounded-md hover:bg-[#FAF8F2]/10 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </article>
        </section>
      )}
    </div>
  );
}
