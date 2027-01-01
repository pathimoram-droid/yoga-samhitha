import { LanguageCode } from '../data/i18n';

export type TranslateLangCode = 'en' | 'te' | 'hi';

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
];

const STORAGE_KEY = 'ys_translate_lang';
const SUPPORTED_CODES = new Set<TranslateLangCode>(['en', 'te', 'hi']);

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
    const saved = window.localStorage.getItem(STORAGE_KEY) as string | null;
    if (saved && SUPPORTED_CODES.has(saved as TranslateLangCode)) {
      return saved as TranslateLangCode;
    }
    if (saved && !SUPPORTED_CODES.has(saved as TranslateLangCode)) {
      window.localStorage.setItem(STORAGE_KEY, 'en');
      writeGoogTransCookie(null);
      return 'en';
    }
    const match = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([a-z]{2})/i);
    const fromCookie = match?.[1]?.toLowerCase();
    if (fromCookie && SUPPORTED_CODES.has(fromCookie as TranslateLangCode)) {
      return fromCookie as TranslateLangCode;
    }
    if (fromCookie && !SUPPORTED_CODES.has(fromCookie as TranslateLangCode)) {
      writeGoogTransCookie(null);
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

let comboTimer: number | null = null;

function cancelPendingCombo() {
  if (comboTimer !== null) {
    window.clearTimeout(comboTimer);
    comboTimer = null;
  }
}

function triggerComboChange(targetCode: TranslateLangCode, attempt = 0) {
  if (typeof document === 'undefined') return;
  const select = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
  if (!select) {
    if (attempt < 25) {
      comboTimer = window.setTimeout(() => triggerComboChange(targetCode, attempt + 1), 200);
    }
    return;
  }

  comboTimer = null;
  const desiredValue = targetCode === 'en' ? '' : targetCode;
  if (select.value !== desiredValue) {
    select.value = desiredValue;
    select.dispatchEvent(new Event('change', { bubbles: true }));
    return;
  }

  if (targetCode !== 'en') {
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
  cancelPendingCombo();

  const safeCode: TranslateLangCode = SUPPORTED_CODES.has(code) ? code : 'en';

  try {
    window.localStorage.setItem(STORAGE_KEY, safeCode);
  } catch {
    // Ignore storage access errors
  }

  if (safeCode === 'en') {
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

  writeGoogTransCookie(safeCode);
  ensureGoogleTranslateScript();
  triggerComboChange(safeCode);
}

export function reapplyGoogleTranslate() {
  if (typeof window === 'undefined') return;
  const saved = getSavedTranslateLang();
  if (saved === 'en') return;

  cancelPendingCombo();
  writeGoogTransCookie(saved);
  comboTimer = window.setTimeout(() => {
    triggerComboChange(saved);
  }, 150);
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
            includedLanguages: 'en,te,hi',
            autoDisplay: false,
          },
          'google_translate_element'
        );
        const saved = getSavedTranslateLang();
        if (saved !== 'en') {
          comboTimer = window.setTimeout(() => triggerComboChange(saved), 200);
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
 * wraps text nodes inside <font> elements during route switches or dropdown toggles.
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
