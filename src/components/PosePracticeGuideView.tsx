import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Heart,
  Info,
  ListChecks,
  Search,
  Sparkles,
  Target,
  Wind,
} from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import {
  AsanaPostureType,
  POSE_GUIDE_ITEMS,
  PoseGuideCategory,
  findPoseGuideItem,
  getAsanaPostureTypeMeta,
  getPoseGuideCategoryMeta,
  pickList,
  pickText,
} from '../data/posePracticeGuide';
import {
  ASANA_GROUP_TABS,
  AsanaGroupFilter,
  CATALOG_ASANAS_24,
  CATALOG_MEDITATION_GUIDE,
  CATALOG_MUDRAS_21,
  CATALOG_PRANAYAMAS_16,
  CATALOG_RELAXATIONS_6,
  PoseGuideMainTab,
} from '../data/poseGuideCatalog';
import { reapplyGoogleTranslate } from '../utils/googleTranslate';
import { PoseDiagramCard } from './PoseDiagramCard';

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

const GUIDE_TABS: { id: PoseGuideMainTab; label: string; countLabel: string }[] = [
  { id: 'asanas', label: 'Asanas Library', countLabel: '24' },
  { id: 'pranayama', label: 'Pranayama Techniques', countLabel: '16' },
  { id: 'mudras', label: 'Mudras Encyclopedia', countLabel: '21' },
  { id: 'meditation', label: 'Meditation & Relaxation', countLabel: '7 + 6' },
];

function resolveInitialTab(category?: PoseGuideCategory): PoseGuideMainTab {
  if (category === 'pranayama') return 'pranayama';
  if (category === 'mudras') return 'mudras';
  if (category === 'meditation') return 'meditation';
  return 'asanas';
}

