import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HeartPulse,
  UtensilsCrossed,
  XCircle,
} from 'lucide-react';
import {
  DISEASE_CATEGORIES,
  DISEASES_DATA,
  DiseaseCategory,
} from '../data/diseasesData';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  DISEASE_CATEGORY_TRANSLATIONS,
  DISEASE_TRANSLATIONS,
  pickBi,
} from '../data/translations/contentTranslations';

interface DiseasesViewProps {
  language: LanguageCode;
  initialDiseaseId?: string;
}

function BmiCalculatorCard({ language }: { language: LanguageCode }) {
  const strings = UI_STRINGS[language];
  const [weightKg, setWeightKg] = useState<string>('74');
  const [heightCm, setHeightCm] = useState<string>('170');

  const bmiData = useMemo(() => {
    const w = parseFloat(weightKg);
    const h = parseFloat(heightCm) / 100;
    if (!w || !h || w <= 0 || h <= 0) {
      return null;
    }
    const bmi = w / (h * h);
    let category = 'Normal Weight';
    let guidance = 'Maintain healthy Surya Namaskara rhythm, balanced nutrition, and steady daily walking.';
    let toneClass = 'text-[#2E7D32]';

    if (bmi < 18.5) {
      category = 'Underweight';
      guidance = 'Emphasize gentle restorative strength, nourishing sattvic meals, and Prithvi Mudra.';
      toneClass = 'text-[#3B1E14]';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      guidance = 'Progress steadily toward 6–12 Surya Namaskara rounds daily, Mitahara meal timing, and evening walks.';
      toneClass = 'text-[#B69228]';
    } else if (bmi >= 30) {
      category = 'Obesity Range';
      guidance = 'Prioritize joint-safe beginner flows, seated loosening, mindful diet planning, and physician evaluation.';
      toneClass = 'text-[#3B1E14]';
    }

    return { value: bmi.toFixed(1), category, guidance, toneClass };
  }, [weightKg, heightCm]);

  return (
    <div className="bg-[#F3EFE4] border border-[#D4AF37]/50 rounded-md p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-3">
        <Calculator className="w-5 h-5 text-[#14452F]" strokeWidth={1.75} />
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {strings.bmiTitle}
        </h4>
      </div>
      <p className="text-xs text-[#3B1E14]/75 mb-4">
        {strings.bmiNote}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <label htmlFor="bmi-weight" className="block text-xs font-medium text-[#3B1E14] mb-1">
            {strings.bmiWeightLabel}
          </label>
          <input
            id="bmi-weight"
            type="number"
            min="20"
            max="250"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="w-full bg-white border border-[#D4AF37]/50 rounded-md px-3 py-2 text-sm tabular-nums text-[#2A2018] focus:outline-none focus:border-[#14452F]"
          />
        </div>
        <div>
          <label htmlFor="bmi-height" className="block text-xs font-medium text-[#3B1E14] mb-1">
            {strings.bmiHeightLabel}
          </label>
          <input
            id="bmi-height"
            type="number"
            min="100"
            max="240"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="w-full bg-white border border-[#D4AF37]/50 rounded-md px-3 py-2 text-sm tabular-nums text-[#2A2018] focus:outline-none focus:border-[#14452F]"
          />
        </div>
        <div className="bg-white border border-[#D4AF37]/40 rounded-md px-4 py-2">
          {bmiData ? (
            <div>
              <div className="text-xs text-[#3B1E14]/65">Estimated BMI</div>
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-[#14452F] tabular-nums">
                  {bmiData.value}
                </span>
                <span className={`text-xs font-semibold ${bmiData.toneClass}`}>
                  {bmiData.category}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-xs text-[#3B1E14]/60">Enter valid values</div>
          )}
        </div>
      </div>

      {bmiData && (
        <p className="text-xs text-[#2A2018]/80 mt-3 pt-3 border-t border-[#D4AF37]/25">
          <strong className="text-[#14452F]">Yogic Focus:</strong> {bmiData.guidance}
        </p>
      )}
    </div>
  );
}

export function DiseasesView({ language, initialDiseaseId }: DiseasesViewProps) {
  const strings = UI_STRINGS[language];
  const [selectedCategory, setSelectedCategory] = useState<'all' | DiseaseCategory>('all');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string>(
    initialDiseaseId || DISEASES_DATA[0].id
  );
  const [openAsanaIdx, setOpenAsanaIdx] = useState<number>(0);

  useEffect(() => {
    if (initialDiseaseId) {
      setSelectedDiseaseId(initialDiseaseId);
      setSelectedCategory('all');
      setOpenAsanaIdx(0);
    }
  }, [initialDiseaseId]);

  const filteredDiseases = useMemo(() => {
    if (selectedCategory === 'all') return DISEASES_DATA;
    return DISEASES_DATA.filter((d) => d.category === selectedCategory);
  }, [selectedCategory]);

  const activeDisease =
    DISEASES_DATA.find((d) => d.id === selectedDiseaseId) || DISEASES_DATA[0];

  const handleSelectDisease = (id: string) => {
    setSelectedDiseaseId(id);
    setOpenAsanaIdx(0);
  };

  return (
    <div className="space-y-8">
      <div className="border-b border-[#D4AF37]/45 pb-6">
        <p className="text-xs text-[#3B1E14]/65 mb-1">
          {strings.diseasesEyebrow}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
          {strings.navDiseases}
        </h2>
        <p className="text-sm text-[#2A2018]/80 mt-2 max-w-2xl">
          {strings.diseasesIntro}
        </p>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mt-6">
          {DISEASE_CATEGORIES.map((cat) => {
            const isActive = cat.id === selectedCategory;
            const label =
              cat.id === 'all'
                ? strings.categories.all
                : pickBi(DISEASE_CATEGORY_TRANSLATIONS[cat.id], cat.label, language);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#14452F] text-[#FAF8F2] border-[#14452F]'
                    : 'bg-white text-[#14452F] border-[#D4AF37]/45 hover:bg-[#F3EFE4]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: 16-Condition Directory + Protocol Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 xl:col-span-3 border border-[#D4AF37]/40 bg-white rounded-md divide-y divide-[#D4AF37]/25 overflow-hidden">
          {filteredDiseases.map((d) => {
            const isSelected = d.id === activeDisease.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleSelectDisease(d.id)}
                className={`w-full text-left px-4 py-3 transition-colors flex items-baseline gap-2.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#14452F] text-[#FAF8F2]'
                    : 'text-[#2A2018] hover:bg-[#FAF8F2]'
                }`}
              >
                <span
                  className={`font-mono text-xs tabular-nums shrink-0 ${
                    isSelected ? 'text-[#D4AF37]' : 'text-[#3B1E14]/50'
                  }`}
                >
                  {String(d.index).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-medium leading-snug">
                    {pickBi(DISEASE_TRANSLATIONS[d.id]?.name, d.name, language)}
                  </div>
                  <div
                    className={`text-[11px] mt-0.5 ${
                      isSelected ? 'text-[#FAF8F2]/75' : 'text-[#3B1E14]/60'
                    }`}
                  >
                    {pickBi(DISEASE_CATEGORY_TRANSLATIONS[d.category], d.categoryLabel, language)}
                  </div>
                </div>
              </button>
            );
          })}
        </aside>

        <article className="lg:col-span-8 xl:col-span-9 bg-white border border-[#D4AF37]/40 rounded-md p-6 sm:p-8 lg:p-10 space-y-8">
          {/* Header */}
          <div className="border-b border-[#D4AF37]/35 pb-5">
            <div className="text-xs text-[#3B1E14]/70 mb-1">
              {strings.protocolWord} {String(activeDisease.index).padStart(2, '0')} {strings.ofWord} 16 ·{' '}
              {pickBi(DISEASE_CATEGORY_TRANSLATIONS[activeDisease.category], activeDisease.categoryLabel, language)}
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] leading-tight">
              {pickBi(DISEASE_TRANSLATIONS[activeDisease.id]?.name, activeDisease.name, language)}
            </h3>
            <p className="text-sm text-[#3B1E14] mt-1">{activeDisease.name}</p>
          </div>

          {/* Interactive BMI Calculator inside Obesity */}
          {activeDisease.hasBmiCalculator && <BmiCalculatorCard language={language} />}

          {/* Overview & Causes */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7">
              <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-2">
                {strings.overviewHeading}
              </h4>
              <p className="text-[15px] text-[#2A2018]/90 leading-[1.75]">
                {pickBi(DISEASE_TRANSLATIONS[activeDisease.id]?.overview, activeDisease.overview, language)}
              </p>
            </div>
            <div className="md:col-span-5 bg-[#FAF8F2] border border-[#D4AF37]/30 rounded-md p-5">
              <h4 className="font-display text-xl font-semibold text-[#3B1E14] mb-2.5">
                Common Contributing Causes
              </h4>
              <ul className="space-y-2 text-sm text-[#2A2018]/85 list-disc pl-4 leading-relaxed">
                {activeDisease.causes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Recommended Asanas Accordion */}
          <section className="pt-6 border-t border-[#D4AF37]/25">
            <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-4">
              {strings.asanaSequenceHeading}
            </h4>
            <div className="divide-y divide-[#D4AF37]/30 border border-[#D4AF37]/35 rounded-md overflow-hidden">
              {activeDisease.recommendedAsanas.map((asana, idx) => {
                const isOpen = openAsanaIdx === idx;
                return (
                  <div key={asana.name} className="bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenAsanaIdx(isOpen ? -1 : idx)}
                      className="w-full text-left px-5 py-3.5 hover:bg-[#FAF8F2] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <span className="font-semibold text-[#14452F] text-[15px]">
                          {asana.name}
                        </span>
                        <span className="text-xs text-[#3B1E14]/65 ml-2">
                          {asana.sanskritName} · {asana.holdDuration}
                        </span>
                      </div>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#14452F] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#14452F] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-2 bg-[#FAF8F2]/60 space-y-3 border-t border-[#D4AF37]/20">
                        <ol className="space-y-1.5 text-sm text-[#2A2018]/90 list-decimal pl-5 leading-relaxed">
                          {asana.steps.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ol>
                        <p className="text-xs text-[#14452F] font-medium pt-1">
                          Key Benefit: {asana.benefit}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Pranayama & Kriyas */}
          <section className="pt-6 border-t border-[#D4AF37]/25">
            <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5">
              {strings.pranayamaMeditationHeading}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeDisease.pranayamaAndKriyas.map((p) => (
                <div
                  key={p.name}
                  className="bg-[#FAF8F2] border border-[#D4AF37]/30 rounded-md p-4"
                >
                  <div className="font-semibold text-sm text-[#14452F]">{p.name}</div>
                  <div className="text-xs font-mono text-[#3B1E14]/65 mt-0.5 tabular-nums">
                    {p.duration}
                  </div>
                  <p className="text-xs text-[#2A2018]/85 mt-2 leading-relaxed">
                    {p.instructions}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 5-Layer Panchakosha IAYT Management Table */}
          <section className="pt-6 border-t border-[#D4AF37]/25">
            <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5">
              {strings.panchakoshaHeading}
            </h4>
            <div className="border border-[#D4AF37]/35 rounded-md divide-y divide-[#D4AF37]/25 overflow-hidden">
              {[
                { label: 'Annamaya Kosha (Physical Body)', value: activeDisease.panchakosha.annamaya },
                { label: 'Pranamaya Kosha (Breath & Energy)', value: activeDisease.panchakosha.pranamaya },
                { label: 'Manomaya Kosha (Mind & Emotion)', value: activeDisease.panchakosha.manomaya },
                { label: 'Vijnanamaya Kosha (Intellect & Habits)', value: activeDisease.panchakosha.vijnanamaya },
                { label: 'Anandamaya Kosha (Inner Stillness)', value: activeDisease.panchakosha.anandamaya },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-4 px-4 py-3 bg-[#F3EFE4]/70 text-xs font-semibold text-[#14452F]">
                    {row.label}
                  </div>
                  <div className="sm:col-span-8 px-4 py-3 text-sm text-[#2A2018]/90 leading-relaxed">
                    {row.value}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Yogic Diet: Pathya / Apathya */}
          <section className="pt-6 border-t border-[#D4AF37]/25">
            <h4 className="font-display text-2xl font-semibold text-[#14452F] mb-3.5 flex items-center gap-2">
              <UtensilsCrossed className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.6} />
              <span>{strings.lifestyleHeading}</span>
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#FAF8F2] border border-[#2E7D32]/30 rounded-md p-5">
                <h5 className="text-sm font-semibold text-[#2E7D32] mb-2.5 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{strings.pathyaHeading}</span>
                </h5>
                <ul className="space-y-1.5 text-sm text-[#2A2018]/85 list-disc pl-4 leading-relaxed">
                  {activeDisease.yogicDiet.pathya.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#FAF8F2] border border-[#3B1E14]/25 rounded-md p-5">
                <h5 className="text-sm font-semibold text-[#3B1E14] mb-2.5 flex items-center gap-1.5">
                  <XCircle className="w-4 h-4" />
                  <span>{strings.apathyaHeading}</span>
                </h5>
                <ul className="space-y-1.5 text-sm text-[#2A2018]/85 list-disc pl-4 leading-relaxed">
                  {activeDisease.yogicDiet.apathya.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Contraindications & Clinical Outcomes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#D4AF37]/25">
            <section className="bg-[#3B1E14]/[0.04] border border-[#3B1E14]/25 rounded-md p-5">
              <h4 className="font-display text-xl font-semibold text-[#3B1E14] mb-2.5 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                <span>{strings.avoidLabel}</span>
              </h4>
              <ul className="space-y-1.5 text-sm text-[#2A2018]/90 list-disc pl-4 leading-relaxed">
                {activeDisease.contraindications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>

            <section className="bg-[#14452F]/[0.04] border border-[#14452F]/25 rounded-md p-5">
              <h4 className="font-display text-xl font-semibold text-[#14452F] mb-2.5 flex items-center gap-2">
                <HeartPulse className="w-4 h-4 text-[#2E7D32]" />
                <span>{strings.clinicalEvidenceHeading}</span>
              </h4>
              <p className="text-sm text-[#2A2018]/90 leading-relaxed">
                {activeDisease.clinicalOutcome}
              </p>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
