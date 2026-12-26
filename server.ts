import express from 'express';
import type { Request, Response } from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(timeoutMs = 30000): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error(
      'مفتاح GEMINI_API_KEY غير مضبوط في إعدادات البيئة (Settings > Secrets).'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: timeoutMs,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';
let primaryQuotaExhaustedUntil = 0;

function isDailyQuotaError(err: unknown): boolean {
  const message =
    err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  return (
    message.includes('generate_content_free_tier_requests') ||
    message.includes('generaterequestsperday') ||
    (message.includes('429') && message.includes('per day')) ||
    (message.includes('resource_exhausted') && message.includes('quota'))
  );
}

function isRetryableError(err: unknown): boolean {
  if (isDailyQuotaError(err)) return false;
  const message =
    err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
  return (
    message.includes('429') ||
    message.includes('500') ||
    message.includes('502') ||
    message.includes('503') ||
    message.includes('504') ||
    message.includes('unavailable') ||
    message.includes('timeout') ||
    message.includes('network') ||
    message.includes('fetch failed') ||
    message.includes('econnreset')
  );
}

async function withRetry<T>(
  operation: () => Promise<T>,
  maxRetries = 3,
  baseDelayMs = 1200
): Promise<{ result: T; attempts: number }> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const result = await operation();
      return { result, attempts: attempt };
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries && isRetryableError(err)) {
        const delay = baseDelayMs * Math.pow(2, attempt - 1) + Math.floor(Math.random() * 350);
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

async function runWithModelFallback<T>(
  runner: (ai: GoogleGenAI, model: string, thinkingLevel: ThinkingLevel) => Promise<T>,
  primaryThinking: ThinkingLevel = ThinkingLevel.MEDIUM,
  fallbackThinking: ThinkingLevel = ThinkingLevel.MEDIUM
): Promise<{ result: T; attempts: number; modelUsed: string }> {
  const primaryAvailable = Date.now() >= primaryQuotaExhaustedUntil;

  if (primaryAvailable) {
    try {
      const primaryAi = getAiClient(18000);
      const result = await runner(primaryAi, PRIMARY_MODEL, primaryThinking);
      return { result, attempts: 1, modelUsed: PRIMARY_MODEL };
    } catch (err) {
      const msg = err instanceof Error ? err.message.toLowerCase() : String(err).toLowerCase();
      if (
        isDailyQuotaError(err) ||
        isRetryableError(err) ||
        msg.includes('429') ||
        msg.includes('504') ||
        msg.includes('deadline') ||
        msg.includes('abort') ||
        msg.includes('resource_exhausted')
      ) {
        // Cache primary unavailability for 10 minutes so subsequent PDF batches skip directly to fast fallback
        primaryQuotaExhaustedUntil = Date.now() + 10 * 60 * 1000;
        console.warn(
          `[Gemini] ${PRIMARY_MODEL} unavailable/timed out, switching to ${FALLBACK_MODEL}:`,
          msg.slice(0, 140)
        );
      } else {
        throw err;
      }
    }
  }

  const fallbackAi = getAiClient(45000);
  const { result, attempts } = await withRetry(
    () => runner(fallbackAi, FALLBACK_MODEL, fallbackThinking),
    3,
    1000
  );
  return { result, attempts, modelUsed: FALLBACK_MODEL };
}

function sanitizeFigureType(
  hasFigure: boolean,
  rawType?: string
): 'geometry' | 'graph' | 'table' | 'none' {
  if (!hasFigure) return 'none';
  const t = (rawType || '').toLowerCase();
  if (t.includes('none') || t === 'لا يوجد') return 'none';
  if (t.includes('graph') || t.includes('chart') || t.includes('بيان') || t.includes('منحنى')) {
    return 'graph';
  }
  if (t.includes('table') || t.includes('جدول')) {
    return 'table';
  }
  return 'geometry';
}

function stripDataUrlPrefix(dataUrl: string): { mimeType: string; data: string } {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (match) {
    return { mimeType: match[1], data: match[2] };
  }
  return { mimeType: 'image/jpeg', data: dataUrl };
}

const SYSTEM_INSTRUCTION = `أنت خبير متخصص في تحليل ملفات PDF التعليمية العربية (الرياضيات، الفيزياء، الكيمياء، العلوم، القدرات، وغيرها) وتحويلها إلى اختبارات إلكترونية دقيقة بصيغة الاختيار من متعدد.

التزم بالقواعد الصارمة التالية حرفياً:
1. إذا كانت الصفحة غلافاً أو صفحة تعليمات أو فهرساً لا يحتوي على أي سؤال اختيار من متعدد، أعد questions كقائمة فارغة [].
2. استخرج كل سؤال اختيار من متعدد في الصفحة بالترتيب الدقيق كما ورد في الملف.
3. انقل نص السؤال والخيارات طبق الأصل بنفس النص المطبوع في الصفحة دون تحريف أو تلخيص أو تغيير في المعنى. تجاهل تماماً العلامات المائية (مثل أسماء المنصات أو الشعارات المتكررة عبر الصفحة) وترويسات الترقيم الجانبية (مثل "السؤال ٥ من ٤٨") وكذلك تجاهل أي كتابات أو دوائر أو خطوط حل يدوية باللون الأحمر أو حبر المعلم.
4. بالنسبة للمعادلات والرموز الرياضية (الأسس، الجذور، الكسور، المصفوفات، الزوايا، المتجهات):
   - التزم حرفياً بتنسيق الرياضيات العربية الآتي بدلاً من الأسس الإنجليزية أو الكسور المائلة أو الجذور اللاتينية:
     * الأسس العربية (ممنوع استخدام ² ³ ⁴ ⁵ ⁿ ˢ أو أرقام إنجليزية في الأسس): اكتب الأس دائماً بالصيغة ^{...} باستخدام الأرقام العربية (٠-٩) والحروف العربية (س، ص، ن، م)، مثل: س^{٢} ، ص^{٣} ، ٢^{٥} ، (س + ١)^{ن} ، أ^{-٢} ، ٢^{س}.
     * الجذور العربية من اليمين لليسار (ممنوع استخدام √ أو ∛): اكتب الجذر التربيعي بالصيغة جذر{...} والجذر النوني بالصيغة جذر[الدليل]{...}، مثل: جذر{١٦} ، جذر{س^{٢} + ٩} ، جذر[٣]{٢٧} ، جذر[٤]{٨١}.
     * مهم جداً عند ضرب عدد أو معامل في جذر: اكتب المعامل **قبل** الجذر دائماً (من اليمين لليسار)، مثل: ٢ جذر{٢} ، ٣ جذر{٥} ، ٢ س جذر{٣}. يُمنع تماماً كتابة الرقم بعد الجذر مثل جذر{٢} × ٢ أو جذر{٢} ٢.
     * الكسور على صورة بسط ومقام (رقم فوق ورقم تحت): اكتب كل كسر بالصيغة كسر{البسط}{المقام} بأرقام وعبارات عربية، مثل: كسر{١}{٢} ، كسر{٣}{٤} ، كسر{٣س + ١}{س - ٢}.
     * الرموز والعمليات الحسابية (ممنوع كتابة أوامر LaTeX مثل \times أو \div أو \frac أو \sqrt): استخدم الرموز المباشرة فقط: ∠ ، △ ، ⊥ ، ∥ ، ° ، π ، ≤ ، ≥ ، ≠ ، ≈ ، × ، ÷
   - إذا وجد جدول بيانات معقد داخل السؤال بحيث يصعب تمثيله نصياً بدقة، اعتبره شكلاً من نوع "table" وحدد إحداثياته ليتم قصه كصورة.
5. الرسومات الهندسية والرسومات البيانية والجداول المصورة:
   - تجاهل الشعارات أو الأيقونات الزخرفية أو خط يد المعلم في هوامش الصفحة ولا تعتبرها أشكالاً تابعة للسؤال أبداً.
   - إذا كان السؤال نفسه يحتوي على رسم هندسي (مثلث، دائرة، مستطيل، أسطوانة، زوايا، أشكال مركبة، متتابعة أشكال)، ضع hasFigure = true و figureType = "geometry".
   - إذا كان السؤال يحتوي على رسم بياني أو تمثيل إحداثي أو منحنى أو أعمدة أو قطاعات دائرية، ضع hasFigure = true و figureType = "graph".
   - إذا كان السؤال يحتوي على جدول بيانات، ضع hasFigure = true و figureType = "table".
   - حدد بدقة إحداثيات المستطيل المحيط بالشكل المطبوع فقط (بدون نص السؤال وبدون الخيارات وبدون الأيقونات الهامشية أو خط الحل اليدوي أسفل الرسم) في figureBox باستخدام إحداثيات معيارية من 0 إلى 1000: (ymin, xmin, ymax, xmax) حيث ymin للأعلى و xmin لليسار. أضف هامشاً أبيض بسيطاً حول الرسم حتى لا تُقطع أي تسميات أو أرقام على الحواف.
   - إذا لم يكن هناك رسم أو جدول مصور داخل السؤال، ضع hasFigure = false و figureType = "none".
6. حل كل سؤال رياضياً أو علمياً بأعلى درجات الدقة والتحقق، وتحقق من مطابقة الناتج لأحد الخيارات المستخرجة.
7. حدد فهرس الاختيار الصحيح correctChoiceIndex (يبدأ من 0 للخيار الأول).
8. اكتب في detailedExplanation الحل الصحيح مع الشرح التفصيلي باللغة العربية الفصحى الواضحة خطوة بخطوة (القانون المستخدم، التعويض، الحسابات، وسبب اختيار الإجابة الصحيحة) ليُوضع في مفتاح الإجابة (Feedback) للطالب.`;

const QUESTION_SCHEMA_PROPERTIES = {
  pageNumber: {
    type: Type.INTEGER,
    description: 'رقم الصفحة التي ورد فيها السؤال.',
  },
  questionNumber: {
    type: Type.STRING,
    description: 'رقم السؤال كما هو في الملف مثل 1 أو 2 أو ١.',
  },
  questionText: {
    type: Type.STRING,
    description: 'نص السؤال طبق الأصل مع تنسيق الأسس ^{...} والجذور جذر{...} والكسور كسر{...}{...}.',
  },
  hasFigure: {
    type: Type.BOOLEAN,
    description: 'هل يحتوي السؤال على شكل هندسي أو رسم بياني أو جدول مصور؟',
  },
  figureType: {
    type: Type.STRING,
    description: 'نوع الشكل: geometry أو graph أو table أو none.',
  },
  figureBox: {
    type: Type.OBJECT,
    description: 'إحداثيات الشكل من 0 إلى 1000 على صورة الصفحة الخاصة بهذا السؤال.',
    properties: {
      ymin: { type: Type.INTEGER },
      xmin: { type: Type.INTEGER },
      ymax: { type: Type.INTEGER },
      xmax: { type: Type.INTEGER },
    },
    required: ['ymin', 'xmin', 'ymax', 'xmax'],
  },
  choices: {
    type: Type.ARRAY,
    description: 'قائمة خيارات الاختيار من متعدد بالترتيب طبق الأصل.',
    items: { type: Type.STRING },
  },
  correctChoiceIndex: {
    type: Type.INTEGER,
    description: 'الفهرس الصفري (0-based) للإجابة الصحيحة ضمن choices.',
  },
  detailedExplanation: {
    type: Type.STRING,
    description: 'الحل الصحيح مع الشرح التفصيلي خطوة بخطوة باللغة العربية.',
  },
};

const PAGE_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedTitle: {
      type: Type.STRING,
      description: 'عنوان الاختبار أو الدرس إن ظهر في أعلى الصفحة، أو سلسلة فارغة.',
    },
    questions: {
      type: Type.ARRAY,
      description: 'قائمة أسئلة الاختيار من متعدد المستخرجة بالترتيب.',
      items: {
        type: Type.OBJECT,
        properties: QUESTION_SCHEMA_PROPERTIES,
        required: [
          'questionNumber',
          'questionText',
          'hasFigure',
          'figureType',
          'choices',
          'correctChoiceIndex',
          'detailedExplanation',
        ],
      },
    },
  },
  required: ['questions'],
};