function resolveAsanaGroupFilter(postureType?: AsanaPostureType): AsanaGroupFilter {
  if (postureType === 'standing') return 'standing';
  if (postureType === 'sitting') return 'sitting';
  if (postureType === 'supine' || postureType === 'prone') return 'lying';
  return 'all';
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
  const [activeTab, setActiveTab] = useState<PoseGuideMainTab>(() =>
    resolveInitialTab(category)
  );
  const [asanaFilter, setAsanaFilter] = useState<AsanaGroupFilter>(() =>
    resolveAsanaGroupFilter(postureType)
  );
  const [diagramId, setDiagramId] = useState<string | undefined>(undefined);

  useEffect(() => {
    setActiveTab(resolveInitialTab(category));
    if (category === 'asanas') {
      setAsanaFilter(resolveAsanaGroupFilter(postureType));
    } else if (!category) {
      setAsanaFilter('all');
    }
    setDiagramId(undefined);
  }, [category, postureType]);

  useEffect(() => {
    if (!itemId) return;
    // Check if the requested item belongs to one of the 4 tabs and ensure filter exposes it
    const matchedAsana = CATALOG_ASANAS_24.find((a) => a.id === itemId);
    if (matchedAsana) {
      setActiveTab('asanas');
      setAsanaFilter('all');
    } else if (CATALOG_PRANAYAMAS_16.some((p) => p.id === itemId)) {
      setActiveTab('pranayama');
    } else if (CATALOG_MUDRAS_21.some((m) => m.id === itemId)) {
      setActiveTab('mudras');
    } else if (
      itemId === 'dhyana-meditation' ||
      CATALOG_RELAXATIONS_6.some((r) => r.id === itemId)
    ) {
      setActiveTab('meditation');
    }
    setSearchTerm('');

    const timer = window.setTimeout(() => {
      const el = document.getElementById(`pose-guide-card-${itemId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [itemId]);

  useEffect(() => {
    reapplyGoogleTranslate();
  }, [activeTab, asanaFilter, diagramId, language]);

  const diagramEntry = useMemo(() => findPoseGuideItem(diagramId), [diagramId]);

  const handleTabChange = (nextTab: PoseGuideMainTab) => {
    setActiveTab(nextTab);
    setDiagramId(undefined);
    setSearchTerm('');
    if (nextTab === 'asanas') {
      setAsanaFilter('all');
    }
    onSelectRoute(nextTab, undefined, undefined);
  };

  const handleAsanaFilterChange = (nextGroup: AsanaGroupFilter) => {
    setAsanaFilter(nextGroup);
    const mappedPosture: AsanaPostureType | undefined =
      nextGroup === 'standing'
        ? 'standing'
        : nextGroup === 'sitting'
          ? 'sitting'
          : nextGroup === 'lying'
            ? 'supine'
            : undefined;
    onSelectRoute('asanas', mappedPosture, undefined);
  };

  const q = searchTerm.trim().toLowerCase();

  const filteredAsanas = useMemo(() => {
    return CATALOG_ASANAS_24.filter((item) => {
      if (asanaFilter !== 'all' && item.groupId !== asanaFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.groupTitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.benefits.toLowerCase().includes(q) ||
        item.steps.toLowerCase().includes(q) ||
        item.precautions.toLowerCase().includes(q)
      );
    });
  }, [asanaFilter, q]);

  const filteredPranayamas = useMemo(() => {
    if (!q) return CATALOG_PRANAYAMAS_16;
    return CATALOG_PRANAYAMAS_16.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q) ||
        item.benefits.toLowerCase().includes(q) ||
        item.technique.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q) ||
        item.suitable.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredMudras = useMemo(() => {
    if (!q) return CATALOG_MUDRAS_21;
    return CATALOG_MUDRAS_21.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.handPosition.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.benefits.toLowerCase().includes(q) ||
        item.targetArea.toLowerCase().includes(q) ||
        item.precautions.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredRelaxations = useMemo(() => {
    if (!q) return CATALOG_RELAXATIONS_6;
    return CATALOG_RELAXATIONS_6.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q)
    );
  }, [q]);

  // Optional Visual Anatomical Diagram Detail View (opened via "View Visual Diagram")
  if (diagramEntry) {
    const catMeta = getPoseGuideCategoryMeta(diagramEntry.category);
    const postureMeta = diagramEntry.postureType
      ? getAsanaPostureTypeMeta(diagramEntry.postureType)
      : undefined;
    const sameCategoryItems = POSE_GUIDE_ITEMS.filter(
      (it) => it.id !== diagramEntry.id && it.category === diagramEntry.category
    );

    return (
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setDiagramId(undefined)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#14452F] hover:text-[#2E7D32] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pose &amp; Practice Guide</span>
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

        <section className="glass-card rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 bg-[#FAF8F2] flex flex-col">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[340px] w-full overflow-hidden">
                <PoseDiagramCard item={diagramEntry} variant="detail" />
              </div>
              <div className="px-5 py-3 border-t border-[#D4AF37]/30 bg-white/80 text-xs text-[#2A2018]/80 leading-relaxed">
                <span className="font-semibold text-[#14452F]">
                  {strings.poseAlignmentLabel}:{' '}
                </span>
                {pickText(diagramEntry.alignmentCue, language)}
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
                  <span>{pickText(diagramEntry.difficulty, language)}</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F] leading-tight">
                  {pickText(diagramEntry.name, language)}
                </h2>
                <p className="text-sm text-[#3B1E14]/70 mt-1 font-medium">
                  {diagramEntry.sanskritName}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/35 space-y-2">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#14452F]">
                  <Info className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{strings.poseWhatHeading}</span>
                </h3>
                <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                  {pickText(diagramEntry.what, language)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D4AF37]/25 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#14452F]">
                    <Target className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span>{strings.poseTargetAreaHeading}</span>
                  </h3>
                  <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                    {pickText(diagramEntry.targetBodyArea, language)}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-[#14452F]">
                    <Clock className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>{strings.poseWhenDurationHeading}</span>
                  </h3>
                  <p className="text-sm text-[#2A2018]/85 leading-relaxed">
                    {pickText(diagramEntry.bestTimeAndDuration, language)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            <section className="glass-card rounded-lg p-6 space-y-3.5">
              <h3 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
                <Heart className="w-5 h-5 text-[#2E7D32] shrink-0" />
                <span>{strings.poseWhyBenefitsHeading}</span>
              </h3>
              <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                {pickText(diagramEntry.whySummary, language)}
              </p>
              <ul className="space-y-2 text-sm text-[#2A2018]/85 leading-relaxed list-disc pl-5 pt-1">
                {pickList(diagramEntry.benefits, language).map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </section>

            <section className="glass-card rounded-lg p-6 space-y-4">
              <h3 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <span>{strings.poseHowHeading}</span>
              </h3>
              <ol className="space-y-3 text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                {pickList(diagramEntry.howSteps, language).map((step, idx) => (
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="glass-card rounded-lg p-6 space-y-2.5 border border-[#2E7D32]/25">
                <h3 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                  <span>{strings.poseWhoShouldDoHeading}</span>
                </h3>
                <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                  {pickText(diagramEntry.whoShouldDo, language)}
                </p>
              </section>

              <section className="glass-card rounded-lg p-6 space-y-2.5 border border-[#3B1E14]/20">
                <h3 className="font-display text-2xl font-semibold text-[#3B1E14] flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#3B1E14] shrink-0" />
                  <span>{strings.posePrecautionsHeading}</span>
                </h3>
                <p className="text-sm sm:text-[15px] text-[#2A2018]/90 leading-relaxed">
                  {pickText(diagramEntry.precautions, language)}
                </p>
              </section>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-4">
            <div className="glass-card rounded-lg overflow-hidden">
              <div className="bg-[#14452F] text-[#FAF8F2] px-4 py-3 text-sm font-semibold">
                More Visual Diagrams
              </div>
              <div className="divide-y divide-[#D4AF37]/25 max-h-[540px] overflow-y-auto">
                {sameCategoryItems.map((rel) => {
                  const relPosture = rel.postureType
                    ? getAsanaPostureTypeMeta(rel.postureType)
                    : undefined;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setDiagramId(rel.id)}
                      className="w-full text-left px-4 py-3 hover:bg-[#FAF8F2] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#3B1E14]/65">
                          {pickText(catMeta.label, language)}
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

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="border-b border-[#D4AF37]/45 pb-6 space-y-2">
        <p className="text-xs text-[#3B1E14]/65">Pose &amp; Practice Guide</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#14452F]">
          {activeTab === 'asanas'
            ? 'Asanas Library (24 Core Postures)'
            : activeTab === 'pranayama'
              ? 'Pranayama Techniques (16 Breath Practices)'
              : activeTab === 'mudras'
                ? 'Mudras Encyclopedia (21 Hand Gestures)'
                : 'Meditation & Relaxation Guide'}
        </h2>
        <p className="text-sm sm:text-[15px] text-[#2A2018]/80 max-w-3xl leading-relaxed">
          {activeTab === 'asanas'
            ? 'Complete classical posture directory grouped into Standing (8), Sitting (8), and Lying / Sleeping (8) with explanation, benefits, step-by-step instructions, and safety precautions.'
            : activeTab === 'pranayama'
              ? 'All 16 classical breath practices from Bhramari to Rechaka–Kumbhaka with meaning, purpose, benefits, technique, target area, suitability, contraindications, and best timing.'
              : activeTab === 'mudras'
                ? 'Encyclopedia of 21 healing Hasta Mudras detailing hand position, meaning, key benefits, target area, and safety precautions.'
                : 'Seven-step classical Dhyana (Meditation) foundation alongside six guided relaxation techniques for daily stress relief and restorative sleep.'}
        </p>
      </div>

      {/* Primary 4-Tab Bar + Search */}
      <div className="glass-card rounded-lg p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-[#FAF8F2]/90 border border-[#D4AF37]/35 rounded-md p-1">
            {GUIDE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#14452F] text-[#FAF8F2]'
                      : 'text-[#14452F] hover:bg-white'
                  }`}
                >
                  {tab.label}{' '}
                  <span
                    className={`font-mono text-[11px] ml-1 ${
                      isActive ? 'text-[#D4AF37]' : 'text-[#3B1E14]/55'
                    }`}
                  >
                    ({tab.countLabel})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#14452F]/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Filter ${
                activeTab === 'asanas'
                  ? 'asanas...'
                  : activeTab === 'pranayama'
                    ? 'pranayamas...'
                    : activeTab === 'mudras'
                      ? 'mudras...'
                      : 'relaxations...'
              }`}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-[#D4AF37]/45 rounded-md text-[#2A2018] placeholder:text-[#3B1E14]/50 focus:outline-none focus:ring-2 focus:ring-[#14452F]/35"
            />
          </div>
        </div>

        {/* Asana Group Filter Sub-Tabs */}
        {activeTab === 'asanas' && (
          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D4AF37]/25">
            <span className="text-xs font-medium text-[#3B1E14]/70 mr-1">
              Posture Group:
            </span>
            {ASANA_GROUP_TABS.map((grp) => {
              const active = asanaFilter === grp.id;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => handleAsanaFilterChange(grp.id)}
                  className={`px-3 py-1 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF37]/25 text-[#14452F] border border-[#D4AF37]'
                      : 'text-[#2A2018]/80 hover:bg-[#FAF8F2] border border-[#D4AF37]/30'
                  }`}
                >
                  {grp.label} ({grp.count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* TAB 1: Asanas Library (24) */}
      {activeTab === 'asanas' && (
        <section className="space-y-6">
          {filteredAsanas.length === 0 ? (
            <div className="glass-card rounded-lg p-10 text-center space-y-2">
              <p className="text-sm font-medium text-[#14452F]">
                No asanas matched your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setAsanaFilter('all');
                }}
                className="text-xs font-semibold text-[#2E7D32] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredAsanas.map((asana) => {
                const isHighlighted = itemId === asana.id;
                return (
                  <article
                    key={asana.id}
                    id={`pose-guide-card-${asana.id}`}
                    className={`glass-card rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
                      isHighlighted
                        ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60'
                        : 'hover:border-[#14452F]/45'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3 border-b border-[#D4AF37]/30 pb-2.5">
                        <div>
                          <p className="text-[11px] font-medium text-[#3B1E14]/65">
                            {asana.groupId === 'standing'
                              ? 'Standing'
                              : asana.groupId === 'sitting'
                                ? 'Sitting'
                                : 'Lying / Sleeping'}
                          </p>
                          <h3 className="font-display text-2xl font-semibold text-[#14452F] leading-snug">
                            {asana.name}
                          </h3>
                        </div>
                        {asana.detailEntryId && (
                          <button
                            type="button"
                            onClick={() => setDiagramId(asana.detailEntryId)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#FAF8F2] text-[#14452F] border border-[#D4AF37]/50 rounded hover:bg-[#14452F] hover:text-[#FAF8F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Visual Guide</span>
                          </button>
                        )}
                      </div>

                      <dl className="space-y-2.5 text-sm">
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">Explanation</dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed mt-0.5">
                            {asana.summary}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#2E7D32]">Benefits</dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed mt-0.5">
                            {asana.benefits}
                          </dd>
                        </div>
                        <div className="bg-[#FAF8F2]/80 border border-[#D4AF37]/25 rounded-md p-3">
                          <dt className="text-xs font-semibold text-[#14452F]">
                            Step-by-Step Instructions
                          </dt>
                          <dd className="text-[#2A2018]/90 leading-relaxed mt-0.5">
                            {asana.steps}
                          </dd>
                        </div>
                        <div className="bg-[#FAF8F2]/60 border border-[#3B1E14]/20 rounded-md p-3">
                          <dt className="text-xs font-semibold text-[#3B1E14] flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            <span>Safety Precautions</span>
                          </dt>
                          <dd className="text-[#2A2018]/85 leading-relaxed mt-0.5">
                            {asana.precautions}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: Pranayama Techniques (16) */}
      {activeTab === 'pranayama' && (
        <section className="space-y-6">
          {filteredPranayamas.length === 0 ? (
            <div className="glass-card rounded-lg p-10 text-center space-y-2">
              <p className="text-sm font-medium text-[#14452F]">
                No pranayama techniques matched your filter.
              </p>
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="text-xs font-semibold text-[#2E7D32] hover:underline cursor-pointer"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredPranayamas.map((pr) => {
                const isHighlighted = itemId === pr.id;
                return (
                  <article
                    key={pr.id}
                    id={`pose-guide-card-${pr.id}`}
                    className={`glass-card rounded-lg p-5 sm:p-6 space-y-4 transition-colors ${
                      isHighlighted
                        ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60'
                        : 'hover:border-[#14452F]/45'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 border-b border-[#D4AF37]/30 pb-2.5">
                      <div>
                        <p className="font-mono text-[11px] text-[#3B1E14]/65 tabular-nums flex items-center gap-1.5">
                          <Wind className="w-3.5 h-3.5 text-[#2E7D32]" />
                          <span>Pranayama {String(pr.index).padStart(2, '0')} of 16</span>
                        </p>
                        <h3 className="font-display text-2xl font-semibold text-[#14452F] leading-snug mt-0.5">
                          {pr.name}
                        </h3>
                      </div>
                      {pr.detailEntryId && (
                        <button
                          type="button"
                          onClick={() => setDiagramId(pr.detailEntryId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#FAF8F2] text-[#14452F] border border-[#D4AF37]/50 rounded hover:bg-[#14452F] hover:text-[#FAF8F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Visual Guide</span>
                        </button>
                      )}
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3">
                        <dt className="text-xs font-semibold text-[#14452F]">Meaning</dt>
                        <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">{pr.meaning}</dd>
                      </div>
                      <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3">
                        <dt className="text-xs font-semibold text-[#14452F]">Purpose</dt>
                        <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">{pr.purpose}</dd>
                      </div>
                      <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3 sm:col-span-2">
                        <dt className="text-xs font-semibold text-[#2E7D32]">Benefits</dt>
                        <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">{pr.benefits}</dd>
                      </div>
                      <div className="bg-[#FAF8F2]/85 border border-[#D4AF37]/30 rounded-md p-3 sm:col-span-2">
                        <dt className="text-xs font-semibold text-[#14452F]">Technique</dt>
                        <dd className="text-[#2A2018]/90 mt-0.5 leading-relaxed">{pr.technique}</dd>
                      </div>
                      <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3">
                        <dt className="text-xs font-semibold text-[#14452F]">Target Area</dt>
                        <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">{pr.target}</dd>
                      </div>
                      <div className="bg-[#FAF8F2]/65 border border-[#D4AF37]/25 rounded-md p-3">
                        <dt className="text-xs font-semibold text-[#14452F]">Best Timing</dt>
                        <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">{pr.when}</dd>
                      </div>
                      <div className="bg-[#FAF8F2]/65 border border-[#2E7D32]/25 rounded-md p-3">
                        <dt className="text-xs font-semibold text-[#2E7D32]">Suitable For</dt>
                        <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">{pr.suitable}</dd>
                      </div>
                      <div className="bg-[#FAF8F2]/65 border border-[#3B1E14]/25 rounded-md p-3">
                        <dt className="text-xs font-semibold text-[#3B1E14]">Contraindications</dt>
                        <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">
                          {pr.notSuitable}
                        </dd>
                      </div>
                    </dl>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Mudras Encyclopedia (21) */}
      {activeTab === 'mudras' && (
        <section className="space-y-6">
          {filteredMudras.length === 0 ? (
            <div className="glass-card rounded-lg p-10 text-center space-y-2">
              <p className="text-sm font-medium text-[#14452F]">
                No mudras matched your filter.
              </p>
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="text-xs font-semibold text-[#2E7D32] hover:underline cursor-pointer"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredMudras.map((mudra) => {
                const isHighlighted = itemId === mudra.id;
                return (
                  <article
                    key={mudra.id}
                    id={`pose-guide-card-${mudra.id}`}
                    className={`glass-card rounded-lg p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isHighlighted
                        ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60'
                        : 'hover:border-[#14452F]/45'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2 border-b border-[#D4AF37]/30 pb-2.5">
                        <div>
                          <p className="font-mono text-[11px] text-[#3B1E14]/65 tabular-nums">
                            Mudra {String(mudra.index).padStart(2, '0')} of 21 · {mudra.meaning}
                          </p>
                          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#14452F] leading-snug mt-0.5">
                            {mudra.name}
                          </h3>
                        </div>
                        {mudra.detailEntryId && (
                          <button
                            type="button"
                            onClick={() => setDiagramId(mudra.detailEntryId)}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold bg-[#FAF8F2] text-[#14452F] border border-[#D4AF37]/50 rounded hover:bg-[#14452F] hover:text-[#FAF8F2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Eye className="w-3 h-3" />
                            <span>Diagram</span>
                          </button>
                        )}
                      </div>

                      <dl className="space-y-2.5 text-sm">
                        <div className="bg-[#FAF8F2]/80 border border-[#D4AF37]/25 rounded-md p-2.5">
                          <dt className="text-xs font-semibold text-[#14452F]">Hand Position</dt>
                          <dd className="text-[#2A2018]/90 mt-0.5 leading-relaxed">
                            {mudra.handPosition}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#2E7D32]">Benefits</dt>
                          <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">
                            {mudra.benefits}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs font-semibold text-[#14452F]">Target Area</dt>
                          <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">
                            {mudra.targetArea}
                          </dd>
                        </div>
                        <div className="bg-[#FAF8F2]/60 border border-[#3B1E14]/20 rounded-md p-2.5">
                          <dt className="text-xs font-semibold text-[#3B1E14]">Precautions</dt>
                          <dd className="text-[#2A2018]/85 mt-0.5 leading-relaxed">
                            {mudra.precautions}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: Meditation & Relaxation (7 Steps + 6 Techniques) */}
      {activeTab === 'meditation' && (
        <div className="space-y-8">
          {/* 7-Step Meditation (Dhyana) Guide */}
          <section
            id="pose-guide-card-dhyana-meditation"
            className={`glass-card rounded-lg p-6 sm:p-8 space-y-6 transition-colors ${
              itemId === 'dhyana-meditation'
                ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60'
                : ''
            }`}
          >
            <div className="border-b border-[#D4AF37]/35 pb-4 space-y-2">
              <p className="text-xs font-medium text-[#3B1E14]/65 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Classical Dhyana Practice</span>
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                Meditation (Dhyana) — 7-Step Guide
              </h3>
              <p className="text-sm sm:text-[15px] text-[#2A2018]/85 leading-relaxed max-w-3xl">
                {CATALOG_MEDITATION_GUIDE.definition}
              </p>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {CATALOG_MEDITATION_GUIDE.steps.map((step, idx) => (
                <li
                  key={step}
                  className="bg-[#FAF8F2]/85 border border-[#D4AF37]/30 rounded-md p-4 flex items-start gap-3"
                >
                  <span className="font-mono text-xs font-semibold text-[#14452F] bg-white border border-[#D4AF37]/60 rounded px-2 py-0.5 tabular-nums shrink-0 mt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm text-[#2A2018]/90 leading-relaxed font-medium">
                    {step}
                  </span>
                </li>
              ))}
            </ol>

            <div className="bg-[#FAF8F2]/75 border border-[#3B1E14]/20 rounded-md px-4 py-3 text-xs sm:text-sm text-[#3B1E14] leading-relaxed flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold">Precautions: </strong>
                {CATALOG_MEDITATION_GUIDE.precautions}
              </span>
            </div>
          </section>

          {/* 6 Relaxation Techniques */}
          <section className="space-y-4">
            <div className="border-b border-[#D4AF37]/35 pb-2.5">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                6 Restorative Relaxation Techniques
              </h3>
              <p className="text-sm text-[#2A2018]/80 mt-1">
                Deep Breathing, Body Scan, Progressive Muscle Relaxation (PMR), Visualization,
                Guided Relaxation / Yoga Nidra, and Mindfulness.
              </p>
            </div>

            {filteredRelaxations.length === 0 ? (
              <div className="glass-card rounded-lg p-8 text-center space-y-2">
                <p className="text-sm font-medium text-[#14452F]">
                  No relaxation techniques matched your filter.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="text-xs font-semibold text-[#2E7D32] hover:underline cursor-pointer"
                >
                  Reset filter
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredRelaxations.map((rel) => {
                  const isHighlighted = itemId === rel.id;
                  return (
                    <article
                      key={rel.id}
                      id={`pose-guide-card-${rel.id}`}
                      className={`glass-card rounded-lg p-5 space-y-2.5 transition-colors ${
                        isHighlighted
                          ? 'border-[#14452F] ring-2 ring-[#D4AF37]/60'
                          : 'hover:border-[#14452F]/45'
                      }`}
                    >
                      <p className="font-mono text-[11px] text-[#3B1E14]/65 tabular-nums">
                        Technique {String(rel.index).padStart(2, '0')} of 06
                      </p>
                      <h4 className="font-display text-2xl font-semibold text-[#14452F] leading-snug">
                        {rel.name}
                      </h4>
                      <p className="text-sm text-[#2A2018]/85 leading-relaxed">{rel.detail}</p>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Educational Notice */}
      <div className="bg-[#F3EFE4]/85 backdrop-blur-[8px] border border-dashed border-[#D4AF37] rounded-md px-5 py-4 text-xs sm:text-sm text-[#3B1E14] leading-relaxed">
        Educational guide only. Practice gently within comfortable physical limits and consult a
        qualified physician or certified yoga teacher before attempting advanced postures, breath
        retentions, or therapeutic practices with medical conditions.
      </div>
    </div>
  );
}
