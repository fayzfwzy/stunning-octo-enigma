import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Crop,
  Edit3,
  ImagePlus,
  RefreshCw,
  Sigma,
  Trash2,
} from 'lucide-react';
import type { ExtractedQuestion, FigureType } from '../types/quiz';
import {
  hasStructuredArabicMath,
  renderArabicQuestionAndChoicesPngDataUrl,
} from '../utils/arabicMath';
import { ArabicMathText } from './ArabicMathText';

interface QuestionCardProps {
  question: ExtractedQuestion;
  index: number;
  totalCount: number;
  hasSourcePage: boolean;
  isVerifying: boolean;
  onUpdate: (updated: ExtractedQuestion) => void;
  onDelete: (id: string) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onVerifyWithAi: (question: ExtractedQuestion) => void;
  onOpenCropModal: (question: ExtractedQuestion) => void;
}

const FIGURE_LABELS: Record<FigureType, string> = {
  geometry: 'رسم هندسي (أسفل السؤال قبل الخيارات)',
  graph: 'رسم بياني (أسفل السؤال قبل الخيارات)',
  table: 'جدول مصور (أسفل السؤال قبل الخيارات)',
  none: 'بدون شكل',
};

const ARABIC_CHOICE_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  index,
  totalCount,
  hasSourcePage,
  isVerifying,
  onUpdate,
  onDelete,
  onMove,
  onVerifyWithAi,
  onOpenCropModal,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const hasChoiceMath = question.choices.some((c) => hasStructuredArabicMath(c));
  const hasAnyMath = hasStructuredArabicMath(question.questionText) || hasChoiceMath;

  const autoMathPng = useMemo(() => {
    if (!hasAnyMath || typeof document === 'undefined') return '';
    return renderArabicQuestionAndChoicesPngDataUrl(
      question.questionText,
      question.choices,
      hasChoiceMath
    );
  }, [question.questionText, question.choices, hasAnyMath, hasChoiceMath]);

  const handleChoiceChange = (choiceIdx: number, value: string) => {
    const nextChoices = [...question.choices];
    nextChoices[choiceIdx] = value;
    onUpdate({ ...question, choices: nextChoices });
  };

  const handleManualImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdate({
          ...question,
          hasFigure: true,
          figureType: question.figureType === 'none' ? 'geometry' : question.figureType,
          figureDataUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 transition-colors">
      {/* Unboxed Metadata Bar & Order Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums">
          <span className="text-sm font-bold text-[#1E3A8A]">
            السؤال {question.questionNumber || index + 1}
          </span>
          <span aria-hidden="true">·</span>
          <span>الترتيب #{index + 1}</span>
          <span aria-hidden="true">·</span>
          <span>صفحة {question.pageNumber}</span>
          {question.hasFigure && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-slate-700">{FIGURE_LABELS[question.figureType]}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="text-emerald-700 inline-flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>محلول ({question.points} درجة)</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onMove(index, -1)}
            disabled={index === 0}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-35"
            title="تحريك لأعلى"
            aria-label="تحريك السؤال لأعلى"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onMove(index, 1)}
            disabled={index === totalCount - 1}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-35"
            title="تحريك لأسفل"
            aria-label="تحريك السؤال لأسفل"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isEditing
                ? 'border-[#1E3A8A] bg-[#1E3A8A]/5 text-[#1E3A8A]'
                : 'border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>{isEditing ? 'إنهاء التعديل' : 'تعديل النص'}</span>
          </button>
          <button
            type="button"
            onClick={() => onVerifyWithAi(question)}
            disabled={isVerifying}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isVerifying ? 'animate-spin' : ''}`} />
            <span>{isVerifying ? 'جارٍ التحقق...' : 'إعادة الحل والتحقق'}</span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(question.id)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-red-600 transition-colors hover:bg-red-50"
            title="حذف السؤال"
            aria-label="حذف السؤال"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 1. Question Text (Exact Verbatim Arabic with Arabic Math Typography) */}
      <div className="mt-5">
        {isEditing ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-xs font-semibold text-slate-600">
                نص السؤال (طبق الأصل — الأسس ^{'{٢}'} · الجذور جذر{'{...}'} · الكسور كسر{'{بسط}'}{'{مقام}'}):
              </label>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    onUpdate({
                      ...question,
                      questionText: `${question.questionText} س^{٢}`,
                    })
                  }
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  + أس عربي
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdate({
                      ...question,
                      questionText: `${question.questionText} جذر{١٦}`,
                    })
                  }
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  + جذر عربي
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdate({
                      ...question,
                      questionText: `${question.questionText} كسر{٣}{٤}`,
                    })
                  }
                  className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  + كسر بسط ومقام
                </button>
              </div>
            </div>
            <textarea
              value={question.questionText}
              onChange={(e) => onUpdate({ ...question, questionText: e.target.value })}
              rows={3}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base leading-relaxed text-slate-900 focus:border-[#1E3A8A] focus:outline-none"
            />
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-base font-semibold leading-loose text-slate-900">
              <span className="ml-2 text-xs font-medium text-slate-500">معاينة العرض:</span>
              <ArabicMathText text={question.questionText} />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <span>رقم السؤال:</span>
                <input
                  type="text"
                  value={question.questionNumber}
                  onChange={(e) => onUpdate({ ...question, questionNumber: e.target.value })}
                  className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs tabular-nums focus:border-[#1E3A8A] focus:outline-none"
                />
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                <span>الدرجة:</span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={question.points}
                  onChange={(e) =>
                    onUpdate({ ...question, points: Math.max(1, Number(e.target.value) || 1) })
                  }
                  className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs tabular-nums focus:border-[#1E3A8A] focus:outline-none"
                />
              </label>
            </div>
          </div>
        ) : (
          <p className="text-base font-semibold leading-loose text-slate-900 whitespace-pre-line">
            <ArabicMathText text={question.questionText} />
          </p>
        )}
      </div>

      {/* 2. Geometric / Graph Figure Placed BELOW Question & BEFORE Choices */}
      {question.hasFigure && question.figureDataUrl ? (
        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-600">
              {FIGURE_LABELS[question.figureType]}
            </span>
            <div className="flex items-center gap-2">
              {hasSourcePage && (
                <button
                  type="button"
                  onClick={() => onOpenCropModal(question)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  <Crop className="h-3.5 w-3.5" />
                  <span>تعديل قص الشكل</span>
                </button>
              )}
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0">
                <ImagePlus className="h-3.5 w-3.5" />
                <span>استبدال الصورة</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleManualImageUpload}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() =>
                  onUpdate({
                    ...question,
                    hasFigure: false,
                    figureType: 'none',
                    figureDataUrl: undefined,
                  })
                }
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-50 whitespace-nowrap shrink-0"
              >
                إزالة الشكل
              </button>
            </div>
          </div>
          <div className="flex justify-center rounded-lg bg-white p-3 border border-slate-200">
            <img
              src={question.figureDataUrl}
              alt={`شكل السؤال ${question.questionNumber}`}
              className="max-h-72 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      ) : (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {hasSourcePage && (
            <button
              type="button"
              onClick={() => onOpenCropModal(question)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#1E3A8A] transition-colors"
            >
              <Crop className="h-3.5 w-3.5" />
              <span>إرفاق شكل هندسي/بياني من الصفحة</span>
            </button>
          )}
          <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-[#1E3A8A] transition-colors">
            <ImagePlus className="h-3.5 w-3.5" />
            <span>رفع صورة شكل للسؤال</span>
            <input
              type="file"
              accept="image/*"
              onChange={handleManualImageUpload}
              className="hidden"
            />
          </label>
          {hasAnyMath && (
            <button
              type="button"
              onClick={() => {
                const png = renderArabicQuestionAndChoicesPngDataUrl(
                  question.questionText,
                  question.choices,
                  hasChoiceMath
                );
                if (png) {
                  onUpdate({
                    ...question,
                    hasFigure: true,
                    figureType: 'geometry',
                    figureDataUrl: png,
                  });
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline transition-colors"
            >
              <Sigma className="h-3.5 w-3.5" />
              <span>اعتماد صورة الصيغ المدمجة كشكل للسؤال</span>
            </button>
          )}
        </div>
      )}

      {/* Compact Cropped Math PNG Preview (Roots / Stacked Fractions / Arabic Exponents) Placed Before Choices */}
      {autoMathPng && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/80 p-3.5">
          <div className="mb-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Sigma className="h-3.5 w-3.5 text-[#1E3A8A]" />
              <span>صورة الجذور والكسور والأسس المدمجة (مقصوصة على قد المحتوى — قبل الخيارات في Google Forms)</span>
            </span>
          </div>
          <div className="flex justify-center rounded-lg border border-slate-200 bg-white p-2.5">
            <img
              src={autoMathPng}
              alt={`صيغة رياضية للسؤال ${question.questionNumber}`}
              className="max-h-56 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}

      {/* 3. Multiple Choice Options + Answer Key Selection */}
      <div className="mt-5 space-y-2.5">
        <div className="text-xs font-semibold text-slate-500">
          خيارات الاختيار من متعدد (انقر لتعيين الإجابة الصحيحة في مفتاح الإجابة):
        </div>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {question.choices.map((choice, cIdx) => {
            const isCorrect = cIdx === question.correctChoiceIndex;
            const letter = ARABIC_CHOICE_LETTERS[cIdx] ?? String(cIdx + 1);
            return (
              <div
                key={cIdx}
                className={`flex items-center gap-3 rounded-lg border px-4 py-2.5 transition-colors ${
                  isCorrect
                    ? 'border-emerald-600 bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onUpdate({ ...question, correctChoiceIndex: cIdx })}
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold transition-colors ${
                    isCorrect
                      ? 'bg-emerald-700 text-white'
                      : 'border border-slate-300 bg-slate-50 text-slate-700 hover:border-[#1E3A8A]'
                  }`}
                  aria-label={`تعيين الخيار ${letter} كإجابة صحيحة`}
                >
                  {letter}
                </button>
                {isEditing ? (
                  <input
                    type="text"
                    value={choice}
                    onChange={(e) => handleChoiceChange(cIdx, e.target.value)}
                    className="w-full rounded border border-slate-300 bg-white px-2.5 py-1 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => onUpdate({ ...question, correctChoiceIndex: cIdx })}
                    className="flex flex-1 items-center justify-between gap-2 text-right text-sm font-medium leading-loose text-slate-900"
                  >
                    <span>
                      <ArabicMathText text={choice} />
                    </span>
                    {isCorrect && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>الإجابة الصحيحة</span>
                      </span>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Answer Key Detailed Explanation */}
      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="mb-2 text-xs font-semibold text-slate-600">
          مفتاح الإجابة — الحل الصحيح مع الشرح بالتفصيل (يظهر للطالب في Google Forms):
        </div>
        {isEditing ? (
          <textarea
            value={question.detailedExplanation}
            onChange={(e) =>
              onUpdate({ ...question, detailedExplanation: e.target.value })
            }
            rows={4}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-800 focus:border-[#1E3A8A] focus:outline-none"
          />
        ) : (
          <div className="rounded-lg bg-slate-50 px-4 py-3 text-sm leading-loose text-slate-700 whitespace-pre-line border border-slate-200">
            <ArabicMathText text={question.detailedExplanation} />
          </div>
        )}
      </div>
    </article>
  );
};
