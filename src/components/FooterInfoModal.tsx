import { useEffect } from 'react';
import { BookOpen, Mail, ShieldAlert, ShieldCheck, X } from 'lucide-react';

export type FooterModalKey = 'about' | 'disclaimer' | 'copyright';

interface FooterInfoModalProps {
  activeKey: FooterModalKey | null;
  onClose: () => void;
}

const MODAL_CONTENT: Record<
  FooterModalKey,
  {
    title: string;
    eyebrow: string;
    paragraphs: string[];
    highlights?: string[];
  }
> = {
  about: {
    eyebrow: 'About the Platform',
    title: 'About Yoga Samhitha',
    paragraphs: [
      'Yoga Samhitha (yoga.wantiva.in) is an open-learning educational encyclopedia dedicated to preserving classical yogic wisdom alongside safe, practical guidance for everyday life.',
      'Our curriculum organizes traditional scriptures, Level 1 and Level 2 instructor syllabi, 20 Types & Paths of Yoga, 15 Therapeutic Yoga guides, 11 age- and gender-specific Life Stage pathways, a 7-tab Pose & Practice Guide, and a structured Mantras & Soundscapes directory.',
      'All content is openly readable without a login wall and supports instant multi-language reading across English, Telugu, Hindi, Tamil, Kannada, and Malayalam.',
    ],
    highlights: [
      'Classical roots in Patanjali’s Yoga Sutras, Bhagavad Gita, Upanishads, and Hatha traditions.',
      'Dedicated Male (5) and Female (6) life-stage pathways with clear 5-step safety boundaries.',
      'Companion YouTube video libraries tailored by language (@YogaSamhithaAIStudio and @yogasamhita).',
    ],
  },
  disclaimer: {
    eyebrow: 'Safety & Wellness Notice',
    title: 'Medical & Educational Disclaimer',
    paragraphs: [
      'All content published on Yoga Samhitha (yoga.wantiva.in)—including asanas, pranayamas, mudras, shatkarmas, Surya Namaskar sequences, dietary guidelines, mantras, and therapeutic references—is strictly for general educational and personal wellness awareness.',
      'Nothing on this website constitutes medical diagnosis, prescription, clinical treatment, or a substitute for advice from a qualified physician, cardiologist, physiotherapist, or licensed healthcare provider.',
      'Always consult your doctor before beginning new physical practices, breath retentions (Kumbhaka), cleansing kriyas (Shatkarmas), or fasting/diet adjustments—especially if you are pregnant, postpartum, recovering from surgery, or managing high blood pressure, heart disease, hernia, diabetes, asthma, thyroid disorders, glaucoma, or spinal injury.',
    ],
    highlights: [
      'Stop any posture or breath practice immediately if you feel pain, dizziness, chest pressure, or shortness of breath.',
      'Advanced cleansing kriyas (Sutra Neti, Vastra Dhauti, Nauli, Basti) must only be learned under direct qualified teacher supervision.',
      'Never discontinue prescribed medications based on online wellness information.',
    ],
  },
  copyright: {
    eyebrow: 'Intellectual Property',
    title: 'Copyright & Permissions',
    paragraphs: [
      '© 2026 Yoga Samhitha (yoga.wantiva.in). All Rights Reserved.',
      'Original curated guides, structured lesson outlines, custom translations, visual reference layouts, and editorial compilations on this website are protected for personal, non-commercial reading and learning only.',
      'Unauthorized copying, bulk downloading, scraping, republishing, printing, redistribution, or commercial use of any section without prior written permission is strictly prohibited.',
    ],
    highlights: [
      'Personal learning and direct browser reading remain freely accessible to all visitors.',
      'For licensing, academic sharing, or translation permissions, contact us via email below.',
    ],
  },
};

export function FooterInfoModal({ activeKey, onClose }: FooterInfoModalProps) {
  useEffect(() => {
    if (!activeKey) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [activeKey, onClose]);

  if (!activeKey) return null;

  const content = MODAL_CONTENT[activeKey];
  const Icon =
    activeKey === 'about'
      ? BookOpen
      : activeKey === 'disclaimer'
        ? ShieldAlert
        : ShieldCheck;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-[#0E3121]/70 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ys-footer-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FAF8F2] text-[#2A2018] border border-[#D4AF37] rounded-lg shadow-2xl p-6 sm:p-8 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D4AF37]/40 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#3B1E14]/70 flex items-center gap-1.5">
              <Icon className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{content.eyebrow}</span>
            </p>
            <h2
              id="ys-footer-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#14452F]"
            >
              {content.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-md text-[#14452F] hover:bg-[#14452F]/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#2A2018]/90">
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {content.highlights && (
          <ul className="bg-white/80 border border-[#D4AF37]/35 rounded-md p-4 space-y-2 text-xs sm:text-sm text-[#14452F] list-disc pl-6">
            {content.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className="pt-4 border-t border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <a
            href="mailto:pathimoram@gmail.com"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#14452F] hover:text-[#2E7D32] hover:underline underline-offset-4"
          >
            <Mail className="w-4 h-4 text-[#D4AF37]" />
            <span>Permissions &amp; Inquiries: pathimoram@gmail.com</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#14452F] text-[#FAF8F2] text-xs sm:text-sm font-semibold rounded-md hover:bg-[#2E7D32] transition-colors cursor-pointer self-start sm:self-auto"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
