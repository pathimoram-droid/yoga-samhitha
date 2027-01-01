import { LanguageCode } from '../data/i18n';
import {
  SupportedGlossaryLang,
  matchStructuredGlossaryPhrase,
  repairTranslatedText,
} from '../data/translations/yogaGlossary';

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
const NATIVE_SCRIPT_RE = /[\u0C00-\u0C7F\u0900-\u097F]/;

let glossaryObserver: MutationObserver | null = null;
let glossaryTimer: number | null = null;
let activeGlossaryLang: TranslateLangCode = 'en';
let isMutatingGlossary = false;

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
      // Clean up legacy removed languages (ta, kn, ml)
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

function shouldSkipElement(el: Element | null): boolean {
  if (!el) return true;
  const tag = el.tagName;
  if (
    tag === 'SCRIPT' ||
    tag === 'STYLE' ||
    tag === 'NOSCRIPT' ||
    tag === 'SVG' ||
    tag === 'PATH' ||
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    tag === 'OPTION'
  ) {
    return true;
  }
  return Boolean(el.closest('#google_translate_element, .goog-te-banner-frame, .goog-te-balloon-frame'));
}

function isPureLeafElement(el: Element): boolean {
  if (el.children.length > 0) return false;
  return true;
}

/**
 * Protects already-curated Telugu/Hindi text from being double-translated by Google Translate,
 * replaces exact glossary UI terms deterministically, and repairs known mistranslations in
 * dynamically translated nodes so future English additions always render accurately.
 */
export function runYogaTranslationGlossaryPass(targetCode: TranslateLangCode) {
  if (typeof document === 'undefined' || isMutatingGlossary) return;
  if (targetCode === 'en') return;

  const root = document.getElementById('root');
  if (!root) return;

  const lang: SupportedGlossaryLang = targetCode;
  isMutatingGlossary = true;

  try {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (shouldSkipElement(parent)) return NodeFilter.FILTER_REJECT;
        const val = node.nodeValue?.trim();
        if (!val) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const nodesToProcess: Text[] = [];
    let current = walker.nextNode();
    while (current) {
      nodesToProcess.push(current as Text);
      current = walker.nextNode();
    }

    for (const textNode of nodesToProcess) {
      const parent = textNode.parentElement;
      if (!parent) continue;

      const raw = textNode.nodeValue || '';
      const trimmed = raw.trim();
      if (!trimmed) continue;

      // 1. If a leaf element holds already-curated native Telugu/Hindi text (from React UI_STRINGS
      //    or curated dictionaries), shield it from Google Translate so Google never re-translates it
      //    as English (the exact root cause of "స్నానానికి ముందు", "6 జంటివాములు", "21 సంవత్సరాలు").
      const isGoogleFont = parent.tagName === 'FONT' || Boolean(parent.closest('font'));
      if (!isGoogleFont && NATIVE_SCRIPT_RE.test(trimmed)) {
        if (isPureLeafElement(parent) && !parent.classList.contains('notranslate')) {
          parent.classList.add('notranslate');
          parent.setAttribute('translate', 'no');
          parent.setAttribute('data-ys-native-guard', '1');
        }
        // Also ensure no bad phrase snuck into static native text
        const repairedStatic = repairTranslatedText(raw, lang);
        if (repairedStatic !== raw) {
          textNode.nodeValue = repairedStatic;
        }
        continue;
      }

      // 2. If this is an exact English glossary phrase on a leaf node not yet touched by Google,
      //    substitute our verified Telugu/Hindi term directly and lock it from machine mistranslation.
      if (!isGoogleFont && isPureLeafElement(parent)) {
        const exact = matchStructuredGlossaryPhrase(trimmed, lang);
        if (exact) {
          if (!parent.hasAttribute('data-ys-orig')) {
            parent.setAttribute('data-ys-orig', trimmed);
          }
          const leading = raw.match(/^\s*/)?.[0] || '';
          const trailing = raw.match(/\s*$/)?.[0] || '';
          textNode.nodeValue = `${leading}${exact}${trailing}`;
          parent.classList.add('notranslate');
          parent.setAttribute('translate', 'no');
          continue;
        }
      }

      // 3. For Google-translated nodes (<font> elements) or mixed translated text, run our
      //    post-translation Yoga & Sanskrit terminology repair dictionary on the fly.
      if (isGoogleFont || NATIVE_SCRIPT_RE.test(raw)) {
        const repaired = repairTranslatedText(raw, lang);
        if (repaired !== raw) {
          textNode.nodeValue = repaired;
        }
      }
    }
  } finally {
    isMutatingGlossary = false;
  }
}