const BATCH_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedTitle: {
      type: Type.STRING,
      description: 'عنوان الاختبار أو الدرس إن ظهر في أي من الصفحات، أو سلسلة فارغة.',
    },
    questions: {
      type: Type.ARRAY,
      description: 'قائمة أسئلة الاختيار من متعدد المستخرجة من جميع الصفحات بالترتيب الدقيق.',
      items: {
        type: Type.OBJECT,
        properties: QUESTION_SCHEMA_PROPERTIES,
        required: [
          'pageNumber',
          'questionNumber',
          'questionText',
          'hasFigure',
          'figureType',
          'choices',
          'correctChoiceIndex',
          'detailedExplanation',
        ],
      },
    },
  },
  required: ['questions'],
};

const VERIFY_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    correctChoiceIndex: {
      type: Type.INTEGER,
      description: 'الفهرس الصفري (0-based) للإجابة الصحيحة.',
    },
    detailedExplanation: {
      type: Type.STRING,
      description: 'الشرح التفصيلي الدقيق للحل باللغة العربية خطوة بخطوة.',
    },
  },
  required: ['correctChoiceIndex', 'detailedExplanation'],
};

interface RawExtractedQuestion {
  pageNumber?: number;
  questionNumber: string;
  questionText: string;
  hasFigure: boolean;
  figureType: string;
  figureBox?: { ymin: number; xmin: number; ymax: number; xmax: number };
  choices: string[];
  correctChoiceIndex: number;
  detailedExplanation: string;
}

