import { useState } from 'react';
import { ArrowRight, BookOpen, HeartPulse, Compass, Music } from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import { DISEASES_DATA } from '../data/diseasesData';
import { DISEASE_TRANSLATIONS, pickBi } from '../data/translations/contentTranslations';
import { LOGO_FALLBACK_SRC, LOGO_SRC, NavigationTarget } from './Header';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  language: LanguageCode;
  onNavigate: (target: NavigationTarget) => void;
}

export function HomeView({ language, onNavigate }: HomeViewProps) {
  const strings = UI_STRINGS[language];
  const layers = strings.panchakosha;
  const [activeKoshaId, setActiveKoshaId] = useState(layers[0].id);
  const activeKosha = layers.find((k) => k.id === activeKoshaId) ?? layers[0];

  const encyclopediaMetrics = [
    {
      value: strings.metric1Value,
      label: strings.metric1Label,
      target: { tab: 'syllabus' as const },
    },
    {
      value: strings.metric2Value,
      label: strings.metric2Label,
      target: { tab: 'diseases' as const },
    },
    {
      value: strings.metric3Value,
      label: strings.metric3Label,
      target: { tab: 'types' as const },
    },
    {
      value: strings.metric4Value,
      label: strings.metric4Label,
      target: { tab: 'pose-guide' as const, poseCategory: 'mudras' as const },
    },
  ];

  const pillars = [
    {
      title: strings.pillar1Title,
      kicker: strings.pillar1Kicker,
      description: strings.pillar1Desc,
      image: '/src/assets/images/syllabus_manuscript_study_1798257671053.jpg',
      alt: strings.pillar1Title,
      cta: strings.pillar1Cta,
      target: { tab: 'syllabus' as const, courseId: 'level-1-ypi' },
      icon: BookOpen,
    },
    {
      title: strings.pillar2Title,
      kicker: strings.pillar2Kicker,
      description: strings.pillar2Desc,
      image: '/src/assets/images/therapy_pranayama_nature_1798257672469.jpg',
      alt: strings.pillar2Title,
      cta: strings.pillar2Cta,
      target: { tab: 'diseases' as const },
      icon: HeartPulse,
    },
    {
      title: strings.pillar3Title,
      kicker: strings.pillar3Kicker,
      description: strings.pillar3Desc,
      image: '/src/assets/images/mudras_mantra_meditation_1798257673938.jpg',
      alt: strings.pillar3Title,
      cta: strings.pillar3Cta,
      target: { tab: 'mantras' as const },
      icon: Music,
    },
  ];

  return (
    <div className="space-y-16">
      {/* Lead Editorial Hero */}
      <section className="relative rounded-md overflow-hidden border border-[#D4AF37]/60 bg-[#14452F] shadow-[0_8px_28px_rgba(14,49,33,0.16)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px] lg:min-h-[460px]">
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] lg:min-h-full overflow-hidden border-b lg:border-b-0 lg:border-r border-[#D4AF37]/45">
            <SafeImage
              src="/assets/aistudio/Gemini_Generated_Image_d14efcb55e1c9f8b_1_15116fa1.png"
              alt="Serene Indian woman meditating in a peaceful Yoga Ashram courtyard beside a carved stone Buddha statue"
              className="w-full h-full object-cover object-center"
              fallbackTitle={strings.brandTitle}
            />
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0E3121]/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#14452F]/55"
              aria-hidden="true"
            />
          </div>

          <div className="lg:col-span-5 bg-[#14452F] text-[#FAF8F2] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4AF37] bg-white shadow-md shrink-0">
                <SafeImage
                  src={LOGO_SRC}
                  fallbackSrc={LOGO_FALLBACK_SRC}
                  alt={strings.brandTitle}
                  className="w-full h-full object-cover"
                  fallbackTitle="YS"
                />
              </div>
              <p className="text-xs tracking-[0.12em] text-[#D4AF37] font-medium leading-snug">
                {strings.heroEyebrow}
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] text-balance text-[#FAF8F2]">
              {strings.heroHeadline}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#FAF8F2]/85 leading-relaxed mt-4 max-w-[46ch]">
              {strings.heroDeck}
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                type="button"
                onClick={() => onNavigate({ tab: 'diseases' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] text-[#14452F] font-semibold text-sm rounded-md hover:bg-[#e1be4d] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{strings.heroPrimaryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ tab: 'syllabus', courseId: 'level-1-ypi' })}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#D4AF37]/60 text-[#FAF8F2] font-medium text-sm rounded-md hover:bg-[#FAF8F2]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{strings.heroSecondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Encyclopedic Index Strip */}
      <section className="glass-card rounded-md grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF37]/30 overflow-hidden">
        {encyclopediaMetrics.map((metric) => (
          <button
            key={metric.label}
            type="button"
            onClick={() => onNavigate(metric.target)}
            className="text-left px-4 sm:px-6 py-5 hover:bg-[#F3EFE4]/70 transition-colors group cursor-pointer"
          >
            <div className="font-display text-2xl sm:text-3xl font-bold text-[#14452F] tabular-nums group-hover:text-[#2E7D32] transition-colors">
              {metric.value}
            </div>
            <div className="text-xs sm:text-[13px] text-[#3B1E14]/75 mt-1">
              {metric.label}
            </div>
          </button>
        ))}
      </section>

      {/* 3 Core Encyclopedia Pillars */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#D4AF37]/60 mb-8">
          <div className="section-ribbon rounded-lg px-4 py-2.5 w-fit">
            <p className="text-xs text-[#F6E3A1] tracking-wide mb-0.5 [text-shadow:0_1px_3px_rgba(0,0,0,0.45)]">
              {strings.homeArchiveEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.5)]">
              {strings.homeCorePillarsTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ tab: 'types' })}
            className="section-ribbon inline-flex items-center gap-1.5 text-sm font-medium text-[#FAF8F2] hover:text-[#F6E3A1] px-4 py-2 rounded-md transition-colors whitespace-nowrap shrink-0 w-fit cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#D4AF37]" />
            <span>{strings.homeComparePathsCta}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="flex flex-col glass-card rounded-md overflow-hidden"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#14452F]/5">
                <SafeImage
                  src={pillar.image}
                  alt={pillar.alt}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                  fallbackTitle={pillar.title}
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#3B1E14]/65 mb-1.5">{pillar.kicker}</p>
                <h3 className="font-display text-2xl font-semibold text-[#14452F] leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#2A2018]/80 leading-relaxed mt-2.5 flex-1">
                  {pillar.description}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate(pillar.target)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#14452F] hover:text-[#2E7D32] transition-colors cursor-pointer"
                >
                  <span>{pillar.cta}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Panchakosha Model Explorer */}
      <section className="glass-card rounded-md p-6 sm:p-10">
        <div className="max-w-2xl mb-7">
          <p className="text-xs text-[#3B1E14]/70 mb-1">
            {strings.homePanchakoshaEyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
            {strings.homePanchakoshaTitle}
          </h2>
          <p className="text-sm text-[#2A2018]/80 mt-2 leading-relaxed">
            {strings.homePanchakoshaDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 divide-y divide-[#D4AF37]/35 border-y border-[#D4AF37]/35">
            {layers.map((layer, index) => {
              const isSelected = layer.id === activeKoshaId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveKoshaId(layer.id)}
                  className={`w-full text-left py-3.5 px-3 transition-colors flex items-baseline justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-[#14452F] text-[#FAF8F2]'
                      : 'hover:bg-[#FAF8F2] text-[#2A2018]'
                  }`}
                >
                  <div>
                    <span
                      className={`text-xs font-mono tabular-nums mr-2.5 ${
                        isSelected ? 'text-[#D4AF37]' : 'text-[#3B1E14]/55'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="font-display text-xl font-semibold">
                      {layer.name}
                    </span>
                  </div>
                  <span
                    className={`text-xs whitespace-nowrap shrink-0 ${
                      isSelected ? 'text-[#D4AF37]' : 'text-[#3B1E14]/65'
                    }`}
                  >
                    {layer.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-white/[0.86] backdrop-blur-[10px] border border-white/60 shadow-[0_4px_16px_rgba(20,69,47,0.05)] rounded-md p-6 sm:p-8">
            <div className="text-xs text-[#3B1E14]/65 mb-1">
              {activeKosha.sanskrit} · {activeKosha.subtitle}
            </div>
            <h3 className="font-display text-3xl font-semibold text-[#14452F]">
              {activeKosha.name}
            </h3>
            <p className="text-[15px] text-[#2A2018]/85 leading-relaxed mt-3">
              {activeKosha.description}
            </p>
            <div className="mt-6 pt-4 border-t border-[#D4AF37]/30">
              <div className="text-xs font-semibold text-[#3B1E14] mb-1.5">
                {strings.homePrimaryModalities}
              </div>
              <p className="text-sm text-[#14452F] font-medium">
                {activeKosha.keyPractices}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Directory of 16 Conditions */}
      <section className="glass-card rounded-md p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#D4AF37]/40 mb-6">
          <div>
            <p className="text-xs text-[#3B1E14]/65 mb-1">{strings.homeDirectTherapyEyebrow}</p>
            <h2 className="font-display text-3xl font-semibold text-[#14452F]">
              {strings.homeDirectTherapyTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ tab: 'diseases' })}
            className="text-sm font-medium text-[#14452F] hover:text-[#2E7D32] cursor-pointer"
          >
            {strings.homeOpenTherapyReader}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-0 border-t border-[#D4AF37]/25">
          {DISEASES_DATA.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => onNavigate({ tab: 'diseases', diseaseId: d.id })}
              className="text-left py-3.5 border-b border-[#D4AF37]/25 hover:bg-[#F3EFE4]/70 px-2 transition-colors flex items-baseline justify-between gap-2 group cursor-pointer"
            >
              <div className="min-w-0">
                <span className="font-mono text-xs text-[#3B1E14]/50 tabular-nums mr-2">
                  {String(d.index).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-[#14452F] group-hover:text-[#2E7D32]">
                  {pickBi(DISEASE_TRANSLATIONS[d.id]?.name, d.name, language)}
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 opacity-60 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
