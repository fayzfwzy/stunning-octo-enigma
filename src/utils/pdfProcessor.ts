import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { FigureBoundingBox, PageRenderData } from '../types/quiz';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export type PdfDocumentHandle = {
  pdf: pdfjsLib.PDFDocumentProxy;
  totalPages: number;
  close: () => Promise<void>;
};

export async function openPdfDocument(
  file: File
): Promise<PdfDocumentHandle> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({
    data: arrayBuffer,
  });
  const pdf = await loadingTask.promise;
  return {
    pdf,
    totalPages: pdf.numPages,
    close: () => loadingTask.destroy(),
  };
}

export async function renderSinglePdfPage(
  pdf: pdfjsLib.PDFDocumentProxy,
  pageNum: number
): Promise<PageRenderData> {
  const page = await pdf.getPage(pageNum);

  try {
    // 1.85x DPI keeps Arabic diacritics, math exponents, and geometric labels crisp while keeping payloads fast
    const scale = 1.85;
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);

    try {
      await page.render({
        canvas,
        viewport,
        background: '#ffffff',
      }).promise;
    } catch {
      const context = canvas.getContext('2d');
      if (!context) {
        throw new Error('تعذر تهيئة لوحة الرسم لقراءة صفحات PDF.');
      }
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      await page.render({
        canvasContext: context,
        viewport,
        canvas: null,
      }).promise;
    }

    const imageDataUrl = canvas.toDataURL('image/jpeg', 0.88);

    // Extract optional text layer to assist Arabic verbatim matching
    let extractedText = '';
    try {
      const textContent = await page.getTextContent();
      const strings = textContent.items
        .map((item) => ('str' in item ? item.str : ''))
        .filter(Boolean);
      extractedText = strings.join(' ').replace(/\s+/g, ' ').trim();
    } catch {
      extractedText = '';
    }

    return {
      pageNumber: pageNum,
      imageDataUrl,
      width: canvas.width,
      height: canvas.height,
      extractedText,
    };
  } finally {
    page.cleanup();
  }
}

export async function extractPdfPages(
  file: File,
  onProgress?: (current: number, total: number) => void
): Promise<PageRenderData[]> {
  const handle = await openPdfDocument(file);
  const pages: PageRenderData[] = [];
  try {
    for (let pageNum = 1; pageNum <= handle.totalPages; pageNum++) {
      onProgress?.(pageNum, handle.totalPages);
      pages.push(await renderSinglePdfPage(handle.pdf, pageNum));
    }
    return pages;
  } finally {
    await handle.close();
  }
}

export async function cropFigureFromPage(
  pageImageDataUrl: string,
  box: FigureBoundingBox
): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const clamp = (val: number, min: number, max: number) =>
        Math.max(min, Math.min(max, val));

      // Add slight safety margin around detected bounding box (10 units out of 1000)
      const ymin = clamp(box.ymin - 10, 0, 990);
      const xmin = clamp(box.xmin - 10, 0, 990);
      const ymax = clamp(box.ymax + 10, ymin + 15, 1000);
      const xmax = clamp(box.xmax + 10, xmin + 15, 1000);

      const sx = Math.floor((xmin / 1000) * img.naturalWidth);
      const sy = Math.floor((ymin / 1000) * img.naturalHeight);
      const sw = Math.max(40, Math.floor(((xmax - xmin) / 1000) * img.naturalWidth));
      const sh = Math.max(40, Math.floor(((ymax - ymin) / 1000) * img.naturalHeight));

      // Cap max width to 720px and use high-quality JPEG on white background so 48-question Code.gs stays compact for Apps Script
      const maxOutWidth = 720;
      const ratio = sw > maxOutWidth ? maxOutWidth / sw : 1;
      const outW = Math.round(sw * ratio);
      const outH = Math.round(sh * ratio);

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('تعذر إنشاء صورة الشكل المقصوص.'));
        return;
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, outW, outH);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

      resolve(canvas.toDataURL('image/jpeg', 0.88));
    };
    img.onerror = () => reject(new Error('تعذر تحميل صورة الصفحة لقص الشكل.'));
    img.src = pageImageDataUrl;
  });
}

function parseSvgIntrinsicDimensions(svgMarkup: string): { width: number; height: number } {
  const widthMatch = svgMarkup.match(/\bwidth\s*=\s*["'](\d+(?:\.\d+)?)(?:px)?["']/i);
  const heightMatch = svgMarkup.match(/\bheight\s*=\s*["'](\d+(?:\.\d+)?)(?:px)?["']/i);
  if (widthMatch && heightMatch) {
    const w = Number(widthMatch[1]);
    const h = Number(heightMatch[1]);
    if (Number.isFinite(w) && w > 0 && Number.isFinite(h) && h > 0) {
      return { width: w, height: h };
    }
  }
  const viewBoxMatch = svgMarkup.match(
    /\bviewBox\s*=\s*["']\s*[-\d.]+\s+[-\d.]+\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s*["']/i
  );
  if (viewBoxMatch) {
    const w = Number(viewBoxMatch[1]);
    const h = Number(viewBoxMatch[2]);
    if (Number.isFinite(w) && w > 0 && Number.isFinite(h) && h > 0) {
      return { width: w, height: h };
    }
  }
  return { width: 640, height: 360 };
}

export async function svgStringToPngDataUrl(
  svgMarkup: string,
  widthOrScale?: number,
  height?: number
): Promise<string> {
  let targetWidth: number;
  let targetHeight: number;

  if (
    typeof widthOrScale === 'number' &&
    typeof height === 'number' &&
    widthOrScale > 0 &&
    height > 0
  ) {
    targetWidth = Math.round(widthOrScale);
    targetHeight = Math.round(height);
  } else {
    const intrinsic = parseSvgIntrinsicDimensions(svgMarkup);
    const scale =
      typeof widthOrScale === 'number' && widthOrScale > 0 && widthOrScale <= 8
        ? widthOrScale
        : typeof widthOrScale === 'number' && widthOrScale > 8
          ? widthOrScale / intrinsic.width
          : 2;
    targetWidth = Math.max(120, Math.round(intrinsic.width * scale));
    targetHeight = Math.max(80, Math.round(intrinsic.height * scale));
  }

  return new Promise((resolve, reject) => {
    const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}
