import { useEffect, useState } from 'react';
import { ExternalLink, RotateCcw, Youtube } from 'lucide-react';
import {
  SACRED_MANTRAS_10,
  YOUTUBE_CHANNELS,
} from '../data/mudrasMantrasData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import { MANTRA_TRANSLATIONS, pickBi } from '../data/translations/contentTranslations';

interface MantrasMediaViewProps {
  language: LanguageCode;
  initialMantraId?: string;
  onSelectMantra?: (mantraId: string) => void;
}

export function MantrasMediaView({
  language,
  initialMantraId,
  onSelectMantra,
}: MantrasMediaViewProps) {
  const strings = UI_STRINGS[language];
  const channel = YOUTUBE_CHANNELS[language];

  const [selectedMantraId, setSelectedMantraId] = useState(
    initialMantraId || SACRED_MANTRAS_10[0].id
  );
  const [japaCount, setJapaCount] = useState(0);

  useEffect(() => {
    if (initialMantraId) {
      setSelectedMantraId(initialMantraId);
      setJapaCount(0);
    }
  }, [initialMantraId]);

  const activeMantra =
    SACRED_MANTRAS_10.find((m) => m.id === selectedMantraId) || SACRED_MANTRAS_10[0];

  return (
    <div className="space-y-12">
      <div className="border-b border-[#D4AF37]/45 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#3B1E14]/65 mb-1">
            {strings.mantrasEyebrowPrefix} {channel.name} ({channel.handle})
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
            {strings.navMantras}
          </h2>
          <p className="text-sm text-[#2A2018]/80 mt-2 max-w-2xl">
            {strings.mantrasIntro}
          </p>
        </div>

        <a
          href={`${channel.url}?sub_confirmation=1`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14452F] text-[#FAF8F2] text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2E7D32] transition-colors whitespace-nowrap shrink-0 self-start"
        >
          <Youtube className="w-4 h-4 text-[#D4AF37]" />
          <span>{strings.subscribeYouTube}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </a>
      </div>

      {/* 1. 10 Sacred Mantras + Interactive 108 Japa Counter */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 xl:col-span-4 border border-[#D4AF37]/40 bg-white rounded-md divide-y divide-[#D4AF37]/25 overflow-hidden">
          {SACRED_MANTRAS_10.map((m) => {
            const isSelected = m.id === activeMantra.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedMantraId(m.id);
                  setJapaCount(0);
                  onSelectMantra?.(m.id);
                }}
                className={`w-full text-left px-4 py-3 transition-colors flex items-baseline gap-2.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#14452F] text-[#FAF8F2]'
                    : 'hover:bg-[#FAF8F2] text-[#2A2018]'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isSelected ? 'text-[#D4AF37]' : 'text-[#3B1E14]/50'
                  }`}
                >
                  {String(m.index).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium">
                    {pickBi(MANTRA_TRANSLATIONS[m.id]?.name, m.name, language)}
                  </div>
                  <div
                    className={`text-[11px] truncate ${
                      isSelected ? 'text-[#FAF8F2]/75' : 'text-[#3B1E14]/60'
                    }`}
                  >
                    {pickBi(MANTRA_TRANSLATIONS[m.id]?.recommendedCount, m.recommendedCount, language)}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-7 xl:col-span-8 bg-white border border-[#D4AF37]/40 rounded-md p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D4AF37]/30 pb-4">
            <div className="text-xs text-[#3B1E14]/70 mb-1">
              {strings.mantraWord} {String(activeMantra.index).padStart(2, '0')} {strings.ofWord} 10 ·{' '}
              {pickBi(MANTRA_TRANSLATIONS[activeMantra.id]?.bestTime, activeMantra.bestTime, language)}
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
              {pickBi(MANTRA_TRANSLATIONS[activeMantra.id]?.name, activeMantra.name, language)}
            </h3>
          </div>

          <div className="bg-[#FAF8F2] border border-[#D4AF37]/40 rounded-md p-5 space-y-2 text-center">
            <p className="text-xl sm:text-2xl font-medium text-[#3B1E14] leading-relaxed">
              {activeMantra.sanskritText}
            </p>
            <p className="text-sm italic text-[#14452F]">
              {activeMantra.transliteration}
            </p>
          </div>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="bg-[#FAF8F2]/70 border border-[#D4AF37]/25 rounded-md p-4">
              <dt className="text-xs font-semibold text-[#3B1E14] mb-1">{strings.meaningLabel}</dt>
              <dd className="text-[#2A2018]/85 leading-relaxed">
                {pickBi(MANTRA_TRANSLATIONS[activeMantra.id]?.meaning, activeMantra.meaning, language)}
              </dd>
            </div>
            <div className="bg-[#FAF8F2]/70 border border-[#D4AF37]/25 rounded-md p-4">
              <dt className="text-xs font-semibold text-[#14452F] mb-1">
                {strings.purposeBenefitsLabel}
              </dt>
              <dd className="text-[#2A2018]/85 leading-relaxed">
                {pickBi(MANTRA_TRANSLATIONS[activeMantra.id]?.purpose, activeMantra.purpose, language)}
              </dd>
            </div>
            <div className="bg-[#FAF8F2]/70 border border-[#D4AF37]/25 rounded-md p-4 md:col-span-2">
              <dt className="text-xs font-semibold text-[#14452F] mb-1">
                {strings.howToChantLabel} ·{' '}
                {pickBi(
                  MANTRA_TRANSLATIONS[activeMantra.id]?.recommendedCount,
                  activeMantra.recommendedCount,
                  language
                )}
              </dt>
              <dd className="text-[#2A2018]/85 leading-relaxed">
                {pickBi(MANTRA_TRANSLATIONS[activeMantra.id]?.howToChant, activeMantra.howToChant, language)}
              </dd>
            </div>
          </dl>

          {/* Interactive 108 Japa Mala Counter */}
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
        </article>
      </section>
    </div>
  );
}
