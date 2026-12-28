import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  Info,
  ListChecks,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  ASANA_POSTURE_TYPES,
  AsanaPostureType,
  POSE_GUIDE_CATEGORIES,
  POSE_GUIDE_ITEMS,
  PoseGuideCategory,
  PoseGuideEntry,
  PoseImageKey,
  findPoseGuideItem,
  getAsanaPostureTypeMeta,
  getPoseGuideCategoryMeta,
  pickList,
  pickText,
} from '../data/posePracticeGuide';
import { SafeImage } from './SafeImage';

import pranayamaNadiImg from '../assets/images/pose_pranayama_nadi_1798422846748.jpg';
import mudraGyanImg from '../assets/images/pose_mudra_gyan_1798422847383.jpg';
import standingTadasanaImg from '../assets/images/pose_standing_tadasana_1798422847141.jpg';
import standingVrikshasanaImg from '../assets/images/pose_standing_vrikshasana_1798424999146.jpg';
import standingTrikonasanaImg from '../assets/images/pose_standing_trikonasana_1798424999795.jpg';
import standingUtkatasanaImg from '../assets/images/pose_standing_utkatasana_photo_1798425022825.jpg';
import standingVirabhadrasanaImg from '../assets/images/pose_standing_virabhadrasana_1798425001690.jpg';
import standingArdhaChakrasanaImg from '../assets/images/pose_standing_ardha_chakrasana_1798425002634.jpg';
import standingParsvakonasanaImg from '../assets/images/pose_standing_parsvakonasana_1798425002757.jpg';
import standingNatarajasanaImg from '../assets/images/pose_standing_natarajasana_1798425002780.jpg';
import sittingPadmasanaImg from '../assets/images/pose_sitting_padmasana_1798422850142.jpg';
import sittingSukhasanaImg from '../assets/images/pose_sitting_sukhasana_1798425023994.jpg';
import sittingVajrasanaImg from '../assets/images/pose_sitting_vajrasana_1798425026666.jpg';
import sittingBaddhaKonasanaImg from '../assets/images/pose_sitting_baddha_konasana_1798425025739.jpg';
import sittingArdhaMatsyendrasanaImg from '../assets/images/pose_sitting_ardha_matsyendrasana_1798425025996.jpg';
import sittingGomukhasanaImg from '../assets/images/pose_sitting_gomukhasana_1798425027259.jpg';
import sittingPaschimottanasanaImg from '../assets/images/pose_sitting_paschimottanasana_1798425025693.jpg';
import sittingDandasanaImg from '../assets/images/pose_sitting_dandasana_1798425030395.jpg';
import supineShavasanaImg from '../assets/images/pose_supine_shavasana_1798425050083.jpg';
import supineSetuBandhaImg from '../assets/images/pose_supine_setu_bandha_1798422848478.jpg';
import supinePavanamuktasanaImg from '../assets/images/pose_supine_pavanamuktasana_1798425052883.jpg';
import supineNaukasanaImg from '../assets/images/pose_supine_naukasana_1798425055794.jpg';
import supineMatsyasanaImg from '../assets/images/pose_supine_matsyasana_1798425054559.jpg';
import proneBhujangasanaImg from '../assets/images/pose_prone_bhujangasana_1798422849636.jpg';
import proneSalabhasanaImg from '../assets/images/pose_prone_salabhasana_1798425052666.jpg';
import proneDhanurasanaImg from '../assets/images/pose_prone_dhanurasana_1798425054524.jpg';

const POSE_IMAGES: Record<PoseImageKey, string> = {
  'pranayama-nadi': pranayamaNadiImg,
  'mudra-gyan': mudraGyanImg,
  'standing-tadasana': standingTadasanaImg,
  'standing-vrikshasana': standingVrikshasanaImg,
  'standing-trikonasana': standingTrikonasanaImg,
  'standing-utkatasana': standingUtkatasanaImg,
  'standing-virabhadrasana': standingVirabhadrasanaImg,
  'standing-ardha-chakrasana': standingArdhaChakrasanaImg,
  'standing-parsvakonasana': standingParsvakonasanaImg,
  'standing-natarajasana': standingNatarajasanaImg,
  'sitting-padmasana': sittingPadmasanaImg,
  'sitting-sukhasana': sittingSukhasanaImg,
  'sitting-vajrasana': sittingVajrasanaImg,
  'sitting-baddha-konasana': sittingBaddhaKonasanaImg,
  'sitting-ardha-matsyendrasana': sittingArdhaMatsyendrasanaImg,
  'sitting-gomukhasana': sittingGomukhasanaImg,
  'sitting-paschimottanasana': sittingPaschimottanasanaImg,
  'sitting-dandasana': sittingDandasanaImg,
  'supine-shavasana': supineShavasanaImg,
  'supine-setu-bandha': supineSetuBandhaImg,
  'supine-pavanamuktasana': supinePavanamuktasanaImg,
  'supine-naukasana': supineNaukasanaImg,
  'supine-matsyasana': supineMatsyasanaImg,
  'prone-bhujangasana': proneBhujangasanaImg,
  'prone-salabhasana': proneSalabhasanaImg,
  'prone-dhanurasana': proneDhanurasanaImg,
};

