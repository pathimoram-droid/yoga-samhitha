import { useState } from 'react';
import { ArrowRight, BookOpen, HeartPulse, Compass, Music } from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import { DISEASES_DATA } from '../data/diseasesData';
import { LOGO_FALLBACK_SRC, LOGO_SRC, NavigationTarget } from './Header';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  language: LanguageCode;
  onNavigate: (target: NavigationTarget) => void;
}

const PANCHAKOSHA_LAYERS = [
  {
    id: 'annamaya',
    name: 'Annamaya Kosha',
    subtitle: 'Physical Food Sheath',
    sanskrit: 'अन्नमय कोश',
    description:
      'The tangible anatomical body nourished by food, movement, rest, and nature. Harmonized through Sukshma Vyayama, classical asanas, Surya Namaskara, and wholesome sattvic Pathya nutrition.',
    keyPractices: 'Asanas · Surya Namaskara · Mitahara Diet · Restorative Sleep',
  },
  {
    id: 'pranamaya',
    name: 'Pranamaya Kosha',
    subtitle: 'Vital Breath & Energy Sheath',
    sanskrit: 'प्राणमय कोश',
    description:
      'The subtle physiological field governing respiration, circulation, temperature, and autonomic balance. Regulated smoothly via Nadi Shodhana, Bhramari, Ujjayi, and gentle 1:2 exhale ratios.',
    keyPractices: 'Pranayama · Kriyas · Tri Bandhas · Hasta Mudras',
  },
  {
    id: 'manomaya',
    name: 'Manomaya Kosha',
    subtitle: 'Sensory & Emotional Mind Sheath',
    sanskrit: 'मनोमय कोश',
    description:
      'The realm of perception, feeling, habitual reaction, and emotional turbulence. Calmed through Pratyahara, Dharana, Mantra Japa, Bhramari resonance, and guided 5-stage Yoga Nidra.',
    keyPractices: 'Dhyana · Yoga Nidra · Mantra Chanting · Chitta Prasadanam',
  },
  {
    id: 'vijnanamaya',
    name: 'Vijnanamaya Kosha',
    subtitle: 'Discerning Intellect & Wisdom Sheath',
    sanskrit: 'विज्ञानमय कोश',
    description:
      'Higher insight capable of distinguishing transient craving from lasting wellbeing. Cultivated via Svadhyaya (scriptural study), Karma Yoga, ethical reflection, and healthy lifestyle choices.',
    keyPractices: 'Svadhyaya · Viveka · Self-Observation · Ethical Living',
  },
  {
    id: 'anandamaya',
    name: 'Anandamaya Kosha',
    subtitle: 'Bliss & Unruffled Equanimity Sheath',
    sanskrit: 'आनन्दमय कोश',
    description:
      'The innermost quiet reservoir of peace, gratitude, and effortless connection beyond analytical noise. Touched in deep stillness, selfless love, and serene communion with nature.',
    keyPractices: 'Silent Witnessing · Bhakti · Karma Yoga · Nature Stillness',
  },
];

