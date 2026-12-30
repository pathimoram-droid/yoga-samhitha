import { useState } from 'react';
import { Mail } from 'lucide-react';
import { LanguageCode, UI_STRINGS } from '../data/i18n';
import { LOGO_FALLBACK_SRC, LOGO_SRC, NavigationTarget } from './Header';
import { SafeImage } from './SafeImage';
import { FooterInfoModal, FooterModalKey } from './FooterInfoModal';

interface FooterProps {
  language: LanguageCode;
  onNavigate: (target: NavigationTarget) => void;
}

export function Footer({ language, onNavigate }: FooterProps) {
  const strings = UI_STRINGS[language];
  const [activeModal, setActiveModal] = useState<FooterModalKey | null>(null);

  return (
    <footer className="bg-[#14452F] text-[#FAF8F2] border-t-2 border-[#D4AF37] mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FAF8F2]/15">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#D4AF37] shrink-0 bg-white">
                <SafeImage
                  src={LOGO_SRC}
                  fallbackSrc={LOGO_FALLBACK_SRC}
                  alt={strings.brandTitle}
                  className="w-full h-full object-cover"
                  fallbackTitle="YS"
                />
              </div>
              <div>
                <h2 className="notranslate font-display text-2xl font-bold tracking-[0.06em] text-[#D4AF37]">
                  {strings.brandTitle}
                </h2>
                <p className="text-xs text-[#FAF8F2]/75">
                  {strings.brandTaglineShort}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF8F2]/80 leading-relaxed max-w-md">
              {strings.footerScopeNote}
            </p>
          </div>

          {/* Index Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-semibold text-[#D4AF37] mb-3">
              {strings.footerArchiveHeading}
            </h3>
            <ul className="space-y-2 text-sm text-[#FAF8F2]/85">
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'syllabus', courseId: 'level-1-ypi' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.level1DropdownTitle}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'syllabus', courseId: 'level-2-ywi' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.level2DropdownTitle}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'diseases' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.navDiseases}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'types' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.navTypes}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'life-stage' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.navLifeStage}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'pose-guide' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.navPoseGuide}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'mantras' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.navMantras}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate({ tab: 'news' })} className="hover:text-[#D4AF37] transition-colors cursor-pointer">
                  {strings.navNews}
                </button>
              </li>
            </ul>
          </div>

          {/* Editorial Contact & Information Pages */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#D4AF37] mb-3">
                {strings.footerEditorialHeading}
              </h3>
              <a
                href={`mailto:${strings.footerContact}`}
                className="inline-flex items-center gap-2 text-sm text-[#D4AF37] hover:underline underline-offset-4"
              >
                <Mail className="w-4 h-4" />
                <span>{strings.footerContactPrefix}: {strings.footerContact}</span>
              </a>
              <p className="text-xs text-[#FAF8F2]/65 mt-3 leading-relaxed">
                {strings.footerReferences}
              </p>
            </div>

            <div className="pt-4 border-t border-[#FAF8F2]/15">
              <h4 className="font-display text-base font-semibold text-[#D4AF37] mb-2">
                Information &amp; Policies
              </h4>
              <ul className="space-y-1.5 text-sm text-[#FAF8F2]/85">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('about')}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    About Yoga Samhitha
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('disclaimer')}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    Medical &amp; Educational Disclaimer
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('copyright')}
                    className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    Copyright &amp; Permissions
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 space-y-2 text-xs text-[#FAF8F2]/75 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[#FAF8F2]/65">
            <span>{strings.brandTitle} · {strings.brandSubtitle}</span>
            <a
              href="mailto:pathimoram@gmail.com"
              className="text-[#D4AF37] hover:underline underline-offset-4"
            >
              pathimoram@gmail.com
            </a>
          </div>
          <p className="leading-relaxed text-[#FAF8F2]/80">
            © 2026 Yoga Samhitha (yoga.wantiva.in). All Rights Reserved. Content is for personal
            learning only; reproduction or copying without prior permission is prohibited. For
            permissions: pathimoram@gmail.com
          </p>
        </div>
      </div>

      <FooterInfoModal activeKey={activeModal} onClose={() => setActiveModal(null)} />
    </footer>
  );
}