function resolvePoseImageSrc(item: PoseGuideEntry): string | undefined {
  if (item.imageUrl) return item.imageUrl;
  if (item.imageKey) return POSE_IMAGES[item.imageKey];
  return undefined;
}

interface PosePracticeGuideViewProps {
  language: LanguageCode;
  category?: PoseGuideCategory;
  postureType?: AsanaPostureType;
  itemId?: string;
  onSelectRoute: (
    nextCategory?: PoseGuideCategory,
    nextPostureType?: AsanaPostureType,
    nextItemId?: string
  ) => void;
}

export function PosePracticeGuideView({
  language,
  category,
  postureType,
  itemId,
  onSelectRoute,
}: PosePracticeGuideViewProps) {
  const strings = UI_STRINGS[language];
  const [searchTerm, setSearchTerm] = useState('');

  const activeItem = useMemo(() => findPoseGuideItem(itemId), [itemId]);

  const filteredItems = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return POSE_GUIDE_ITEMS.filter((item) => {
      if (category && item.category !== category) return false;
      if (category === 'asanas' && postureType && item.postureType !== postureType) {
        return false;
      }
      if (!q) return true;
      return (
        pickText(item.name, language).toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q) ||
        item.sanskritName.toLowerCase().includes(q) ||
        pickText(item.what, language).toLowerCase().includes(q) ||
        pickText(item.targetBodyArea, language).toLowerCase().includes(q)
      );
    });
  }, [category, postureType, searchTerm, language]);

  // Standardized Visual Reference Detail View
  if (activeItem) {
    const catMeta = getPoseGuideCategoryMeta(activeItem.category);
    const postureMeta = activeItem.postureType
      ? getAsanaPostureTypeMeta(activeItem.postureType)
      : undefined;
    const imgSrc = resolvePoseImageSrc(activeItem);
    const sameCategoryItems = POSE_GUIDE_ITEMS.filter(
      (it) => it.id !== activeItem.id && it.category === activeItem.category
    );
    const otherCategoryItems = POSE_GUIDE_ITEMS.filter(
      (it) => it.id !== activeItem.id && it.category !== activeItem.category
    );
    const relatedItems = [...sameCategoryItems, ...otherCategoryItems];

    return (
      <div className="space-y-8">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              onSelectRoute(
                activeItem.category,
                activeItem.postureType,
                undefined
              )
            }
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#14452F] hover:text-[#2E7D32] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{strings.poseGuideBackToList}</span>
          </button>

          <p className="text-xs text-[#3B1E14]/70">
            <span>{strings.navPoseGuide}</span>
            <span aria-hidden="true"> · </span>
            <span>{pickText(catMeta.label, language)}</span>
            {postureMeta && (
              <>
                <span aria-hidden="true"> · </span>
                <span>{pickText(postureMeta.label, language)}</span>
              </>
            )}
          </p>
        </div>

        {/* Hero Split: Anatomical Illustration + What It Is */}
        <section className="glass-card rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 bg-[#FAF8F2] flex flex-col">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[340px] w-full overflow-hidden">
                {imgSrc ? (
                  <SafeImage
                    src={imgSrc}
                    alt={`${pickText(activeItem.name, language)} — ${activeItem.sanskritName}`}
                    className="w-full h-full object-cover object-center"
                    fallbackTitle={pickText(activeItem.name, language)}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE4] to-[#E6ECE5] text-[#14452F] p-8 text-center">
                    <Sparkles className="w-8 h-8 mb-3 text-[#D4AF37]" />
                    <p className="font-display text-2xl font-semibold">
                      {pickText(activeItem.name, language)}
                    </p>
                    <p className="text-xs text-[#3B1E14]/70 mt-1">{activeItem.sanskritName}</p>
                  </div>
                )}
              </div>
              <div className="px-5 py-3 border-t border-[#D4AF37]/30 bg-white/80 text-xs text-[#2A2018]/80 leading-relaxed">
                <span className="font-semibold text-[#14452F]">
                  {strings.poseAlignmentLabel}:{' '}
                </span>
                {pickText(activeItem.alignmentCue, language)}
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-5">
              <div>
                <p className="text-xs text-[#3B1E14]/70 mb-1.5">
                  <span>{pickText(catMeta.label, language)}</span>
                  {postureMeta && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span>{pickText(postureMeta.label, language)}</span>
                    </>
                  )}
                  <span aria-hidden="true"> · </span>
                  <span>{pickText(activeItem.difficulty, language)}</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] leading-tight [text-wrap:balance]">
                  {pickText(activeItem.name, language)}
                </h2>
                <p className="text-sm text-[#3B1E14]/70 mt-1 font-medium">
                  {activeItem.sanskritName}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/35 space-y-2">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#14452F]">
                  <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{strings.poseWhatHeading}</span>
                </h3>
                <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                  {pickText(activeItem.what, language)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/25 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#14452F]">
                    <Target className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{strings.poseTargetAreaHeading}</span>
                  </h3>
                  <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                    {pickText(activeItem.targetBodyArea, language)}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#14452F]">
                    <Clock className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>{strings.poseWhenDurationHeading}</span>
                  </h3>
                  <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                    {pickText(activeItem.bestTimeAndDuration, language)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Structured Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Why & Key Benefits */}
            <section className="glass-card rounded-lg p-6 space-y-3.5">
              <h3 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#2E7D32] shrink-0" />
                <span>{strings.poseWhyBenefitsHeading}</span>
              </h3>
              <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                {pickText(activeItem.whySummary, language)}
              </p>
              <ul className="space-y-2 text-sm text-[#2A2018]/85 leading-relaxed list-disc pl-5 pt-1">
                {pickList(activeItem.benefits, language).map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </section>

            {/* How to Practice Step-by-Step */}
            <section className="glass-card rounded-lg p-6 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>{strings.poseHowHeading}</span>
              </h3>
              <ol className="space-y-3 text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                {pickList(activeItem.howSteps, language).map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3.5 pb-3 border-b border-[#D4AF37]/20 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono text-xs font-semibold text-[#14452F] bg-[#FAF8F2] border border-[#D4AF37]/50 rounded px-2 py-0.5 tabular-nums shrink-0 mt-0.5">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            {/* Who Should Do & Precautions (Fields 6 & 7) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="glass-card rounded-lg p-6 space-y-2.5 border border-[#2E7D32]/25">
                <h3 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                  <span>{strings.poseWhoShouldDoHeading}</span>
                </h3>
                <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                  {pickText(activeItem.whoShouldDo, language)}
                </p>
              </section>

              <section className="glass-card rounded-lg p-6 space-y-2.5 border border-[#3B1E14]/20">
                <h3 className="font-display text-2xl font-semibold text-[#3B1E14] flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#3B1E14] shrink-0" />
                  <span>{strings.posePrecautionsHeading}</span>
                </h3>
                <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                  {pickText(activeItem.precautions, language)}
                </p>
              </section>
            </div>
          </div>

          {/* Right Quick Switcher */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="glass-card rounded-lg overflow-hidden">
              <div className="bg-[#14452F] text-[#FAF8F2] px-4 py-3 text-sm font-semibold">
                {strings.poseMorePracticesHeading}
              </div>
              <div className="divide-y divide-[#D4AF37]/25 max-h-[540px] overflow-y-auto">
                {relatedItems.map((rel) => {
                  const relCat = getPoseGuideCategoryMeta(rel.category);
                  const relPosture = rel.postureType
                    ? getAsanaPostureTypeMeta(rel.postureType)
                    : undefined;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectRoute(rel.category, rel.postureType, rel.id)}
                      className="w-full text-left px-4 py-3 hover:bg-[#FAF8F2] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#3B1E14]/65">
                          {pickText(relCat.label, language)}
                          {relPosture ? ` · ${pickText(relPosture.shortLabel, language)}` : ''}
                        </p>
                        <p className="text-sm font-medium text-[#14452F] truncate">
                          {pickText(rel.name, language)}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // Overview Directory with Category & Posture Type Filters
  const activeCategoryMeta = category ? getPoseGuideCategoryMeta(category) : undefined;
  const activePostureMeta =
    category === 'asanas' && postureType
      ? getAsanaPostureTypeMeta(postureType)
      : undefined;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-[#D4AF37]/45 pb-6 space-y-2">
        <p className="text-xs text-[#3B1E14]/65">{strings.poseGuideEyebrow}</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] [text-wrap:balance]">
          {activePostureMeta
            ? pickText(activePostureMeta.label, language)
            : activeCategoryMeta
              ? pickText(activeCategoryMeta.label, language)
              : strings.navPoseGuide}
        </h2>
        <p className="text-sm sm:text-[15px] text-[#2A2018]/80 max-w-3xl leading-relaxed">
          {activePostureMeta
            ? pickText(activePostureMeta.description, language)
            : activeCategoryMeta
              ? pickText(activeCategoryMeta.description, language)
              : strings.poseGuideIntro}
        </p>
      </div>

      {/* Interactive Filter Bar + Search */}
      <div className="glass-card rounded-lg p-4 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Primary Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#FAF8F2]/90 border border-[#D4AF37]/35 rounded-md p-1">
            <button
              type="button"
              onClick={() => onSelectRoute(undefined, undefined, undefined)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                !category
                  ? 'bg-[#14452F] text-[#FAF8F2]'
                  : 'text-[#14452F] hover:bg-white'
              }`}
            >
              {strings.poseAllLabel}
            </button>
            {POSE_GUIDE_CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectRoute(cat.id, undefined, undefined)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#14452F] text-[#FAF8F2]'
                      : 'text-[#14452F] hover:bg-white'
                  }`}
                >
                  {pickText(cat.label, language)}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#14452F]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={strings.poseSearchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-[#D4AF37]/45 rounded-md text-[#2A2018] placeholder:text-[#3B1E14]/50 focus:outline-none focus:ring-2 focus:ring-[#14452F]/35"
            />
          </div>
        </div>

        {/* Asana Sub-Category Posture Filters */}
        {(!category || category === 'asanas') && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D4AF37]/25">
            <span className="text-xs font-medium text-[#3B1E14]/70 mr-1">
              {strings.poseAsanaTypesLabel}:
            </span>
            <button
              type="button"
              onClick={() => onSelectRoute('asanas', undefined, undefined)}
              className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === 'asanas' && !postureType
                  ? 'bg-[#D4AF37]/25 text-[#14452F] border border-[#D4AF37]'
                  : 'text-[#2A2018]/80 hover:bg-[#FAF8F2] border border-[#D4AF37]/30'
              }`}
            >
              {strings.poseAllPosturesLabel}
            </button>
            {ASANA_POSTURE_TYPES.map((pt) => {
              const active = category === 'asanas' && postureType === pt.id;
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => onSelectRoute('asanas', pt.id, undefined)}
                  className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37]/25 text-[#14452F] border border-[#D4AF37]'
                      : 'text-[#2A2018]/80 hover:bg-[#FAF8F2] border border-[#D4AF37]/30'
                  }`}
                >
                  {pickText(pt.label, language)}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="glass-card rounded-lg p-10 text-center space-y-2">
          <p className="text-sm font-medium text-[#14452F]">{strings.poseNoResults}</p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm('');
              onSelectRoute(undefined, undefined, undefined);
            }}
            className="text-xs font-semibold text-[#2E7D32] hover:underline cursor-pointer"
          >
            {strings.poseResetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const catMeta = getPoseGuideCategoryMeta(item.category);
            const postureMeta = item.postureType
              ? getAsanaPostureTypeMeta(item.postureType)
              : undefined;
            const imgSrc = resolvePoseImageSrc(item);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectRoute(item.category, item.postureType, item.id)}
                className="text-left glass-card rounded-lg overflow-hidden hover:border-[#14452F]/50 transition-colors flex flex-col group cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F2]">
                  {imgSrc ? (
                    <SafeImage
                      src={imgSrc}
                      alt={`${pickText(item.name, language)} — ${item.sanskritName}`}
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                      fallbackTitle={pickText(item.name, language)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE4] to-[#E6ECE5] text-[#14452F] p-6 text-center">
                      <Sparkles className="w-7 h-7 mb-2 text-[#D4AF37]" />
                      <span className="font-display text-xl font-semibold">
                        {pickText(item.name, language)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] text-[#3B1E14]/70">
                      <span>{pickText(catMeta.label, language)}</span>
                      {postureMeta && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span>{pickText(postureMeta.shortLabel, language)}</span>
                        </>
                      )}
                      <span aria-hidden="true"> · </span>
                      <span>{pickText(item.difficulty, language)}</span>
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#14452F] group-hover:text-[#2E7D32] transition-colors leading-snug">
                      {pickText(item.name, language)}
                    </h3>
                    <p className="text-xs text-[#3B1E14]/65">{item.sanskritName}</p>
                    <p className="text-xs sm:text-sm text-[#2A2018]/80 leading-relaxed pt-1 line-clamp-3">
                      {pickText(item.what, language)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#D4AF37]/25 text-xs font-semibold text-[#14452F] group-hover:text-[#2E7D32]">
                    <span>{strings.poseViewDetailLabel}</span>
                    <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Modular Expansion Notice */}
      <div className="bg-[#F3EFE4]/85 backdrop-blur-[8px] border border-dashed border-[#D4AF37] rounded-md px-5 py-4 text-xs sm:text-sm text-[#3B1E14] leading-relaxed">
        {strings.poseExpansionNote}
      </div>
    </div>
  );
}
