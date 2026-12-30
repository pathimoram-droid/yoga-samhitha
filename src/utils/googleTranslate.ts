import { LanguageCode } from '../data/i18n';

export type TranslateLangCode = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'ml';

export interface TranslateLangOption {
  code: TranslateLangCode;
  label: string;
  dropdownLabel: string;
  nativeShort: string;
  appLang: LanguageCode;
}

export const TRANSLATE_LANG_OPTIONS: TranslateLangOption[] = [
  { code: 'en', label: 'English', dropdownLabel: 'English', nativeShort: 'English', appLang: 'en' },
  { code: 'te', label: 'Telugu', dropdownLabel: 'తెలుగు (Telugu)', nativeShort: 'తెలుగు', appLang: 'te' },
  { code: 'hi', label: 'Hindi', dropdownLabel: 'हिन्दी (Hindi)', nativeShort: 'हिन्दी', appLang: 'hi' },
  { code: 'ta', label: 'Tamil', dropdownLabel: 'தமிழ் (Tamil)', nativeShort: 'தமிழ்', appLang: 'en' },
  { code: 'kn', label: 'Kannada', dropdownLabel: 'ಕನ್ನಡ (Kannada)', nativeShort: 'ಕನ್ನಡ', appLang: 'en' },
  { code: 'ml', label: 'Malayalam', dropdownLabel: 'മലയാളം (Malayalam)', nativeShort: 'മലയാളം', appLang: 'en' },
];

const STORAGE_KEY = 'ys_translate_lang';
const SUPPORTED_CODES = new Set<TranslateLangCode>(['en', 'te', 'hi', 'ta', 'kn', 'ml']);

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    __ysTranslateGuardInstalled?: boolean;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          elementId: string
        ) => unknown;
      };
    };
  }
}

export function getTranslateOption(code: TranslateLangCode): TranslateLangOption {
  return (
    TRANSLATE_LANG_OPTIONS.find((opt) => opt.code === code) || TRANSLATE_LANG_OPTIONS[0]
  );
}

export function getSavedTranslateLang(): TranslateLangCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as TranslateLangCode | null;
    if (saved && SUPPORTED_CODES.has(saved)) {
      return saved;
    }
    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([a-z]{2})/i);
    const fromCookie = match?.[1]?.toLowerCase() as TranslateLangCode | undefined;
    if (fromCookie && SUPPORTED_CODES.has(fromCookie)) {
      return fromCookie;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

function writeGoogTransCookie(targetCode: TranslateLangCode | null) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const host = window.location.hostname;
  const expires = targetCode ? '' : 'expires=Thu, 01 Jan 1970 00:00:00 GMT;';
  const value = targetCode ? `/en/${targetCode}` : '';

  document.cookie = `googtrans=${value}; ${expires} path=/; SameSite=Lax`;
  if (host && host !== 'localhost' && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=${value}; ${expires} path=/; domain=${host}; SameSite=Lax`;
    const parts = host.split('.');
    if (parts.length >= 2) {
      const rootDomain = `.${parts.slice(-2).join('.')}`;
      document.cookie = `googtrans=${value}; ${expires} path=/; domain=${rootDomain}; SameSite=Lax`;
    }
  }
}

function triggerComboChange(targetCode: TranslateLangCode, attempt = 0) {
  if (typeof document === 'undefined') return;
  const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
  if (!select) {
    if (attempt < 40) {
      window.setTimeout(() => triggerComboChange(targetCode, attempt + 1), 150);
    }
    return;
  }

  const desiredValue = targetCode === 'en' ? '' : targetCode;
  if (select.value !== desiredValue) {
    select.value = desiredValue;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  } else if (targetCode !== 'en') {
    // Force re-evaluation only if Google hasn't marked the page translated yet
    const isTranslated =
      document.documentElement.classList.contains('translated-ltr') ||
      document.documentElement.classList.contains('translated-rtl');
    if (!isTranslated) {
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
}

export function applyGoogleTranslateLang(
  code: TranslateLangCode,
  options: { reloadOnEnglish?: boolean } = {}
) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Ignore storage access errors
  }

  if (code === 'en') {
    const wasTranslated =
      document.documentElement.classList.contains('translated-ltr') ||
      document.documentElement.classList.contains('translated-rtl') ||
      /(?:^|;\s*)googtrans=\/[^/]+\/(?!en\b)[a-z]{2}/i.test(document.cookie);

    writeGoogTransCookie(null);
    if (options.reloadOnEnglish && wasTranslated) {
      window.location.reload();
      return;
    }
    triggerComboChange('en');
    return;
  }

  writeGoogTransCookie(code);
  ensureGoogleTranslateScript();
  triggerComboChange(code);
}

export function reapplyGoogleTranslate() {
  if (typeof window === 'undefined') return;
  const saved = getSavedTranslateLang();
  if (saved === 'en') return;

  writeGoogTransCookie(saved);
  window.setTimeout(() => {
    triggerComboChange(saved);
  }, 120);
}

export function ensureGoogleTranslateScript() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  if (document.getElementById('google-translate-script')) return;

  if (!window.googleTranslateElementInit) {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,te,hi,ta,kn,ml',
            autoDisplay: false,
          },
          'google_translate_element'
        );
        const saved = getSavedTranslateLang();
        if (saved !== 'en') {
          window.setTimeout(() => triggerComboChange(saved), 150);
        }
      }
    };
  }

  const script = document.createElement('script');
  script.id = 'google-translate-script';
  script.src =
    'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.async = true;
  document.body.appendChild(script);
}

/**
 * Prevents React removeChild / insertBefore crashes when Google Website Translate
 * wraps text nodes inside <font> elements during route switches or accordion toggles.
 */
export function installReactGoogleTranslateGuard() {
  if (typeof window === 'undefined' || typeof Node === 'undefined') return;
  if (window.__ysTranslateGuardInstalled) return;
  window.__ysTranslateGuardInstalled = true;

  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child && child.parentNode !== this) {
      return child;
    }
    return originalRemoveChild.call(this, child) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    newNode: T,
    referenceNode: Node | null
  ): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return newNode;
    }
    return originalInsertBefore.call(this, newNode, referenceNode) as T;
  };
}
