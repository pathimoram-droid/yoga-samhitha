import { MouseEvent, useMemo } from 'react';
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
 * automatically highlighted and linked to their dedicated ?practice=<slug> page.
 * Normal left-click opens in the same tab via SPA routing; Ctrl/Cmd/middle-click
 * preserves native browser new-tab behavior.
 */
export function PracticeAutoLink({ text, excludeSlug }: PracticeAutoLinkProps) {
  const { openPractice, activePracticeSlug } = usePracticeLink();
  const effectiveExclude = excludeSlug ?? activePracticeSlug;

  const segments = useMemo(
    () => tokenizePracticeText(text, effectiveExclude),
    [text, effectiveExclude]
  );

  if (segments.length === 1 && segments[0].type === 'text') {
    return <>{text}</>;
  }

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    openPractice(slug);
  };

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
            onClick={(e) => handleClick(e, entry.slug)}
            title={`${catLabel} • View full guide`}
            aria-label={`${seg.text} (${catLabel} — View full guide)`}
            className="text-[#14452F] font-medium underline decoration-[#D4AF37]/85 decoration-dotted underline-offset-[3px] hover:decoration-solid hover:bg-[#D4AF37]/15 rounded-sm px-0.5 -mx-0.5 transition-colors cursor-pointer"
          >
            {seg.text}
          </a>
        );
      })}
    </>
  );
}