function normalizeExtractedQuestions(
  rawList: RawExtractedQuestion[] | undefined,
  fallbackPageNumber: number,
  allowedPageNumbers?: Set<number>
) {
  return (rawList || []).map((q, idx) => {
    const safeChoices =
      Array.isArray(q.choices) && q.choices.length > 0 ? q.choices : ['أ', 'ب', 'ج', 'د'];
    const safeIdx =
      typeof q.correctChoiceIndex === 'number' &&
      q.correctChoiceIndex >= 0 &&
      q.correctChoiceIndex < safeChoices.length
        ? q.correctChoiceIndex
        : 0;
    const rawPage =
      typeof q.pageNumber === 'number' && (!allowedPageNumbers || allowedPageNumbers.has(q.pageNumber))
        ? q.pageNumber
        : fallbackPageNumber;
    const rawHasFigure = Boolean(q.hasFigure && q.figureBox);
    const figureType = sanitizeFigureType(rawHasFigure, q.figureType);
    const hasFigure = figureType !== 'none' && Boolean(q.figureBox);

    return {
      pageNumber: rawPage,
      questionNumber: String(q.questionNumber || idx + 1),
      questionText: q.questionText || '',
      hasFigure,
      figureType,
      figureBox: hasFigure ? q.figureBox : undefined,
      choices: safeChoices,
      correctChoiceIndex: safeIdx,
      detailedExplanation: q.detailedExplanation || '',
    };
  });
}

