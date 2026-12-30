import { useCallback, useEffect, useRef, useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const PROTECTION_MESSAGE =
  'Content is protected © Yoga Samhitha (yoga.wantiva.in). For reading & learning only.';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  if (tag === 'input' || tag === 'textarea') return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest('input, textarea, [contenteditable="true"]'));
}

export function ContentProtectionShield() {
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const printBlurTimerRef = useRef<number | null>(null);

  const showToast = useCallback(() => {
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  const setBlurActive = useCallback((active: boolean) => {
    if (active) {
      document.body.setAttribute('data-shield-blur', 'true');
    } else {
      document.body.removeAttribute('data-shield-blur');
    }
  }, []);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      showToast();
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      showToast();
    };

    const handleSelectStart = (e: Event) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const hasMod = e.ctrlKey || e.metaKey;
      const editable = isEditableTarget(e.target);

      // PrintScreen screenshot deterrent
      if (e.key === 'PrintScreen') {
        setBlurActive(true);
        showToast();
        if (printBlurTimerRef.current !== null) {
          window.clearTimeout(printBlurTimerRef.current);
        }
        printBlurTimerRef.current = window.setTimeout(() => {
          if (!document.hidden && document.hasFocus()) {
            setBlurActive(false);
          }
          printBlurTimerRef.current = null;
        }, 2500);
        return;
      }

      // F12 DevTools
      if (e.key === 'F12') {
        e.preventDefault();
        showToast();
        return;
      }

      // Ctrl/Cmd + Shift + I / J / C (DevTools shortcuts)
      if (hasMod && e.shiftKey && key === 'i') {
        e.preventDefault();
        showToast();
        return;
      }

      // Ctrl/Cmd + S (Save Page), P (Print/PDF), U (View Source)
      if (hasMod && !e.shiftKey && (key === 's' || key === 'p' || key === 'u')) {
        e.preventDefault();
        showToast();
        return;
      }

      // Ctrl/Cmd + C (Copy), X (Cut) outside editable inputs
      if (hasMod && !e.shiftKey && !editable && (key === 'c' || key === 'x')) {
        e.preventDefault();
        showToast();
      }
    };

    const handleWindowBlur = () => {
      setBlurActive(true);
    };

    const handleWindowFocus = () => {
      if (!document.hidden) {
        setBlurActive(false);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setBlurActive(true);
      } else if (document.hasFocus()) {
        setBlurActive(false);
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.body.removeAttribute('data-shield-blur');
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (printBlurTimerRef.current !== null) {
        window.clearTimeout(printBlurTimerRef.current);
      }
    };
  }, [setBlurActive, showToast]);

  return (
    <>
      <div className="ys-watermark-overlay notranslate" aria-hidden="true" />

      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="notranslate fixed bottom-5 left-1/2 -translate-x-1/2 z-[100] max-w-[92vw] sm:max-w-lg px-4 py-3 rounded-md bg-[#14452F] text-[#FAF8F2] border border-[#D4AF37] shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-medium"
        >
          <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
          <span>{PROTECTION_MESSAGE}</span>
        </div>
      )}
    </>
  );
}
