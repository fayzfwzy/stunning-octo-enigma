import React from 'react';
import { AlertCircle, CloudUpload, FileCheck2, X } from 'lucide-react';

export type WorkspaceActionType = 'upload_script' | 'create_form';

interface WorkspaceConfirmModalProps {
  actionType: WorkspaceActionType;
  quizTitle: string;
  questionCount: number;
  figureCount: number;
  userEmail: string;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const WorkspaceConfirmModal: React.FC<WorkspaceConfirmModalProps> = ({
  actionType,
  quizTitle,
  questionCount,
  figureCount,
  userEmail,
  isSubmitting,
  onConfirm,
  onCancel,
}) => {
  const isScript = actionType === 'upload_script';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="workspace-confirm-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1E3A8A]/10 text-[#1E3A8A]">
              {isScript ? (
                <CloudUpload className="h-5 w-5" />
              ) : (
                <FileCheck2 className="h-5 w-5" />
              )}
            </div>
            <div>
              <h3
                id="workspace-confirm-title"
                className="text-base font-bold text-slate-900"
              >
                {isScript
                  ? 'تأكيد رفع السكريبت مباشرة إلى حساب Google'
                  : 'تأكيد إنشاء الاختبار مباشرة في Google Forms'}
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                سيتم تنفيذ الإجراء على الحساب: <span className="font-semibold text-slate-700">{userEmail}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            aria-label="إغلاق"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-40"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-slate-700">
          <p className="leading-relaxed">
            {isScript
              ? 'سيقوم التطبيق برفع ملف سكريبت الاختبار الإلكتروني وإنشائه داخل مساحة Google Drive الخاصة بك لتتمكن من فتحه وتشغيله مباشرة.'
              : 'سيقوم التطبيق بإنشاء اختبار إلكتروني (Quiz) جديد مباشرة في Google Forms مع سؤال اسم الطالب الإجباري، والأشكال الهندسية، ومفاتيح الإجابة بالشرح التفصيلي.'}
          </p>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs space-y-2 tabular-nums">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">عنوان الاختبار:</span>
              <span className="font-bold text-slate-900">{quizTitle || 'اختبار إلكتروني'}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">عدد الأسئلة المشمولة:</span>
              <span className="font-bold text-slate-900">{questionCount} سؤال اختيار من متعدد</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-500">الأشكال المدمجة:</span>
              <span className="font-bold text-slate-900">{figureCount} شكل</span>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-600">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]" />
            <span>
              يُنفَّذ هذا الإجراء لمرة واحدة لإنشاء ملف جديد ولا يحذف أو يعدّل أياً من ملفاتك السابقة.
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-45"
          >
            إلغاء
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-55"
          >
            <CloudUpload className="h-4 w-4" />
            <span>
              {isSubmitting
                ? 'جارٍ التنفيذ...'
                : isScript
                  ? 'تأكيد رفع السكريبت مباشرة'
                  : 'تأكيد إنشاء الاختبار الآن'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
