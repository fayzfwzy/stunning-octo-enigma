import React, { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  CloudUpload,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  Info,
  Loader2,
  LogOut,
  Presentation,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { QuizSettings } from '../types/quiz';
import { copyTextToClipboard } from '../utils/clipboard';
import type {
  FormCreateResult,
  ScriptUploadResult,
} from '../utils/googleWorkspaceApi';
import type { WorkspaceActionType } from './WorkspaceConfirmModal';

interface AppsScriptPanelProps {
  scriptCode: string;
  settings: QuizSettings;
  questionCount: number;
  figureCount: number;
  workspaceUser: User | null;
  workspaceToken: string | null;
  isSigningIn: boolean;
  authNotice: string | null;
  isUploading: boolean;
  isExportingPptx: boolean;
  copiedSignal?: { count: number; source: string } | null;
  pendingAction: WorkspaceActionType | null;
  uploadResult: ScriptUploadResult | null;
  formResult: FormCreateResult | null;
  workspaceError: string | null;
  onSignIn: () => Promise<string | null>;
  onSignOut: () => void;
  onRequestAction: (action: WorkspaceActionType) => void;
  onExportPowerPoint: () => void;
  onCopiedScript?: (sourceLabel: string) => void;
  onDismissWorkspaceError: () => void;
}

export const AppsScriptPanel: React.FC<AppsScriptPanelProps> = ({
  scriptCode,
  questionCount,
  figureCount,
  workspaceUser,
  workspaceToken,
  isSigningIn,
  authNotice,
  isUploading,
  isExportingPptx,
  copiedSignal,
  pendingAction,
  uploadResult,
  formResult,
  workspaceError,
  onSignIn,
  onSignOut,
  onRequestAction,
  onExportPowerPoint,
  onCopiedScript,
  onDismissWorkspaceError,
}) => {
  const [copied, setCopied] = useState(false);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);
  const [copySourceLabel, setCopySourceLabel] = useState<string>('');
  const [copyError, setCopyError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const lineCount = scriptCode.split('\n').length;
  const isConnected = Boolean(workspaceUser && workspaceToken);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerSuccessFeedback = (sourceLabel: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setCopyError(null);
    setCopySourceLabel(sourceLabel);
    setCopied(true);
    setShowSuccessBanner(true);

    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setShowSuccessBanner(false);
      timerRef.current = null;
    }, 5000);
  };

  useEffect(() => {
    if (copiedSignal && copiedSignal.count > 0) {
      triggerSuccessFeedback(copiedSignal.source);
    }
  }, [copiedSignal]);

  const handleCopy = async (sourceLabel = 'نسخ السكريبت كاملًا') => {
    if (questionCount === 0) return;

    const ok = await copyTextToClipboard(scriptCode);
    if (ok) {
      triggerSuccessFeedback(sourceLabel);
      onCopiedScript?.(sourceLabel);
    } else {
      setCopyError('تعذر النسخ التلقائي من المتصفح، يمكنك تحميل ملف Code.gs مباشرة.');
    }
  };

  const handleDismissNotification = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setShowSuccessBanner(false);
    setCopied(false);
  };

  const handleDownload = () => {
    const blob = new Blob([scriptCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'createElectronicQuiz.gs';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section id="apps-script" className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
              <Code2 className="h-4 w-4 text-[#1E3A8A]" />
              <span>Google Forms Quiz · Google Apps Script</span>
              <span aria-hidden="true">·</span>
              <span>{questionCount} سؤال اختيار من متعدد</span>
              <span aria-hidden="true">·</span>
              <span>{figureCount} شكل مدمج</span>
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-slate-900">
              النشر المباشر في Google Forms أو عبر Google Apps Script
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              يمكنك إنشاء الاختبار مباشرة في حسابك على Google Forms بضغطة واحدة، أو رفع ملف السكريبت إلى Google Drive، أو نسخه لتشغيله يدوياً في script.google.com.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onExportPowerPoint}
              disabled={questionCount === 0 || isExportingPptx}
              className="inline-flex items-center gap-2 rounded-lg border border-amber-700/30 bg-amber-50 px-3.5 py-2 text-sm font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              {isExportingPptx ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Presentation className="h-4 w-4" />
              )}
              <span>{isExportingPptx ? 'جارٍ التصدير...' : 'تصدير PowerPoint (.pptx)'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={questionCount === 0}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" />
              <span>تحميل Code.gs</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy('شريط السكريبت')}
              disabled={questionCount === 0}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-45 whitespace-nowrap shrink-0 ${
                copied
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-[#1E3A8A]/30 bg-[#1E3A8A]/5 text-[#1E3A8A] hover:bg-[#1E3A8A]/10'
              }`}
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'تم النسخ بنجاح' : 'نسخ السكريبت مباشرة'}</span>
            </button>
            <button
              type="button"
              onClick={() => onRequestAction('create_form')}
              disabled={questionCount === 0 || isUploading || isSigningIn}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              {isUploading && pendingAction === 'create_form' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileCheck2 className="h-4 w-4" />
              )}
              <span>إنشاء الاختبار مباشرة في Google Forms</span>
            </button>
          </div>
        </div>

        {questionCount === 0 && (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-[#1E3A8A]" />
            <span>
              لتفعيل زر <strong>«إنشاء الاختبار مباشرة في Google Forms»</strong>، قم أولاً برفع ملف PDF أو الضغط على <strong>«تحليل الملف المرفق: اختبار 6»</strong> أو <strong>«معاينة نموذج رياضيات تجريبي»</strong> في أعلى الصفحة.
            </span>
          </div>
        )}

        {/* Google Workspace Direct Upload & Forms Publishing Card */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50/80 p-5">
          {!isConnected ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-xl">
                  <h3 className="text-sm font-bold text-slate-900">
                    ربط حساب Google للرفع والنشر المباشر
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    سجّل الدخول بحسابك في Google لإنشاء الاختبار مباشرة داخل Google Forms (بإذن منك) دون الحاجة لتشغيل السكريبت يدوياً، أو لرفع ملف السكريبت إلى Google Drive.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={typeof window !== 'undefined' ? window.location.href : '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                  >
                    <span>فتح في تبويب مستقل</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {/* Official-style Sign in with Google Button */}
                  <button
                    type="button"
                    onClick={onSignIn}
                    disabled={isSigningIn}
                    dir="ltr"
                    className="inline-flex items-center gap-3 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 shadow-xs transition-colors hover:bg-slate-50 disabled:opacity-55 whitespace-nowrap shrink-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      className="h-5 w-5 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                    </svg>
                    <span>
                      {isSigningIn ? 'Signing in...' : 'Sign in with Google'}
                    </span>
                  </button>
                </div>
              </div>

              {authNotice && (
                <div
                  role="alert"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <span className="leading-relaxed font-medium">{authNotice}</span>
                  </div>
                  <a
                    href={typeof window !== 'undefined' ? window.location.href : '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0"
                  >
                    <span>فتح التطبيق في تبويب مستقل لتسجيل الدخول</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    {(workspaceUser?.displayName?.[0] || workspaceUser?.email?.[0] || 'G').toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      متصل بحساب Google: {workspaceUser?.displayName || workspaceUser?.email}
                    </div>
                    <div className="text-xs text-slate-500">
                      {workspaceUser?.email} · جاهز لإنشاء الاختبار في Google Forms أو رفع السكريبت إلى Drive
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>تسجيل الخروج</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="flex flex-col justify-between rounded-lg border border-[#1E3A8A]/20 bg-white p-4">
                  <div>
                    <div className="text-xs font-bold text-[#1E3A8A]">
                      الخيار ١ (الأسرع): إنشاء الاختبار مباشرة في Google Forms
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      يُنشئ نموذج Google Forms Quiz بالكامل فوراً في حسابك بالأسئلة والأشكال ومفتاح الإجابة والشرح دون فتح محرر السكريبت.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestAction('create_form')}
                    disabled={questionCount === 0 || isUploading}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-45"
                  >
                    {isUploading && pendingAction === 'create_form' ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <FileCheck2 className="h-4 w-4" />
                    )}
                    <span>إنشاء الاختبار مباشرة في Google Forms</span>
                  </button>
                </div>

                <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4">
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      الخيار ٢: رفع السكريبت إلى Google Drive
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      يرفع كود <span className="font-mono">Code.gs</span> إلى حسابك في Google Drive (ثم تفتحه في script.google.com وتضغط Run لبناء النموذج).
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRequestAction('upload_script')}
                    disabled={questionCount === 0 || isUploading}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#1E3A8A] bg-white px-4 py-2 text-sm font-semibold text-[#1E3A8A] transition-colors hover:bg-[#1E3A8A]/5 disabled:opacity-45"
                  >
                    {isUploading && pendingAction === 'upload_script' ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <CloudUpload className="h-4 w-4" />
                    )}
                    <span>رفع السكريبت مباشرة إلى Google Drive</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Direct Upload Success Results */}
          {uploadResult && (
            <div
              role="status"
              className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-emerald-950"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                <div>
                  <div className="text-sm font-bold text-emerald-900">
                    {uploadResult.mode === 'apps_script_project'
                      ? 'تم رفع وإنشاء مشروع Google Apps Script في حسابك!'
                      : 'تم رفع ملف السكريبت (.gs) إلى Google Drive بنجاح!'}
                  </div>
                  <p className="mt-0.5 text-xs text-emerald-800">
                    اسم الملف: <span className="font-semibold">{uploadResult.fileName}</span> —{' '}
                    {uploadResult.mode === 'apps_script_project'
                      ? 'افتح المحرر واضغط Run لإنشاء النموذج، أو استخدم زر «إنشاء الاختبار مباشرة في Google Forms» أعلاه.'
                      : 'تم حفظ الملف في Google Drive. لإنشاء النموذج تلقائياً بدون خطوات يدوية، اضغط «إنشاء الاختبار مباشرة في Google Forms».'}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {uploadResult.scriptEditUrl && (
                  <a
                    href={uploadResult.scriptEditUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                  >
                    <span>فتح محرر السكريبت وتشغيله</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={uploadResult.driveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0"
                >
                  <span>فتح في Google Drive</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}

          {formResult && (() => {
            const noImagesEmbedded =
              formResult.uploadedFigureCount === 0 && formResult.expectedFigureCount > 0;
            const partialImagesEmbedded =
              formResult.figuresFallbackSkipped &&
              formResult.uploadedFigureCount > 0 &&
              formResult.expectedFigureCount > 0;

            return (
              <div className="mt-4 space-y-2.5">
                {noImagesEmbedded ? (
                  <div
                    role="alert"
                    className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-4 text-amber-950"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
                        <div>
                          <div className="text-sm font-bold text-amber-950">
                            تم إنشاء الأسئلة النصية في Google Forms، لكن لم تظهر الصور والكسور (0 من {formResult.expectedFigureCount})
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-amber-900">
                            رفضت خوادم Google Forms جلب روابط الصور تلقائياً من Google Drive ({formResult.imageWarning || 'سياسة الوصول للروابط'}). لتضمين جميع الرسومات والكسور (بسط/مقام) مباشرة داخل النموذج بشكل مضمون 100%، استخدم رفع السكريبت أو نسخه أدناه.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={formResult.editUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0"
                        >
                          <span>معاينة النموذج الحالي</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={formResult.responderUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0"
                        >
                          <span>رابط الطلاب</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-amber-200/80 pt-3">
                      <button
                        type="button"
                        onClick={() => onRequestAction('upload_script')}
                        disabled={isUploading}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-50 whitespace-nowrap shrink-0"
                      >
                        <CloudUpload className="h-3.5 w-3.5" />
                        <span>رفع السكريبت بالصور إلى Google Drive</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy('تنبيه الصور')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3.5 py-2 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>نسخ السكريبت بالصور</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    role="status"
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-emerald-950"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                      <div>
                        <div className="text-sm font-bold text-emerald-900">
                          تم إنشاء الاختبار الإلكتروني مباشرة في Google Forms!
                        </div>
                        <p className="mt-0.5 text-xs text-emerald-800 tabular-nums">
                          شمل {questionCount} سؤال مع مفتاح الإجابة والشرح التفصيلي ({formResult.uploadedFigureCount} من {formResult.expectedFigureCount} شكل وصورة كسور مدمجة).
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={formResult.editUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                      >
                        <span>فتح الاختبار للمعلم (تعديل)</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={formResult.responderUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0"
                      >
                        <span>رابط مشاركة الطلاب</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}

                {partialImagesEmbedded && (
                  <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-950"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                      <div>
                        <span className="font-bold">تنبيه بشأن بعض الصور: </span>
                        <span>
                          تم تضمين {formResult.uploadedFigureCount} صورة بنجاح وتعذر جلب {formResult.expectedFigureCount - formResult.uploadedFigureCount} صورة تلقائياً ({formResult.imageWarning || 'سياسة مشاركة الملفات'}). يمكنك تشغيل السكريبت لتضمين جميع الصور بلا استثناء.
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onRequestAction('upload_script')}
                        disabled={isUploading}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-3 py-1.5 font-semibold text-white transition-colors hover:bg-[#172554] whitespace-nowrap shrink-0"
                      >
                        <CloudUpload className="h-3.5 w-3.5" />
                        <span>رفع السكريبت إلى Drive</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy('تنبيه الصور')}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap shrink-0"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        <span>نسخ السكريبت</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {workspaceError && (
            <div
              role="alert"
              className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-900"
            >
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{workspaceError}</span>
              </div>
              <button
                type="button"
                onClick={onDismissWorkspaceError}
                className="font-semibold underline whitespace-nowrap shrink-0"
              >
                إغلاق
              </button>
            </div>
          )}
        </div>

        {/* Styled Inline Success Notification Banner for Copy */}
        <AnimatePresence>
          {showSuccessBanner && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-emerald-950"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-emerald-900">
                    تم نسخ سكريبت Google Apps Script بنجاح إلى الحافظة
                  </div>
                  <p className="mt-0.5 text-xs text-emerald-800 tabular-nums">
                    المحتوى المنسوخ جاهز ({questionCount} سؤال · {figureCount} شكل · {lineCount} سطر). افتح محرر Google ثم الصقه مباشرة وشغّل الدالة{' '}
                    <span className="font-mono font-semibold">createElectronicQuiz</span>.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="https://script.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0"
                >
                  <span>فتح script.google.com</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleDismissNotification}
                  aria-label="إغلاق إشعار النجاح"
                  className="rounded-lg p-1.5 text-emerald-700 transition-colors hover:bg-emerald-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {copyError && (
          <div
            role="alert"
            className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900"
          >
            <span>{copyError}</span>
            <button
              type="button"
              onClick={() => setCopyError(null)}
              className="font-semibold underline whitespace-nowrap shrink-0"
            >
              إغلاق
            </button>
          </div>
        )}

        {/* Step-by-step execution instructions */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="text-xs font-bold text-[#1E3A8A]">الخطوة ١: فتح محرر Google</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              انتقل إلى{' '}
              <a
                href="https://script.google.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] underline"
              >
                <span>script.google.com</span>
                <ExternalLink className="h-3 w-3" />
              </a>{' '}
              واختر مشروع جديد (New project).
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="text-xs font-bold text-[#1E3A8A]">الخطوة ٢: لصق وحفظ الكود</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              احذف المحتوى الافتراضي، الصق السكريبت المنسوخ بالكامل، ثم اضغط حفظ (Ctrl+S).
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="text-xs font-bold text-[#1E3A8A]">الخطوة ٣: تشغيل الدالة</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              اختر الدالة <span className="font-mono text-[11px] font-semibold">createElectronicQuiz</span> واضغط Run ووافق على صلاحيات النماذج.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="text-xs font-bold text-[#1E3A8A]">الخطوة ٤: استلام رابط الاختبار</div>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              ستظهر روابط التعديل والمشاركة للطلاب مباشرة في سجل التنفيذ (Execution log).
            </p>
          </div>
        </div>

        {/* Monospace Script Viewer with Direct Copy Toolbar Button */}
        <div className="mt-5 overflow-hidden rounded-lg border border-slate-800 bg-[#0F172A]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/80 px-4 py-2.5 text-xs text-slate-300">
            <div className="flex items-center gap-3 font-mono" dir="ltr">
              <span className="font-semibold text-slate-100">Code.gs</span>
              <span className="text-slate-500">·</span>
              <span>createElectronicQuiz()</span>
              <span className="text-slate-500">·</span>
              <span className="tabular-nums text-slate-400">{lineCount} lines</span>
            </div>

            <button
              type="button"
              onClick={() => handleCopy('نافذة الكود')}
              disabled={questionCount === 0}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-45 whitespace-nowrap shrink-0 ${
                copied
                  ? 'border-emerald-500/40 bg-emerald-600/20 text-emerald-300'
                  : 'border-slate-700 bg-slate-800 text-slate-100 hover:bg-slate-700'
              }`}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'تم النسخ!' : 'نسخ مباشر'}</span>
            </button>
          </div>

          <pre className="max-h-[460px] overflow-auto p-4 text-xs leading-6 text-slate-100 font-mono" dir="ltr">
            <code>{scriptCode}</code>
          </pre>
        </div>
      </section>

      {/* Floating Styled Success Toast Notification */}
      <AnimatePresence>
        {showSuccessBanner && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 left-5 z-50 w-[min(92vw,380px)] rounded-xl border border-emerald-200 bg-white p-4 shadow-lg"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    تم النسخ بنجاح
                  </h3>
                  <button
                    type="button"
                    onClick={handleDismissNotification}
                    aria-label="إغلاق الإشعار"
                    className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 tabular-nums">
                  تم نسخ سكريبت Google Apps Script ({questionCount} سؤال) من {copySourceLabel} وهو جاهز للصق في{' '}
                  <a
                    href="https://script.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#1E3A8A] underline"
                  >
                    script.google.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