function formatServerError(error: unknown, defaultMsg: string): string {
  const raw = error instanceof Error ? error.message : String(error);
  if (raw.includes('429') || raw.toLowerCase().includes('resource_exhausted')) {
    return 'تم الوصول إلى الحد المؤقت لطلبات نموذج التحليل. يرجى الانتظار بضع ثوانٍ ثم إعادة المحاولة.';
  }
  return error instanceof Error ? error.message : defaultMsg;
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.use(express.json({ limit: '45mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/analyze-page', async (req: Request, res: Response) => {
    try {
      const { pageNumber, imageDataUrl, extractedText } = req.body as {
        pageNumber?: number;
        imageDataUrl?: string;
        extractedText?: string;
      };

      if (!imageDataUrl || typeof pageNumber !== 'number') {
        res.status(400).json({
          error: 'بيانات الصفحة غير مكتملة. يجب إرسال رقم الصفحة وصورة الصفحة.',
        });
        return;
      }

      getAiClient();
      const { mimeType, data } = stripDataUrlPrefix(imageDataUrl);

      const promptText = `حلل الصفحة رقم ${pageNumber} من ملف PDF التعليمي المرفق.
استخرج جميع أسئلة الاختيار من متعدد بالترتيب الدقيق، واحتفظ بالنص العربي طبق الأصل، وحدد أي رسومات هندسية أو بيانية بإحداثيات figureBox بدقة، وحل كل سؤال مع كتابة الشرح التفصيلي في مفتاح الإجابة.
${extractedText ? `\nالنص المستخرج من طبقة الـ PDF للمساعدة في مطابقة الألفاظ العربية بدقة (مع الاعتماد على الصورة في المعادلات والأسس والكسور والجذور والأشكال):\n---\n${extractedText.slice(0, 6000)}\n---` : ''}`;

      const { result, attempts } = await runWithModelFallback(
        async (aiClient, model, thinkingLevel) => {
          const response = await aiClient.models.generateContent({
            model,
            contents: {
              parts: [
                { inlineData: { mimeType, data } },
                { text: promptText },
              ],
            },
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              thinkingConfig: { thinkingLevel },
              responseMimeType: 'application/json',
              responseSchema: PAGE_RESPONSE_SCHEMA,
            },
          });

          const text = response.text;
          if (!text) {
            throw new Error('لم يُرجع النموذج استجابة نصية صالحة لهذه الصفحة.');
          }
          return JSON.parse(text) as {
            detectedTitle?: string;
            questions: RawExtractedQuestion[];
          };
        },
        ThinkingLevel.MEDIUM,
        ThinkingLevel.MEDIUM
      );

      res.json({
        pageNumber,
        attempts,
        detectedTitle: result.detectedTitle || '',
        questions: normalizeExtractedQuestions(result.questions, pageNumber),
      });
    } catch (error) {
      console.error('[/api/analyze-page] failed:', error);
      res.status(500).json({
        error: formatServerError(error, 'حدث خطأ غير متوقع أثناء تحليل الصفحة.'),
      });
    }
  });

  app.post('/api/analyze-batch', async (req: Request, res: Response) => {
    try {
      const { pages } = req.body as {
        pages?: Array<{
          pageNumber: number;
          imageDataUrl: string;
          extractedText?: string;
        }>;
      };

      if (!Array.isArray(pages) || pages.length === 0) {
        res.status(400).json({ error: 'قائمة الصفحات للتحليل فارغة.' });
        return;
      }

      getAiClient();
      const allowedPages = new Set(pages.map((p) => p.pageNumber));
      const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];

      for (const p of pages) {
        const { mimeType, data } = stripDataUrlPrefix(p.imageDataUrl);
        parts.push({
          text: `=== الصفحة رقم ${p.pageNumber} ===${p.extractedText ? `\nنص مساعد: ${p.extractedText.slice(0, 1500)}` : ''}`,
        });
        parts.push({ inlineData: { mimeType, data } });
      }

      const pageRangeLabel = pages.map((p) => p.pageNumber).join('، ');
      parts.push({
        text: `حلل الصفحات (${pageRangeLabel}) بالترتيب.
لكل سؤال تستخرجه ضع حقل pageNumber مطابقاً لرقم الصفحة التي ظهر فيها السؤال بالضبط، وحدد إحداثيات figureBox بالنسبة لصورة تلك الصفحة فقط إذا احتوى السؤال على رسم هندسي أو بياني أو جدول. إذا كانت أي صفحة عبارة عن غلاف أو فهرس بدون أسئلة اختيار من متعدد فتجاهلها.`,
      });

      const { result, attempts } = await runWithModelFallback(
        async (aiClient, model, thinkingLevel) => {
          const response = await aiClient.models.generateContent({
            model,
            contents: { parts },
            config: {
              systemInstruction: SYSTEM_INSTRUCTION,
              thinkingConfig: { thinkingLevel },
              responseMimeType: 'application/json',
              responseSchema: BATCH_RESPONSE_SCHEMA,
            },
          });

          const text = response.text;
          if (!text) {
            throw new Error('لم يُرجع النموذج استجابة نصية صالحة لهذه الدفعة من الصفحات.');
          }
          return JSON.parse(text) as {
            detectedTitle?: string;
            questions: RawExtractedQuestion[];
          };
        },
        ThinkingLevel.MEDIUM,
        ThinkingLevel.MEDIUM
      );

      const normalized = normalizeExtractedQuestions(
        result.questions,
        pages[0].pageNumber,
        allowedPages
      );
      normalized.sort((a, b) => a.pageNumber - b.pageNumber);

      res.json({
        attempts,
        detectedTitle: result.detectedTitle || '',
        questions: normalized,
      });
    } catch (error) {
      console.error('[/api/analyze-batch] failed:', error);
      res.status(500).json({
        error: formatServerError(error, 'حدث خطأ غير متوقع أثناء تحليل دفعة الصفحات.'),
      });
    }
  });

  app.post('/api/verify-question', async (req: Request, res: Response) => {
    try {
      const { questionText, choices, figureDataUrl } = req.body as {
        questionText?: string;
        choices?: string[];
        figureDataUrl?: string;
      };

      if (!questionText || !Array.isArray(choices) || choices.length === 0) {
        res.status(400).json({ error: 'بيانات السؤال غير مكتملة للتحقق.' });
        return;
      }

      getAiClient();
      const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> = [];

      if (figureDataUrl) {
        const { mimeType, data } = stripDataUrlPrefix(figureDataUrl);
        parts.push({ inlineData: { mimeType, data } });
      }

      const formattedChoices = choices
        .map((c, i) => `${i}: ${c}`)
        .join('\n');

      parts.push({
        text: `راجع وحل هذا السؤال بدقة رياضية وعلمية تامة، ثم أعد فهرس الإجابة الصحيحة مع شرح تفصيلي واضح خطوة بخطوة باللغة العربية:

السؤال:
${questionText}

الخيارات (بالفهرس الصفري):
${formattedChoices}`,
      });

      const { result, attempts } = await runWithModelFallback(
        async (aiClient, model, thinkingLevel) => {
          const response = await aiClient.models.generateContent({
            model,
            contents: { parts },
            config: {
              systemInstruction:
                'أنت أستاذ رياضيات وعلوم خبير. تحقق من الحل خطوة بخطوة، واختر الفهرس الصحيح بدقة، واكتب شرحاً تفصيلياً واضحاً باللغة العربية لمفتاح الإجابة. اكتب الأسس العربية بالصيغة ^{٢} بالأرقام العربية، والجذور بالصيغة جذر{...} أو جذر[٣]{...}، والكسور بالصيغة كسر{البسط}{المقام}.',
              thinkingConfig: { thinkingLevel },
              responseMimeType: 'application/json',
              responseSchema: VERIFY_RESPONSE_SCHEMA,
            },
          });
          const text = response.text;
          if (!text) {
            throw new Error('لم تُرجع عملية التحقق استجابة نصية.');
          }
          return JSON.parse(text) as {
            correctChoiceIndex: number;
            detailedExplanation: string;
          };
        },
        ThinkingLevel.HIGH,
        ThinkingLevel.HIGH
      );

      const safeIdx =
        typeof result.correctChoiceIndex === 'number' &&
        result.correctChoiceIndex >= 0 &&
        result.correctChoiceIndex < choices.length
          ? result.correctChoiceIndex
          : 0;

      res.json({
        attempts,
        correctChoiceIndex: safeIdx,
        detailedExplanation: result.detailedExplanation,
      });
    } catch (error) {
      console.error('[/api/verify-question] failed:', error);
      res.status(500).json({
        error: formatServerError(error, 'تعذر إعادة التحقق من السؤال.'),
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
