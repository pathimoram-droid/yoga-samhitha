import { MouseEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Hand,
  ListChecks,
  PersonStanding,
  Sparkles,
  Target,
  UserCheck,
  Wind,
} from 'lucide-react';
import {
  PracticeRegistryEntry,
  buildPracticeHref,
  getPoseGuideDiagramEntry,
  getPracticeCategoryLabel,
  getRelatedPractices,
} from '../data/practiceRegistry';
import { PoseDiagramCard } from './PoseDiagramCard';
import { PracticeAutoLink } from './PracticeAutoLink';

interface PracticeDetailPageProps {
  entry: PracticeRegistryEntry;
  onBack: () => void;
  onOpenPractice: (slug: string) => void;
}

function CategoryIcon({ category }: { category: PracticeRegistryEntry['category'] }) {
  if (category === 'pranayama') return <Wind className="w-4 h-4 text-[#D4AF37]" />;
  if (category === 'mudra') return <Hand className="w-4 h-4 text-[#D4AF37]" />;
  return <PersonStanding className="w-4 h-4 text-[#D4AF37]" />;
}

export function PracticeDetailPage({
  entry,
  onBack,
  onOpenPractice,
}: PracticeDetailPageProps) {
  const categoryLabel = getPracticeCategoryLabel(entry.category);
  const diagramEntry = getPoseGuideDiagramEntry(entry);
  const related = getRelatedPractices(entry);

  const handleRelatedClick = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenPractice(slug);
  };

  const quickFacts: { label: string; value: string; icon: React.ReactNode }[] = [];
  if (entry.difficulty) {
    quickFacts.push({
      label: 'Level',
      value: entry.difficulty,
      icon: <Compass className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }
  if (entry.postureType) {
    quickFacts.push({
      label: 'Posture Group',
      value: entry.postureType.charAt(0).toUpperCase() + entry.postureType.slice(1),
      icon: <PersonStanding className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }
  if (entry.element) {
    quickFacts.push({
      label: 'Elemental Focus',
      value: entry.element,
      icon: <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }
  if (entry.thermalEffect) {
    quickFacts.push({
      label: 'Energetic Effect',
      value: entry.thermalEffect,
      icon: <Wind className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }
  if (entry.ratio) {
    quickFacts.push({
      label: 'Breath Ratio',
      value: entry.ratio,
      icon: <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }
  if (entry.targetBodyArea) {
    quickFacts.push({
      label: 'Target Area',
      value: entry.targetBodyArea,
      icon: <Target className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }
  if (entry.bestTimeAndDuration) {
    quickFacts.push({
      label: 'Best Time & Duration',
      value: entry.bestTimeAndDuration,
      icon: <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }
  if (entry.whoShouldDo) {
    quickFacts.push({
      label: 'Suitable For',
      value: entry.whoShouldDo,
      icon: <UserCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />,
    });
  }

  return (
    <div className="space-y-8">
      {/* Top Ribbon Header */}
      <div className="border-b border-[#D4AF37]/60 pb-6 space-y-4">
        <button
          type="button"
          onClick={onBack}
          className="section-ribbon inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-medium text-[#F6E3A1] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Previous Page</span>
        </button>

        <div className="section-ribbon rounded-lg px-5 py-4 max-w-4xl space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#F6E3A1] border border-[#D4AF37]/60 rounded px-2.5 py-0.5 bg-[#0E3121]/60">
              <CategoryIcon category={entry.category} />
              <span>{categoryLabel}</span>
            </span>
            {entry.sanskritScript && (
              <span className="text-sm text-[#FAF8F2]/90 font-medium">
                {entry.sanskritScript}
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#FAF8F2] leading-tight [text-shadow:0_2px_6px_rgba(0,0,0,0.45)]">
            {entry.sanskritName}
          </h1>

          {entry.englishName && (
            <p className="text-base sm:text-lg font-medium text-[#F6E3A1]">
              {entry.englishName}
            </p>
          )}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Primary Article Column */}
        <article className="lg:col-span-8 space-y-6">
          {/* Overview */}
          <section className="glass-card rounded-md p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#D4AF37]/35 pb-3">
              <BookOpen className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                Overview
              </h2>
            </div>

            <p className="text-[15px] sm:text-base text-[#2A2018]/90 leading-[1.8]">
              <PracticeAutoLink text={entry.overview} excludeSlug={entry.slug} />
            </p>

            {entry.fingerMapping && (
              <div className="bg-[#FAF8F2] border border-[#D4AF37]/35 rounded-md p-4 text-sm text-[#2A2018]/90 leading-relaxed">
                <span className="font-semibold text-[#14452F]">Finger Placement: </span>
                <PracticeAutoLink text={entry.fingerMapping} excludeSlug={entry.slug} />
              </div>
            )}

            {entry.alignmentCue && (
              <div className="bg-[#14452F]/[0.05] border border-[#14452F]/20 rounded-md p-4 text-sm text-[#2A2018]/90 leading-relaxed">
                <span className="font-semibold text-[#14452F]">Key Alignment Cue: </span>
                <PracticeAutoLink text={entry.alignmentCue} excludeSlug={entry.slug} />
              </div>
            )}
          </section>

          {/* Step-by-Step Method */}
          {entry.steps.length > 0 && (
            <section className="glass-card rounded-md p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 border-b border-[#D4AF37]/35 pb-3">
                <ListChecks className="w-5 h-5 text-[#2E7D32]" />
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
                  Step-by-Step Method
                </h2>
              </div>

              <ol className="space-y-3.5">
                {entry.steps.map((step, idx) => (
                  <li
                    key={`${entry.slug}-step-${idx}`}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-[#2A2018]/90"
                  >
                    <span className="font-mono text-xs font-semibold text-[#14452F] bg-[#F3EFE4] border border-[#D4AF37]/45 rounded px-2 py-0.5 tabular-nums shrink-0 mt-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <PracticeAutoLink text={step} excludeSlug={entry.slug} />
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Benefits & Precautions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {entry.benefits.length > 0 && (
              <section className="glass-card rounded-md p-6 space-y-3.5 border-t-4 border-t-[#2E7D32]">
                <h2 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0" />
                  <span>Key Benefits</span>
                </h2>
                <ul className="space-y-2.5 text-sm text-[#2A2018]/90 leading-relaxed list-disc pl-5">
                  {entry.benefits.map((benefit, idx) => (
                    <li key={`${entry.slug}-benefit-${idx}`}>
                      <PracticeAutoLink text={benefit} excludeSlug={entry.slug} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {entry.precautions.length > 0 && (
              <section className="glass-card rounded-md p-6 space-y-3.5 border-t-4 border-t-[#8B3A2A]">
                <h2 className="font-display text-2xl font-semibold text-[#3B1E14] flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-[#8B3A2A] shrink-0" />
                  <span>Contraindications & Safety Precautions</span>
                </h2>
                <ul className="space-y-2.5 text-sm text-[#2A2018]/90 leading-relaxed list-disc pl-5">
                  {entry.precautions.map((precaution, idx) => (
                    <li key={`${entry.slug}-precaution-${idx}`}>
                      <PracticeAutoLink text={precaution} excludeSlug={entry.slug} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </article>

        {/* Right Sidebar: Diagram + Quick Reference + Alternate Names */}
        <aside className="lg:col-span-4 space-y-6">
          {diagramEntry && (
            <div className="glass-card rounded-md overflow-hidden border border-[#D4AF37]/45">
              <div className="aspect-[4/3] w-full bg-[#FAF8F2]">
                <PoseDiagramCard item={diagramEntry} variant="detail" />
              </div>
              <div className="px-4 py-2.5 bg-[#14452F] text-[#FAF8F2] text-xs font-medium text-center">
                {entry.canonicalName}
              </div>
            </div>
          )}

          {quickFacts.length > 0 && (
            <div className="glass-card rounded-md overflow-hidden">
              <div className="bg-[#14452F] text-[#FAF8F2] px-4 py-3 text-sm font-semibold">
                Practice Reference
              </div>
              <dl className="divide-y divide-[#D4AF37]/25 p-4 space-y-3">
                {quickFacts.map((fact) => (
                  <div key={fact.label} className="pt-2.5 first:pt-0 flex items-start gap-2.5">
                    <span className="mt-0.5">{fact.icon}</span>
                    <div className="text-xs sm:text-sm leading-snug">
                      <dt className="font-semibold text-[#14452F]">{fact.label}</dt>
                      <dd className="text-[#2A2018]/85 mt-0.5">
                        <PracticeAutoLink text={fact.value} excludeSlug={entry.slug} />
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {entry.aliases.length > 1 && (
            <div className="glass-card rounded-md p-4 space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[#3B1E14]/75">
                Also Known As
              </h3>
              <p className="text-xs sm:text-sm text-[#14452F] leading-relaxed">
                {entry.aliases.join(' · ')}
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Related Practices */}
      {related.length > 0 && (
        <section className="space-y-4 pt-4 border-t border-[#D4AF37]/50">
          <div className="section-ribbon rounded-md px-4 py-2 inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="font-display text-2xl font-semibold text-[#FAF8F2]">
              Related Practices
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {related.map((item) => (
              <a
                key={item.slug}
                href={buildPracticeHref(item.slug)}
                onClick={(e) => handleRelatedClick(e, item.slug)}
                className="glass-card hover:border-[#14452F]/60 rounded-md p-4 flex flex-col gap-2 transition-colors group cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-[#2E7D32]">
                    {getPracticeCategoryLabel(item.category)}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-0.5 transition-transform" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#14452F] group-hover:text-[#2E7D32] transition-colors leading-snug">
                  {item.sanskritName}
                </h3>
                {item.englishName && (
                  <p className="text-xs text-[#3B1E14]/75 font-medium">{item.englishName}</p>
                )}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