function scheduleGlossaryPass() {
  if (activeGlossaryLang === 'en') return;
  if (glossaryTimer !== null) {
    window.clearTimeout(glossaryTimer);
  }
  glossaryTimer = window.setTimeout(() => {
    glossaryTimer = null;
    runYogaTranslationGlossaryPass(activeGlossaryLang);
  }, 80);
}

function startGlossaryObserver(targetCode: TranslateLangCode) {
  activeGlossaryLang = targetCode;
  if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') return;
  if (targetCode === 'en') {
    stopGlossaryObserver();
    return;
  }

  const root = document.getElementById('root');
  if (!root) return;

  if (!glossaryObserver) {
    glossaryObserver = new MutationObserver(() => {
      if (isMutatingGlossary) return;
      scheduleGlossaryPass();
    });
    glossaryObserver.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });
  }

  runYogaTranslationGlossaryPass(targetCode);
  window.setTimeout(() => runYogaTranslationGlossaryPass(targetCode), 400);
  window.setTimeout(() => runYogaTranslationGlossaryPass(targetCode), 1000);
  window.setTimeout(() => runYogaTranslationGlossaryPass(targetCode), 2000);
}

function stopGlossaryObserver() {
  if (glossaryObserver) {
    glossaryObserver.disconnect();
    glossaryObserver = null;
  }
  if (glossaryTimer !== null) {
    window.clearTimeout(glossaryTimer);
    glossaryTimer = null;
  }
}

function restoreGlossaryOriginals() {
  if (typeof document === 'undefined') return;
  isMutatingGlossary = true;
  try {
    document.querySelectorAll<HTMLElement>('[data-ys-orig]').forEach((el) => {
      const orig = el.getAttribute('data-ys-orig');
      if (orig !== null) {
        el.textContent = orig;
      }
      el.removeAttribute('data-ys-orig');
      el.classList.remove('notranslate');
      el.removeAttribute('translate');
    });
    document.querySelectorAll<HTMLElement>('[data-ys-native-guard]').forEach((el) => {
      el.classList.remove('notranslate');
      el.removeAttribute('translate');
      el.removeAttribute('data-ys-native-guard');
    });
  } finally {
    isMutatingGlossary = false;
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
    if (targetCode !== 'en') {
      scheduleGlossaryPass();
    }
  } else if (targetCode !== 'en') {
    const isTranslated =
      document.documentElement.classList.contains('translated-ltr') ||
      document.documentElement.classList.contains('translated-rtl');
    if (!isTranslated) {
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    scheduleGlossaryPass();
  }
}

export function applyGoogleTranslateLang(
  code: TranslateLangCode,
  options: { reloadOnEnglish?: boolean } = {}
) {
  if (typeof window === 'undefined') return;

  const safeCode: TranslateLangCode = SUPPORTED_CODES.has(code) ? code : 'en';

  try {
    window.localStorage.setItem(STORAGE_KEY, safeCode);
  } catch {
    // Ignore storage access errors
  }

  if (safeCode === 'en') {
    stopGlossaryObserver();
    activeGlossaryLang = 'en';
    restoreGlossaryOriginals();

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

  // First protect curated native UI strings and exact glossary entries BEFORE Google runs!
  startGlossaryObserver(safeCode);
  writeGoogTransCookie(safeCode);
  ensureGoogleTranslateScript();
  triggerComboChange(safeCode);
}

export function reapplyGoogleTranslate() {
  if (typeof window === 'undefined') return;
  const saved = getSavedTranslateLang();
  if (saved === 'en') return;

  startGlossaryObserver(saved);
  writeGoogTransCookie(saved);
  window.setTimeout(() => {
    triggerComboChange(saved);
    scheduleGlossaryPass();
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
            includedLanguages: 'en,te,hi',
            autoDisplay: false,
          },
          'google_translate_element'
        );
        const saved = getSavedTranslateLang();
        if (saved !== 'en') {
          startGlossaryObserver(saved);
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