export function HomeView({ language, onNavigate }: HomeViewProps) {
  const strings = UI_STRINGS[language];
  const [activeKoshaId, setActiveKoshaId] = useState(PANCHAKOSHA_LAYERS[0].id);
  const activeKosha =
    PANCHAKOSHA_LAYERS.find((k) => k.id === activeKoshaId) ?? PANCHAKOSHA_LAYERS[0];

  const encyclopediaMetrics = [
    {
      value: '2 Courses',
      label: 'Structured Syllabi (YPI & YWI)',
      target: { tab: 'syllabus' as const },
    },
    {
      value: '16 Protocols',
      label: 'IAYT Disease Management Guides',
      target: { tab: 'diseases' as const },
    },
    {
      value: '20 Traditions',
      label: 'Paths, Styles, Goals & Classics',
      target: { tab: 'types' as const },
    },
    {
      value: '21 + 10',
      label: 'Hasta Mudras & Sacred Mantras',
      target: { tab: 'practices' as const, practiceSubTab: 'mudras' as const },
    },
  ];

  const pillars = [
    {
      title: 'Classical Syllabus Archive',
      kicker: 'Level 1 (YPI) · Level 2 (YWI / IAYT)',
      description:
        'Explore a complete Section → Unit → Chapter → Topic curriculum uniting Patanjali Yoga Sutras, Hatha texts, Shatkarmas, Bandhas, and the 12-Step Model Lesson Plan.',
      image: '/src/assets/images/syllabus_manuscript_study_1798257671053.jpg',
      alt: 'Palm-leaf Sanskrit manuscript with brass diya and rudraksha mala',
      cta: 'Browse Syllabus',
      target: { tab: 'syllabus' as const, courseId: 'level-1-ypi' },
      icon: BookOpen,
    },
    {
      title: '16 IAYT Health Protocols',
      kicker: 'Metabolic · Cardiac · Spine · Mind',
      description:
        'Condition-wise yoga therapy guides featuring step-by-step safe asanas, pranayama, 5-layer Panchakosha management, Pathya/Apathya diet tables, and clinical outcomes.',
      image: '/src/assets/images/therapy_pranayama_nature_1798257672469.jpg',
      alt: 'Calm restorative pranayama beside a sunlit lotus pond',
      cta: 'View All 16 Conditions',
      target: { tab: 'diseases' as const },
      icon: HeartPulse,
    },
    {
      title: 'Mudras, Mantras & Sound',
      kicker: '21 Hasta Mudras · 10 Sacred Mantras',
      description:
        'Interactive mudra encyclopedia, guided 108-bead mantra Japa counter, and official YOGA SAMHITHA YouTube healing soundscapes and guided lessons in English and Telugu.',
      image: '/src/assets/images/mudras_mantra_meditation_1798257673938.jpg',
      alt: 'Hands resting in Gyan Chin Mudra with singing bowl',
      cta: 'Open Mudras & Mantras',
      target: { tab: 'mantras' as const },
      icon: Music,
    },
  ];

  return (
    <div className="space-y-16">
      {/* Lead Editorial Hero */}
      <section className="relative rounded-md overflow-hidden border border-[#D4AF37]/40 bg-[#14452F]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px]">
          <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-full">
            <SafeImage
              src="/src/assets/images/hero_sunrise_sadhana_1798257672092.jpg"
              alt="Serene yoga practitioner meditating at sunrise inside a forest ashram pavilion"
              className="w-full h-full object-cover"
              fallbackTitle="YOGA SAMHITHA"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0E3121]/75 via-[#0E3121]/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#14452F]"
              aria-hidden="true"
            />
          </div>

          <div className="lg:col-span-5 bg-[#14452F] text-[#FAF8F2] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#D4AF37] bg-white shadow-md shrink-0">
                <SafeImage
                  src={LOGO_SRC}
                  fallbackSrc={LOGO_FALLBACK_SRC}
                  alt="YOGA SAMHITHA Emblem"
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
      <section className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#D4AF37]/45 divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF37]/35">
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#D4AF37]/40 mb-8">
          <div>
            <p className="text-xs text-[#3B1E14]/65 tracking-wide mb-1">
              Structured Educational Archive
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
              Core Pillars of Yoga Samhitha
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ tab: 'types' })}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14452F] hover:text-[#2E7D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#D4AF37]" />
            <span>Compare 20 Yoga Paths &amp; Styles</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="flex flex-col border border-[#D4AF37]/35 bg-white rounded-md overflow-hidden"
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
      <section className="bg-[#F3EFE4] border border-[#D4AF37]/40 rounded-md p-6 sm:p-10">
        <div className="max-w-2xl mb-7">
          <p className="text-xs text-[#3B1E14]/70 mb-1">
            Taittiriya Upanishad · Foundation of IAYT Therapy
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
            The Panchakosha Five-Sheath Model
          </h2>
          <p className="text-sm text-[#2A2018]/80 mt-2 leading-relaxed">
            Every therapy protocol in Yoga Samhitha addresses all five concentric layers of human wellbeing simultaneously rather than isolating physical symptoms.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 divide-y divide-[#D4AF37]/35 border-y border-[#D4AF37]/35">
            {PANCHAKOSHA_LAYERS.map((layer, index) => {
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

          <div className="lg:col-span-7 bg-white border border-[#D4AF37]/35 rounded-md p-6 sm:p-8">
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
                Primary Yogic Modalities
              </div>
              <p className="text-sm text-[#14452F] font-medium">
                {activeKosha.keyPractices}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Directory of 16 Conditions */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#D4AF37]/40 mb-6">
          <div>
            <p className="text-xs text-[#3B1E14]/65 mb-1">Direct Therapeutic Index</p>
            <h2 className="font-display text-3xl font-semibold text-[#14452F]">
              16 Health Conditions &amp; Yoga Therapy
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ tab: 'diseases' })}
            className="text-sm font-medium text-[#14452F] hover:text-[#2E7D32] cursor-pointer"
          >
            Open Full Therapy Reader →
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
                  {language === 'te' ? d.teluguName : d.name}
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
