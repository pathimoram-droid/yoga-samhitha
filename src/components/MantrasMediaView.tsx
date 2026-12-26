import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX, Youtube } from 'lucide-react';
import {
  SACRED_MANTRAS_10,
  SOUNDSCAPE_TRACKS,
  VIDEO_LESSONS,
} from '../data/mudrasMantrasData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';

interface MantrasMediaViewProps {
  language: LanguageCode;
  initialMantraId?: string;
}

export function MantrasMediaView({ language, initialMantraId }: MantrasMediaViewProps) {
  const strings = UI_STRINGS[language];
  const [selectedMantraId, setSelectedMantraId] = useState(
    initialMantraId || SACRED_MANTRAS_10[0].id
  );
  const [japaCount, setJapaCount] = useState(0);
  const [activeVideoId, setActiveVideoId] = useState(VIDEO_LESSONS[0].youtubeId);

  // Real Web Audio API Soundscape Synthesizer (432 Hz / 369 Hz / 999 Hz)
  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.22);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRefs = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    if (initialMantraId) {
      setSelectedMantraId(initialMantraId);
      setJapaCount(0);
    }
  }, [initialMantraId]);

  const stopSoundscape = () => {
    if (gainRef.current && audioCtxRef.current) {
      try {
        gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.15);
      } catch {
        // ignore audio context teardown race
      }
    }
    const oldOscs = oscRefs.current;
    setTimeout(() => {
      oldOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // already stopped
        }
      });
    }, 250);
    oscRefs.current = [];
    setPlayingTrackId(null);
  };

  useEffect(() => {
    return () => {
      oscRefs.current.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // ignore
        }
      });
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current && playingTrackId) {
      gainRef.current.gain.setTargetAtTime(volume * 0.18, audioCtxRef.current.currentTime, 0.1);
    }
  }, [volume, playingTrackId]);

  const toggleSoundscape = (trackId: string, baseHz: number) => {
    if (playingTrackId === trackId) {
      stopSoundscape();
      return;
    }

    // Stop any previous tone cleanly
    oscRefs.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // ignore
      }
    });
    oscRefs.current = [];

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(ctx.destination);
    masterGain.gain.setTargetAtTime(volume * 0.18, ctx.currentTime, 0.4);
    gainRef.current = masterGain;

    // Create warm layered harmonic drone (fundamental + subtle fifth/octave)
    const freqs =
      baseHz === 999 ? [baseHz, baseHz * 0.5] : [baseHz, baseHz * 1.5, baseHz * 0.5];
    const gains = freqs.length === 3 ? [0.6, 0.18, 0.28] : [0.45, 0.3];

    const createdOscs = freqs.map((f, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      g.gain.setValueAtTime(gains[i], ctx.currentTime);
      osc.connect(g);
      g.connect(masterGain);
      osc.start();
      return osc;
    });

    oscRefs.current = createdOscs;
    setPlayingTrackId(trackId);
  };

  const activeMantra =
    SACRED_MANTRAS_10.find((m) => m.id === selectedMantraId) || SACRED_MANTRAS_10[0];
  const activeVideo =
    VIDEO_LESSONS.find((v) => v.youtubeId === activeVideoId) || VIDEO_LESSONS[0];

  return (
    <div className="space-y-12">
      <div className="border-b border-[#D4AF37]/45 pb-6">
        <p className="text-xs text-[#3B1E14]/65 mb-1">
          Sacred Sound Traditions &amp; Relaxing Nature Mantra
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
          {strings.navMantras}
        </h2>
        <p className="text-sm text-[#2A2018]/80 mt-2 max-w-2xl">
          Complete guide to 10 classical sacred mantras with an interactive 108-count Japa tracker, live 432 Hz / 369 Hz / 999 Hz healing frequency soundscapes, and curated YOGA SAMHITHA video lessons.
        </p>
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
                  <div className="text-sm font-medium">{m.name}</div>
                  <div
                    className={`text-[11px] truncate ${
                      isSelected ? 'text-[#FAF8F2]/75' : 'text-[#3B1E14]/60'
                    }`}
                  >
                    {m.recommendedCount}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <article className="lg:col-span-7 xl:col-span-8 bg-white border border-[#D4AF37]/40 rounded-md p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D4AF37]/30 pb-4">
            <div className="text-xs text-[#3B1E14]/70 mb-1">
              Mantra {String(activeMantra.index).padStart(2, '0')} of 10 · {activeMantra.bestTime}
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
              {activeMantra.name}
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
              <dt className="text-xs font-semibold text-[#3B1E14] mb-1">Meaning</dt>
              <dd className="text-[#2A2018]/85 leading-relaxed">{activeMantra.meaning}</dd>
            </div>
            <div className="bg-[#FAF8F2]/70 border border-[#D4AF37]/25 rounded-md p-4">
              <dt className="text-xs font-semibold text-[#14452F] mb-1">Purpose &amp; Benefits</dt>
              <dd className="text-[#2A2018]/85 leading-relaxed">{activeMantra.purpose}</dd>
            </div>
            <div className="bg-[#FAF8F2]/70 border border-[#D4AF37]/25 rounded-md p-4 md:col-span-2">
              <dt className="text-xs font-semibold text-[#14452F] mb-1">
                How to Chant · Count: {activeMantra.recommendedCount}
              </dt>
              <dd className="text-[#2A2018]/85 leading-relaxed">{activeMantra.howToChant}</dd>
            </div>
          </dl>

          {/* Interactive 108 Japa Mala Counter */}
          <div className="bg-[#14452F] text-[#FAF8F2] rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#D4AF37] font-medium">
                108-Bead Digital Japa Counter
              </div>
              <div className="font-mono text-3xl font-bold tabular-nums mt-0.5">
                {japaCount} <span className="text-base font-normal text-[#FAF8F2]/65">/ 108</span>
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
                {japaCount >= 108 ? 'Mala Complete' : 'Count +1 Bead'}
              </button>
              <button
                type="button"
                onClick={() => setJapaCount(0)}
                aria-label="Reset Japa counter"
                className="p-2.5 border border-[#FAF8F2]/30 rounded-md hover:bg-[#FAF8F2]/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </section>

      {/* 2. Healing Frequency Soundscapes (432 Hz / 369 Hz / 999 Hz) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D4AF37]/40 pb-3">
          <div>
            <p className="text-xs text-[#3B1E14]/65">Live Ambient Harmonic Player</p>
            <h3 className="font-display text-3xl font-semibold text-[#14452F]">
              432 Hz · 369 Hz · 999 Hz Healing Soundscapes
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#3B1E14]">
            {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <label htmlFor="soundscape-vol">Volume</label>
            <input
              id="soundscape-vol"
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-24 accent-[#14452F]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SOUNDSCAPE_TRACKS.map((track) => {
            const isPlaying = playingTrackId === track.id;
            return (
              <div
                key={track.id}
                className={`border rounded-md p-6 flex flex-col gap-4 transition-colors ${
                  isPlaying
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#D4AF37]'
                    : 'bg-white text-[#2A2018] border-[#D4AF37]/40'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`font-mono text-2xl font-bold tabular-nums ${
                      isPlaying ? 'text-[#D4AF37]' : 'text-[#14452F]'
                    }`}
                  >
                    {track.frequencyHz} Hz
                  </span>
                  <span
                    className={`text-xs ${
                      isPlaying ? 'text-[#FAF8F2]/75' : 'text-[#3B1E14]/65'
                    }`}
                  >
                    {track.durationSuggestion}
                  </span>
                </div>

                <div>
                  <h4
                    className={`font-display text-xl font-semibold ${
                      isPlaying ? 'text-[#FAF8F2]' : 'text-[#14452F]'
                    }`}
                  >
                    {track.title}
                  </h4>
                  <p
                    className={`text-xs mt-1 leading-relaxed ${
                      isPlaying ? 'text-[#FAF8F2]/80' : 'text-[#2A2018]/75'
                    }`}
                  >
                    {track.harmonicDescription}
                  </p>
                </div>

                <div
                  className={`text-[11px] pt-2 border-t flex-1 ${
                    isPlaying
                      ? 'border-[#FAF8F2]/20 text-[#FAF8F2]/80'
                      : 'border-[#D4AF37]/25 text-[#3B1E14]/75'
                  }`}
                >
                  <strong>Best For:</strong> {track.idealFor}
                </div>

                <button
                  type="button"
                  onClick={() => toggleSoundscape(track.id, track.frequencyHz)}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                    isPlaying
                      ? 'bg-[#D4AF37] text-[#14452F] hover:bg-[#e1be4d]'
                      : 'bg-[#14452F] text-[#FAF8F2] hover:bg-[#2E7D32]'
                  }`}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      <span>Stop Tone</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      <span>Play {track.frequencyHz} Hz</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. YOGA SAMHITHA YouTube Video Lessons */}
      <section className="space-y-5">
        <div className="border-b border-[#D4AF37]/40 pb-3">
          <p className="text-xs text-[#3B1E14]/65">Audio / Video Guided Practice</p>
          <h3 className="font-display text-3xl font-semibold text-[#14452F] flex items-center gap-2">
            <Youtube className="w-6 h-6 text-[#D4AF37]" />
            <span>Guided Video Lessons</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-[#14452F] border border-[#D4AF37]/40 rounded-md overflow-hidden">
            <div className="aspect-video w-full bg-[#0E3121]">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}`}
                title={activeVideo.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-5 text-[#FAF8F2]">
              <div className="text-xs text-[#D4AF37]">
                {activeVideo.category} · {activeVideo.duration}
              </div>
              <h4 className="font-display text-2xl font-semibold mt-0.5">
                {activeVideo.title}
              </h4>
              <p className="text-sm text-[#FAF8F2]/80 mt-1">{activeVideo.description}</p>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            {VIDEO_LESSONS.map((vid) => {
              const isSelected = vid.youtubeId === activeVideoId;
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
                    {vid.category} · {vid.duration}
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
