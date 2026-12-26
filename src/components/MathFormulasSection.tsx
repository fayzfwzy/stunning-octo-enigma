import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { MATH_FORMULA_EXAMPLES } from '../data/sampleQuiz';
import { formatArabicMathForPlainText } from '../utils/arabicMath';
import { ArabicMathText } from './ArabicMathText';

export const MathFormulasSection: React.FC = () => {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopyFormula = async (formula: string, idx: number) => {
    const plainText = formatArabicMathForPlainText(formula);
    try {
      await navigator.clipboard.writeText(plainText);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = plainText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    }
  };

  return (
    <section id="math-examples" className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="border-b border-slate-100 pb-4">
        <div className="text-xs font-medium text-slate-500">
          دليل التنسيق الرياضي العربي الأصيل
        </div>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          أمثلة الصيغ الرياضية: الأسس العربية والجذور من اليمين لليسار والكسور بسط ومقام
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          تُعرض الأسس بأرقام وحروف عربية صريحة، وتُكتب الجذور العربية من اليمين لليسار، وتُنسق الكسور رأسياً على صورة بسط ومقام (رقم فوق ورقم تحت).
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {MATH_FORMULA_EXAMPLES.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3A8A]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-slate-700">{item.title}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyFormula(item.formula, idx)}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  {copiedIdx === idx ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" />
                      <span className="text-emerald-700">نُسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>نسخ</span>
                    </>
                  )}
                </button>
              </div>
              <div className="mt-3 flex min-h-[64px] items-center rounded-md border border-slate-200 bg-white px-4 py-3 text-lg font-semibold leading-loose text-slate-900">
                <ArabicMathText text={item.formula} />
              </div>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
