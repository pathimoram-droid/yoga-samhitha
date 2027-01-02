import {
  CheckCircle2,
  ExternalLink,
  HeartPulse,
  ShieldAlert,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { STRENGTH_GUIDE_ARTICLE } from '../data/strengthGuideArticle';
import { PracticeAutoLink } from './PracticeAutoLink';

export function RichArticleView() {
  const article = STRENGTH_GUIDE_ARTICLE;

  return (
    <div className="pt-5 mt-4 border-t border-[#D4AF37]/35 space-y-8 text-[#2A2018]/90 text-sm sm:text-[15px] leading-[1.78] max-w-4xl">
      {/* Intro */}
      <div className="space-y-3.5">
        <p className="text-xs font-medium text-[#3B1E14]/70">{article.readingTime}</p>
        {article.introParagraphs.map((para, idx) => (
          <p key={idx} className={idx === 1 ? 'font-semibold text-[#14452F]' : ''}>
            {para}
          </p>
        ))}
      </div>

      {/* Section 1 */}
      <section className="space-y-4">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section1.heading}
        </h4>
        <p>{article.section1.intro}</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {article.section1.types.map((item) => (
            <div
              key={item.label}
              className="bg-[#FAF8F2] border border-[#D4AF37]/40 rounded-md p-4 space-y-1.5"
            >
              <h5 className="font-display text-lg font-semibold text-[#14452F]">
                {item.label}
              </h5>
              <p className="text-xs sm:text-sm text-[#2A2018]/85 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <p className="bg-[#F3EFE4] border border-[#D4AF37]/45 rounded-md px-4 py-3 text-xs sm:text-sm text-[#3B1E14]">
          {article.section1.note}
        </p>
      </section>

      {/* Section 2 */}
      <section className="space-y-4">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section2.heading}
        </h4>
        {article.section2.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
        <blockquote className="bg-[#FAF8F2] border border-[#D4AF37]/55 rounded-md p-5 sm:p-6 text-center space-y-1.5">
          <p className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]">
            {article.section2.quote.sanskrit}
          </p>
          <p className="text-sm sm:text-[15px] italic text-[#3B1E14]/90">
            {article.section2.quote.translation}
          </p>
          <p className="text-xs text-[#3B1E14]/65 pt-0.5">
            — {article.section2.quote.source}
          </p>
        </blockquote>
        {article.section2.afterQuote.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </section>

      {/* Section 3 */}
      <section className="space-y-4">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section3.heading}
        </h4>
        {article.section3.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
        <ul className="space-y-2.5 pl-1">
          {article.section3.contractionPoints.map((pt) => (
            <li key={pt.label} className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
              <span>
                <strong className="text-[#14452F]">{pt.label}:</strong> {pt.description}
              </span>
            </li>
          ))}
        </ul>
        <p className="bg-[#FAF8F2] border border-[#14452F]/20 rounded-md px-4 py-3 text-xs sm:text-sm text-[#2A2018]/90">
          {article.section3.example}
        </p>
      </section>

      {/* Section 4: 5 Essential Asanas */}
      <section className="space-y-4">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section4.heading}
        </h4>
        <p>{article.section4.intro}</p>
        <div className="space-y-4">
          {article.section4.asanas.map((asana) => (
            <div
              key={asana.id}
              className="bg-[#FAF8F2] border border-[#14452F]/20 rounded-md p-5 space-y-3"
            >
              <h5 className="font-display text-xl font-semibold text-[#14452F]">
                {asana.number}. <PracticeAutoLink text={asana.name} />
              </h5>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#3B1E14]/70 mb-1.5">
                  How to Practice
                </p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-[#2A2018]/90">
                  {asana.howToPractice.map((step, i) => (
                    <li key={i}>
                      <PracticeAutoLink text={step} />
                    </li>
                  ))}
                </ol>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#D4AF37]/25 text-xs sm:text-sm">
                <p>
                  <strong className="text-[#14452F]">Muscles Worked:</strong>{' '}
                  {asana.musclesWorked}
                </p>
                <p>
                  <strong className="text-[#14452F]">Tip:</strong>{' '}
                  <PracticeAutoLink text={asana.tip} />
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Three Core Principles */}
      <section className="space-y-4">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section5.heading}
        </h4>
        <p>{article.section5.intro}</p>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {article.section5.principles.map((p) => (
            <li
              key={p.number}
              className="bg-[#FAF8F2] border border-[#D4AF37]/40 rounded-md p-4 space-y-1.5"
            >
              <p className="text-xs font-mono font-semibold text-[#B69228]">
                0{p.number}
              </p>
              <h5 className="font-display text-lg font-semibold text-[#14452F]">
                {p.title}
              </h5>
              <p className="text-xs sm:text-sm text-[#2A2018]/85 leading-relaxed">
                {p.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 6: Nervous System */}
      <section className="space-y-3.5">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section6.heading}
        </h4>
        {article.section6.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
        <ul className="space-y-2 pl-1">
          {article.section6.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-1" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Section 7: Hatha Yoga Pradipika */}
      <section className="space-y-3.5">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section7.heading}
        </h4>
        {article.section7.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </section>

      {/* Section 8: Nutrition, Sleep, and Safe Practice */}
      <section className="space-y-4">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section8.heading}
        </h4>
        {article.section8.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#FAF8F2] border border-[#14452F]/20 rounded-md p-4 space-y-2">
            <h5 className="font-display text-lg font-semibold text-[#14452F] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
              <span>Who Can Practice?</span>
            </h5>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#2A2018]/85 list-disc list-inside">
              {article.section8.whoCanPractice.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="bg-[#FAF8F2] border border-[#D4AF37]/50 rounded-md p-4 space-y-2">
            <h5 className="font-display text-lg font-semibold text-[#3B1E14] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#B69228]" />
              <span>Safety First</span>
            </h5>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[#2A2018]/85 list-disc list-inside">
              {article.section8.safetyFirst.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 9: WHO Recommendation */}
      <section className="space-y-4">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.section9.heading}
        </h4>
        <p>{article.section9.intro}</p>
        <div className="bg-[#14452F] text-[#FAF8F2] border border-[#D4AF37]/60 rounded-md p-5 flex items-start gap-3">
          <HeartPulse className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-relaxed">
            {article.section9.whoGuideline}
          </p>
        </div>
        <p>{article.section9.takeaway}</p>
      </section>

      {/* Conclusion */}
      <section className="space-y-3">
        <h4 className="font-display text-2xl font-semibold text-[#14452F]">
          {article.conclusion.heading}
        </h4>
        {article.conclusion.paragraphs.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </section>

      {/* Reserved YouTube Video Embed Slot */}
      <section className="space-y-3">
        <h4 className="font-display text-2xl font-semibold text-[#14452F] flex items-center gap-2">
          <Youtube className="w-6 h-6 text-[#D4AF37]" />
          <span>{article.videoSlot.heading}</span>
        </h4>
        <div className="bg-[#FAF8F2] border border-dashed border-[#D4AF37] rounded-md px-6 py-10 text-center space-y-2">
          <Youtube className="w-9 h-9 text-[#14452F]/70 mx-auto" />
          <p className="text-sm font-medium text-[#14452F]">
            {article.videoSlot.caption}
          </p>
          <p className="text-xs text-[#3B1E14]/70 italic">
            {article.videoSlot.placeholderLabel}
          </p>
        </div>
      </section>

      {/* Explore More */}
      <section className="bg-[#F3EFE4] border border-[#D4AF37]/50 rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h4 className="font-display text-xl font-semibold text-[#14452F]">
            {article.exploreMore.heading}
          </h4>
          <p className="text-xs sm:text-sm text-[#3B1E14]/85">
            {article.exploreMore.description}
          </p>
        </div>
        <a
          href={article.exploreMore.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#14452F] text-[#FAF8F2] text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2E7D32] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{article.exploreMore.linkLabel}</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
        </a>
      </section>
    </div>
  );
}
