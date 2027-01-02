import { useMemo } from 'react';
import {
  buildPracticeHref,
  getPracticeCategoryLabel,
  tokenizePracticeText,
} from '../data/practiceRegistry';
import { usePracticeLink } from '../context/PracticeLinkContext';

interface PracticeAutoLinkProps {
  text: string;
  /** Optional slug to avoid self-linking (defaults to activePracticeSlug from context) */
  excludeSlug?: string;
}

/**
 * Renders plain English copy with recognized Asana, Pranayama, and Mudra terms
 * automatically highlighted and linked to their dedicated ?practice=<slug> page
 * in a new browser tab, keeping the current page completely untouched.
 */
export function PracticeAutoLink({ text, excludeSlug }: PracticeAutoLinkProps) {
  const { activePracticeSlug } = usePracticeLink();
  const effectiveExclude = excludeSlug ?? activePracticeSlug;

  const segments = useMemo(
    () => tokenizePracticeText(text, effectiveExclude),
    [text, effectiveExclude]
  );

  if (segments.length === 1 && segments[0].type === 'text') {
    return <>{text}</>;
  }

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.type === 'text' || !seg.entry) {
          return <span key={idx}>{seg.text}</span>;
        }
        const entry = seg.entry;
        const catLabel = getPracticeCategoryLabel(entry.category);
        return (
          <a
            key={`${entry.slug}-${idx}`}
            href={buildPracticeHref(entry.slug)}
            target="_blank"
            rel="noopener noreferrer"
            title={`${catLabel} • Open full guide in new tab`}
            aria-label={`${seg.text} (${catLabel} — Open full guide in new tab)`}
            className="text-[#14452F] font-medium underline decoration-[#D4AF37]/85 decoration-dotted underline-offset-[3px] hover:decoration-solid hover:bg-[#D4AF37]/15 rounded-sm px-0.5 -mx-0.5 transition-colors cursor-pointer"
          >
            {seg.text}
          </a>
        );
      })}
    </>
  );
}
