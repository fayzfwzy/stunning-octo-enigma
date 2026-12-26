import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  MonitorSmartphone,
  Share,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } =
    usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowGuide(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const appUrl = typeof window !== 'undefined' ? window.location.origin + '/' : '/';

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowGuide(true);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(appUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = appUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const modal = showGuide
    ? createPortal(
        <div
          dir="rtl"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-guide-title"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A]">
                  <MonitorSmartphone className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="pwa-guide-title"
                    className="font-display text-base font-bold text-slate-900"
                  >
                    {isIOS
                      ? 'تثبيت التطبيق على الآيفون والآيباد'
                      : 'تثبيت التطبيق على جهازك'}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    يعمل كتطبيق مستقل على الهاتف والكمبيوتر
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                aria-label="إغلاق"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isInIframe && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                لا يسمح المتصفح بتثبيت التطبيق مباشرةً من داخل نافذة المعاينة.
                افتح الرابط في تبويب مستقل أولًا ثم ثبّته.
              </div>
            )}

            {isInIframe && (
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={appUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#172554]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>فتح في تبويب مستقل</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600" />
                      <span className="text-emerald-700">تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>نسخ الرابط</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {isIOS ? (
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    ١
                  </span>
                  <span>
                    افتح التطبيق من متصفح <strong>Safari</strong> ثم اضغط على
                    أيقونة <strong>المشاركة</strong>{' '}
                    <Share className="inline h-4 w-4 align-text-bottom text-[#1E3A8A]" />{' '}
                    في أسفل الشاشة.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    ٢
                  </span>
                  <span>
                    مرّر للأسفل واختر{' '}
                    <strong>
                      إضافة إلى الشاشة الرئيسية (Add to Home Screen)
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    ٣
                  </span>
                  <span>
                    اضغط <strong>إضافة (Add)</strong> ليظهر التطبيق على شاشتك
                    الرئيسية.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-5 space-y-3 text-sm leading-relaxed text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    ١
                  </span>
                  <span>
                    افتح التطبيق في متصفح <strong>Chrome</strong> أو{' '}
                    <strong>Edge</strong> في علامة تبويب مستقلة.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    ٢
                  </span>
                  <span>
                    اضغط على أيقونة <strong>تثبيت التطبيق</strong> في شريط
                    العنوان أو افتح قائمة المتصفح (⋮).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    ٣
                  </span>
                  <span>
                    اختر <strong>تثبيت التطبيق (Install app)</strong> أو{' '}
                    <strong>الإضافة إلى الشاشة الرئيسية</strong>.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full rounded-lg border border-slate-200 bg-slate-100 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-200"
            >
              إغلاق
            </button>
          </div>
        </div>,
        document.body
      )
    : null;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
          isInstallable
            ? 'border-[#1E3A8A]/40 bg-[#EFF6FF] text-[#1E3A8A] hover:bg-[#DBEAFE]'
            : 'border-slate-300 bg-white text-slate-700 hover:border-[#1E3A8A] hover:bg-slate-50 hover:text-[#1E3A8A]'
        }`}
        title="تثبيت التطبيق على جهازك"
      >
        <Download className="h-4 w-4" />
        <span>تحميل التطبيق</span>
      </button>

      {modal}
    </>
  );
};
