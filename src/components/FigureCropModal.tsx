import React, { useRef, useState } from 'react';
import { Check, Crop, X } from 'lucide-react';
import type { FigureBoundingBox } from '../types/quiz';
import { cropFigureFromPage } from '../utils/pdfProcessor';

interface FigureCropModalProps {
  pageImageDataUrl: string;
  initialBox?: FigureBoundingBox;
  questionNumber: string;
  onConfirm: (newBox: FigureBoundingBox, croppedDataUrl: string) => void;
  onClose: () => void;
}

export const FigureCropModal: React.FC<FigureCropModalProps> = ({
  pageImageDataUrl,
  initialBox,
  questionNumber,
  onConfirm,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<FigureBoundingBox>(
    initialBox ?? { ymin: 180, xmin: 180, ymax: 520, xmax: 820 }
  );
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [saving, setSaving] = useState(false);

  const getNormalizedPoint = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return { x: 0, y: 0 };
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(1000, Math.round(((clientX - rect.left) / rect.width) * 1000)));
    const y = Math.max(0, Math.min(1000, Math.round(((clientY - rect.top) / rect.height) * 1000)));
    return { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getNormalizedPoint(e.clientX, e.clientY);
    setDragStart(pt);
    setBox({ ymin: pt.y, xmin: pt.x, ymax: pt.y + 10, xmax: pt.x + 10 });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStart) return;
    const pt = getNormalizedPoint(e.clientX, e.clientY);
    setBox({
      ymin: Math.min(dragStart.y, pt.y),
      xmin: Math.min(dragStart.x, pt.x),
      ymax: Math.max(dragStart.y, pt.y),
      xmax: Math.max(dragStart.x, pt.x),
    });
  };

  const handlePointerUp = () => {
    setDragStart(null);
  };

  const handleApply = async () => {
    setSaving(true);
    try {
      const cropped = await cropFigureFromPage(pageImageDataUrl, box);
      onConfirm(box, cropped);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`تعديل قص الشكل للسؤال ${questionNumber}`}
    >
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              تحديد وقص الشكل — السؤال {questionNumber}
            </h3>
            <p className="mt-0.5 text-sm text-slate-500">
              اسحب المؤشر على صورة الصفحة لتحديد الشكل الهندسي أو الرسم البياني بدقة.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            aria-label="إغلاق"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto bg-slate-100 p-6">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className="relative mx-auto w-full max-w-2xl cursor-crosshair select-none overflow-hidden rounded-lg border border-slate-300 bg-white"
            dir="ltr"
          >
            <img
              src={pageImageDataUrl}
              alt={`صفحة السؤال ${questionNumber}`}
              className="block h-auto w-full pointer-events-none"
              draggable={false}
              referrerPolicy="no-referrer"
            />
            <div
              className="pointer-events-none absolute border-2 border-[#1E3A8A] bg-[#1E3A8A]/15"
              style={{
                top: `${box.ymin / 10}%`,
                left: `${box.xmin / 10}%`,
                height: `${Math.max(1, (box.ymax - box.ymin) / 10)}%`,
                width: `${Math.max(1, (box.xmax - box.xmin) / 10)}%`,
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
            <Crop className="h-4 w-4 text-slate-400" />
            <span>
              الإحداثيات: ({box.xmin}, {box.ymin}) — ({box.xmax}, {box.ymax})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              إلغاء
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={handleApply}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-60 whitespace-nowrap shrink-0"
            >
              <Check className="h-4 w-4" />
              <span>{saving ? 'جارٍ الحفظ...' : 'اعتماد القص'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
