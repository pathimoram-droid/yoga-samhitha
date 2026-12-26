import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Play, RotateCcw, Youtube } from 'lucide-react';
import {
  HEALING_SOUNDSCAPES_BY_LANG,
  SACRED_MANTRAS_10,
  VIDEO_LESSONS_BY_LANG,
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
  const soundscapes = HEALING_SOUNDSCAPES_BY_LANG[language];
  const videoLessons = VIDEO_LESSONS_BY_LANG[language];

  const [selectedMantraId, setSelectedMantraId] = useState(
    initialMantraId || SACRED_MANTRAS_10[0].id
  );
  const [japaCount, setJapaCount] = useState(0);

  const [activeSoundscapeId, setActiveSoundscapeId] = useState(soundscapes[0].youtubeId);
  const [autoPlaySoundscape, setAutoPlaySoundscape] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(videoLessons[0].youtubeId);
  const soundscapePlayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMantraId) {
      setSelectedMantraId(initialMantraId);
      setJapaCount(0);
    }
  }, [initialMantraId]);

  // Immediately switch both playlists when top navbar Language toggles
  useEffect(() => {
    setActiveSoundscapeId(HEALING_SOUNDSCAPES_BY_LANG[language][0].youtubeId);
    setAutoPlaySoundscape(false);
    setActiveVideoId(VIDEO_LESSONS_BY_LANG[language][0].youtubeId);
  }, [language]);

  const activeMantra =
    SACRED_MANTRAS_10.find((m) => m.id === selectedMantraId) || SACRED_MANTRAS_10[0];
  const activeSoundscape =
    soundscapes.find((s) => s.youtubeId === activeSoundscapeId) || soundscapes[0];
  const activeVideo =
    videoLessons.find((v) => v.youtubeId === activeVideoId) || videoLessons[0];

  const handlePlaySoundscape = (youtubeId: string) => {
    setActiveSoundscapeId(youtubeId);
    setAutoPlaySoundscape(true);
    soundscapePlayerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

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

      {/* 2. Healing Soundscapes (Embedded YouTube Player + Channel Grid) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D4AF37]/40 pb-3">
          <div>
            <p className="text-xs text-[#3B1E14]/65">
              {strings.soundscapesSubtitle} {channel.handle}
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#14452F]">
              {strings.soundscapesHeading}
            </h3>
          </div>
          <span className="text-xs text-[#3B1E14]/70 tabular-nums">
            {soundscapes.length} {strings.playlistLabel}
          </span>
        </div>

        {/* Active Soundscape Embedded YouTube Player */}
        <div
          ref={soundscapePlayerRef}
          className="bg-[#14452F] border border-[#D4AF37]/50 rounded-md overflow-hidden"
        >
          <div className="aspect-video w-full bg-[#0E3121]">
            <iframe
              key={`${language}-${activeSoundscape.youtubeId}-${autoPlaySoundscape ? 'ap' : 'idle'}`}
              src={`https://www.youtube.com/embed/${activeSoundscape.youtubeId}${
                autoPlaySoundscape ? '?autoplay=1' : ''
              }`}
              title={activeSoundscape.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#FAF8F2]">
            <div className="min-w-0">
              <div className="text-xs text-[#D4AF37]">
                {strings.nowPlayingLabel} · {activeSoundscape.category}
              </div>
              <h4 className="font-display text-2xl font-semibold leading-snug mt-0.5">
                {activeSoundscape.title}
              </h4>
              <p className="text-sm text-[#FAF8F2]/80 mt-1">
                {activeSoundscape.description}
              </p>
            </div>
            <a
              href={activeSoundscape.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#D4AF37]/70 text-[#D4AF37] text-xs font-semibold rounded-md hover:bg-[#D4AF37] hover:text-[#14452F] transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <span>{strings.watchOnYouTube}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Soundscape Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {soundscapes.map((track, idx) => {
            const isPlaying = activeSoundscape.youtubeId === track.youtubeId;
            return (
              <article
                key={track.id}
                onClick={() => handlePlaySoundscape(track.youtubeId)}
                className={`border rounded-md overflow-hidden flex flex-col transition-colors cursor-pointer ${
                  isPlaying
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#D4AF37]'
                    : 'bg-white text-[#2A2018] border-[#D4AF37]/40 hover:border-[#14452F]'
                }`}
              >
                <div className="aspect-video relative bg-[#0E3121] overflow-hidden">
                  <img
                    src={`https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`}
                    alt={track.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-xs font-mono tabular-nums text-[#FAF8F2]">
                    {String(idx + 1).padStart(2, '0')} · {track.category}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1 gap-3">
                  <h4
                    className={`font-display text-xl font-semibold leading-snug ${
                      isPlaying ? 'text-[#FAF8F2]' : 'text-[#14452F]'
                    }`}
                  >
                    {track.title}
                  </h4>
                  <p
                    className={`text-xs leading-relaxed flex-1 ${
                      isPlaying ? 'text-[#FAF8F2]/80' : 'text-[#2A2018]/75'
                    }`}
                  >
                    {track.description}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-current/15">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlaySoundscape(track.youtubeId);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                        isPlaying
                          ? 'bg-[#D4AF37] text-[#14452F]'
                          : 'bg-[#14452F] text-[#FAF8F2] hover:bg-[#2E7D32]'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>{isPlaying ? strings.playingLabel : strings.playSoundscapeLabel}</span>
                    </button>
                    <a
                      href={track.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex items-center gap-1 text-xs font-medium hover:underline ${
                        isPlaying ? 'text-[#D4AF37]' : 'text-[#14452F]'
                      }`}
                    >
                      <span>{strings.watchOnYouTube}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Guided Video Lessons */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D4AF37]/40 pb-3">
          <div>
            <p className="text-xs text-[#3B1E14]/65">
              {strings.videoLessonsSubtitle} {channel.name}
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#14452F] flex items-center gap-2">
              <Youtube className="w-6 h-6 text-[#D4AF37]" />
              <span>{strings.videoLessonsHeading}</span>
            </h3>
          </div>

          <a
            href={`${channel.url}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAF8F2] border border-[#D4AF37]/60 text-[#14452F] text-xs font-semibold rounded-md hover:bg-[#14452F] hover:text-[#FAF8F2] transition-colors whitespace-nowrap shrink-0 self-start"
          >
            <Youtube className="w-4 h-4 text-[#D4AF37]" />
            <span>{strings.subscribeYouTube} ({channel.handle})</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#14452F] border border-[#D4AF37]/40 rounded-md overflow-hidden">
            <div className="aspect-video w-full bg-[#0E3121]">
              <iframe
                key={`${language}-vid-${activeVideo.youtubeId}`}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-5 text-[#FAF8F2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-xs text-[#D4AF37]">{activeVideo.category}</div>
                <h4 className="font-display text-2xl font-semibold mt-0.5 leading-snug">
                  {activeVideo.title}
                </h4>
                <p className="text-sm text-[#FAF8F2]/80 mt-1">{activeVideo.description}</p>
              </div>
              <a
                href={activeVideo.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#D4AF37]/70 text-[#D4AF37] text-xs font-semibold rounded-md hover:bg-[#D4AF37] hover:text-[#14452F] transition-colors whitespace-nowrap shrink-0 self-start"
              >
                <span>{strings.watchOnYouTube}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            {videoLessons.map((vid, idx) => {
              const isSelected = vid.youtubeId === activeVideo.youtubeId;
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideoId(vid.youtubeId)}
                  className={`w-full text-left p-4 rounded-md border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#14452F] text-[#FAF8F2] border-[#D4AF37]'
                      : 'bg-white text-[#2A2018] border-[#D4AF37]/35 hover:bg-[#F3EFE4]'
                  }`}
                >
                  <div
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'text-[#D4AF37]' : 'text-[#3B1E14]/60'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {vid.category}
                  </div>
                  <div className="font-semibold text-sm mt-1 leading-snug">{vid.title}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
