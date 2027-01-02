import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Play, Youtube } from 'lucide-react';
import {
  HEALING_SOUNDSCAPES_BY_LANG,
  VIDEO_LESSONS_BY_LANG,
  YOUTUBE_CHANNELS,
} from '../data/mudrasMantrasData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';

interface GlobalYouTubeSectionProps {
  language: LanguageCode;
}

export function GlobalYouTubeSection({ language }: GlobalYouTubeSectionProps) {
  const strings = UI_STRINGS[language];
  const channel = YOUTUBE_CHANNELS[language];
  const soundscapes = HEALING_SOUNDSCAPES_BY_LANG[language];
  const videoLessons = VIDEO_LESSONS_BY_LANG[language];

  const [activeSoundscapeId, setActiveSoundscapeId] = useState(soundscapes[0].youtubeId);
  const [autoPlaySoundscape, setAutoPlaySoundscape] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(videoLessons[0].youtubeId);
  const soundscapePlayerRef = useRef<HTMLDivElement>(null);

  // Immediately switch both playlists when top navbar Language toggles
  useEffect(() => {
    setActiveSoundscapeId(HEALING_SOUNDSCAPES_BY_LANG[language][0].youtubeId);
    setAutoPlaySoundscape(false);
    setActiveVideoId(VIDEO_LESSONS_BY_LANG[language][0].youtubeId);
  }, [language]);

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
    <aside
      aria-label={strings.soundscapesHeading}
      className="w-full border-t border-[#D4AF37]/40"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-12">
        {/* 1. Healing Soundscapes (Embedded YouTube Player + Channel Grid) */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D4AF37]/60 pb-3">
            <div className="section-ribbon rounded-lg px-4 py-2.5 w-fit">
              <p className="text-xs text-[#F6E3A1]">
                {strings.soundscapesSubtitle} {channel.handle}
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
                {strings.soundscapesHeading}
              </h3>
            </div>
            <span className="section-ribbon rounded-md px-3 py-1 text-xs text-[#F6E3A1] tabular-nums w-fit">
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
                loading="lazy"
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
                      : 'glass-card text-[#2A2018] hover:border-[#14452F]/50'
                  }`}
                >
                  <div className="aspect-video relative bg-[#0E3121] overflow-hidden">
                    <img
                      src={`https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`}
                      alt={track.title}
                      loading="lazy"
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

        {/* 2. Guided Video Lessons */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D4AF37]/60 pb-3">
            <div className="section-ribbon rounded-lg px-4 py-2.5 w-fit">
              <p className="text-xs text-[#F6E3A1]">
                {strings.videoLessonsSubtitle} {channel.name}
              </p>
              <h3 className="font-display text-3xl font-semibold text-[#FAF8F2] flex items-center gap-2 leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
                <Youtube className="w-6 h-6 text-[#D4AF37]" />
                <span>{strings.videoLessonsHeading}</span>
              </h3>
            </div>

            <a
              href={`${channel.url}?sub_confirmation=1`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#14452F]/90 border border-[#D4AF37]/70 text-[#FAF8F2] text-xs font-semibold rounded-md hover:bg-[#2E7D32] transition-colors whitespace-nowrap shrink-0 self-start shadow-md"
            >
              <Youtube className="w-4 h-4 text-[#D4AF37]" />
              <span>
                {strings.subscribeYouTube} ({channel.handle})
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-[#14452F] border border-[#D4AF37]/40 rounded-md overflow-hidden">
              <div className="aspect-video w-full bg-[#0E3121]">
                <iframe
                  key={`${language}-vid-${activeVideo.youtubeId}`}
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}`}
                  title={activeVideo.title}
                  loading="lazy"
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
                        : 'glass-card text-[#2A2018] hover:bg-white/[0.94]'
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
    </aside>
  );
}
