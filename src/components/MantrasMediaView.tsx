import { useEffect, useState } from 'react';
import {
  Clock,
  ExternalLink,
  Headphones,
  Music2,
  RotateCcw,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { MANTRAS_MASTER_10, MantraMasterCard } from '../data/mantrasMaster10';
import { YOUTUBE_CHANNELS } from '../data/mudrasMantrasData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import { reapplyGoogleTranslate } from '../utils/googleTranslate';

interface MantrasMediaViewProps {
  language: LanguageCode;
  initialMantraId?: string;
  onSelectMantra?: (mantraId: string) => void;
}

function AudioPlaceholderSlot({ mantra }: { mantra: MantraMasterCard }) {
  const hasAnyLink =
    Boolean(mantra.audioSlots.youtubeUrl) ||
    Boolean(mantra.audioSlots.sunoUrl) ||
    Boolean(mantra.audioSlots.veenaUrl);

  return (
    <div className="bg-[#FAF8F2]/90 border border-dashed border-[#D4AF37]/70 rounded-md p-3.5 space-y-2.5">
      <div className="flex items-center gap-2 text-xs font-semibold text-[#3B1E14]">
        <Headphones className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
        <span>Audio &amp; Soundscape Slot</span>
      </div>

      {hasAnyLink ? (
        <div className="flex flex-wrap gap-2">
          {mantra.audioSlots.youtubeUrl && (
            <a
              href={mantra.audioSlots.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#14452F] text-[#FAF8F2] rounded hover:bg-[#2E7D32] transition-colors"
            >
              <Youtube className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>YouTube</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          )}
          {mantra.audioSlots.sunoUrl && (
            <a
              href={mantra.audioSlots.sunoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#14452F] text-[#FAF8F2] rounded hover:bg-[#2E7D32] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Suno AI</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          )}
          {mantra.audioSlots.veenaUrl && (
            <a
              href={mantra.audioSlots.veenaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#14452F] text-[#FAF8F2] rounded hover:bg-[#2E7D32] transition-colors"
            >
              <Music2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Classical Veena</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-xs text-[#3B1E14]/75 leading-relaxed">
            Reserved embed slot for upcoming guided audio recordings and instrumental tracks.
          </p>
          <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-[#14452F]/85">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-[#D4AF37]/40 rounded">
              <Youtube className="w-3 h-3 text-[#14452F]" />
              YouTube
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-[#D4AF37]/40 rounded">
              <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              Suno AI
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-[#D4AF37]/40 rounded">
              <Music2 className="w-3 h-3 text-[#2E7D32]" />
              Classical Veena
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
  onSelectMantra,
}: MantrasMediaViewProps) {
  const strings = UI_STRINGS[language];
  const channel = YOUTUBE_CHANNELS[language];

  const [selectedMantraId, setSelectedMantraId] = useState(
    initialMantraId || MANTRAS_MASTER_10[0].id
  );
  const [japaCount, setJapaCount] = useState(0);

  useEffect(() => {
    if (initialMantraId) {
      setSelectedMantraId(initialMantraId);
      setJapaCount(0);
      const targetEl = document.getElementById(`mantra-card-${initialMantraId}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [initialMantraId]);

  useEffect(() => {
    reapplyGoogleTranslate();
  }, [selectedMantraId, language]);

  const activeMantra =
    MANTRAS_MASTER_10.find((m) => m.id === selectedMantraId) || MANTRAS_MASTER_10[0];

  const selectMantra = (mantraId: string) => {
    setSelectedMantraId(mantraId);
    setJapaCount(0);
    onSelectMantra?.(mantraId);
  };

  return (
    <div className="space-y-10">
      {/* Header Banner */}
      <div className="border-b border-[#D4AF37]/45 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#3B1E14]/65 mb-1">
            {strings.mantrasEyebrowPrefix} {channel.name} ({channel.handle})
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
            Mantras &amp; Soundscapes
          </h2>
          <p className="text-sm sm:text-[15px] text-[#2A2018]/80 mt-2 max-w-3xl leading-relaxed">
            Ten foundational Vedic and meditative mantras with spiritual purpose, chanting method,
            traditional count, practice tips, an interactive 108 Japa Mala counter, and reserved
            audio embed slots for YouTube, Suno AI, and Classical Veena recordings.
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

      {/* Interactive 108 Japa Mala Counter Bar */}
      <section className="bg-[#14452F] text-[#FAF8F2] rounded-lg p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1 min-w-0">
          <div className="text-xs text-[#D4AF37] font-medium">
            {strings.japaTitle} · Active Mantra {String(activeMantra.index).padStart(2, '0')} of 10
          </div>
          <div className="font-display text-2xl sm:text-3xl font-semibold leading-snug truncate">
            {activeMantra.title}
          </div>
          <p className="text-xs text-[#FAF8F2]/80 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
            <span>{activeMantra.bestTime}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
          <div>
            <div className="font-mono text-3xl font-bold tabular-nums leading-none">
              {japaCount}{' '}
              <span className="text-base font-normal text-[#FAF8F2]/65">/ 108</span>
            </div>
            <div className="w-44 h-1.5 bg-[#FAF8F2]/20 rounded-full overflow-hidden mt-2">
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
      </section>

      {/* 10 Sacred Mantras Master Cards Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {MANTRAS_MASTER_10.map((mantra) => {
          const isSelected = mantra.id === activeMantra.id;
          return (
            <article
              key={mantra.id}
              id={`mantra-card-${mantra.id}`}
              className={`glass-card rounded-lg p-6 flex flex-col justify-between gap-5 transition-colors ${
                isSelected
                  ? 'border-[#14452F] ring-1 ring-[#14452F]/25'
                  : 'hover:border-[#14452F]/45'
              }`}
            >
              <div className="space-y-4">
                {/* Title Row */}
                <div className="flex items-start justify-between gap-3 border-b border-[#D4AF37]/35 pb-3">
                  <div>
                    <p className="font-mono text-xs text-[#3B1E14]/60 tabular-nums">
                      Mantra {String(mantra.index).padStart(2, '0')} of 10
                    </p>
                    <h3 className="font-display text-2xl sm:text-[26px] font-semibold text-[#14452F] leading-snug mt-0.5">
                      {mantra.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => selectMantra(mantra.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#14452F] text-[#FAF8F2]'
                        : 'bg-[#FAF8F2] text-[#14452F] border border-[#D4AF37]/50 hover:bg-[#14452F] hover:text-[#FAF8F2]'
                    }`}
                  >
                    {isSelected ? 'Selected for Japa' : 'Select for Japa'}
                  </button>
                </div>

                {/* Sanskrit Invocation */}
                <div className="bg-[#FAF8F2] border border-[#D4AF37]/35 rounded-md px-4 py-3 text-center space-y-1">
                  <p className="text-base sm:text-lg font-medium text-[#3B1E14] leading-relaxed">
                    {mantra.sanskritText}
                  </p>
                  <p className="text-xs italic text-[#14452F] leading-relaxed">
                    {mantra.transliteration}
                  </p>
                </div>

                {/* Master Card Fields */}
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3.5 sm:col-span-2">
                    <dt className="text-xs font-semibold text-[#14452F] mb-1">
                      Spiritual &amp; Mental Purpose
                    </dt>
                    <dd className="text-[#2A2018]/85 leading-relaxed">{mantra.purpose}</dd>
                  </div>

                  <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3.5 sm:col-span-2">
                    <dt className="text-xs font-semibold text-[#14452F] mb-1">
                      How to Chant
                    </dt>
                    <dd className="text-[#2A2018]/85 leading-relaxed">{mantra.howToChant}</dd>
                  </div>

                  <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3.5">
                    <dt className="text-xs font-semibold text-[#3B1E14] mb-1">
                      Recommended Count / Duration
                    </dt>
                    <dd className="text-[#2A2018]/85 leading-relaxed">
                      {mantra.recommendedCountDuration}
                    </dd>
                  </div>

                  <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3.5">
                    <dt className="text-xs font-semibold text-[#2E7D32] mb-1">
                      Practice Tips
                    </dt>
                    <dd className="text-[#2A2018]/85 leading-relaxed">{mantra.practiceTips}</dd>
                  </div>
                </dl>
              </div>

              {/* Future Audio Link / Embed Slot */}
              <AudioPlaceholderSlot mantra={mantra} />
            </article>
          );
        })}
      </section>
    </div>
  );
}
