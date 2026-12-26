import type { ExtractedQuestion, QuizSettings } from '../types/quiz';
import {
  combinePngDataUrlsVertically,
  extractCompactMathSegment,
  formatArabicMathForPlainText,
  hasStructuredArabicMath,
  renderArabicMathToPngDataUrl,
  renderArabicQuestionAndChoicesPngDataUrl,
} from './arabicMath';

export class WorkspaceUnauthorizedError extends Error {
  constructor(message = 'انتهت صلاحية جلسة Google. يرجى إعادة تسجيل الدخول.') {
    super(message);
    this.name = 'WorkspaceUnauthorizedError';
  }
}

export interface ScriptUploadResult {
  mode: 'apps_script_project' | 'drive_gs_file';
  fileId: string;
  fileName: string;
  scriptEditUrl?: string;
  driveUrl: string;
}

export interface FormCreateResult {
  formId: string;
  editUrl: string;
  responderUrl: string;
  uploadedFigureCount: number;
  expectedFigureCount: number;
  figuresFallbackSkipped?: boolean;
  imageWarning?: string;
}

type DriveUrlKind = 'driveThumb' | 'lh3' | 'rawThumbLink' | 'ucView';
type QuestionImageLayout =
  | 'inline_with_option_images'
  | 'inline_sheet_only'
  | 'separate_image_item'
  | 'text_only';

interface UploadedDriveFigure {
  fileId: string;
  urls: Record<DriveUrlKind, string | null>;
}

const URL_KIND_ORDER: DriveUrlKind[] = ['driveThumb', 'lh3', 'rawThumbLink', 'ucView'];

function pickFigureUrl(fig: UploadedDriveFigure | null | undefined, preferredKind: DriveUrlKind): string | null {
  if (!fig) return null;
  if (fig.urls[preferredKind]) return fig.urls[preferredKind];
  for (const kind of URL_KIND_ORDER) {
    if (fig.urls[kind]) return fig.urls[kind];
  }
  return null;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function buildMultipartBody(
  metadata: Record<string, unknown>,
  contentMimeType: string,
  content: string | Uint8Array
): { body: Blob; boundary: string } {
  const boundary = `-------quiz-upload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const metaPart =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: ${contentMimeType}\r\n\r\n`;
  const closingPart = `\r\n--${boundary}--`;

  const body =
    typeof content === 'string'
      ? new Blob([metaPart, content, closingPart], {
          type: `multipart/related; boundary=${boundary}`,
        })
      : new Blob([metaPart, new Blob([new Uint8Array(content)]), closingPart], {
          type: `multipart/related; boundary=${boundary}`,
        });

  return { body, boundary };
}

function sanitizeFileName(name: string): string {
  const cleaned = name.replace(/[\\/:*?"<>|]+/g, ' ').trim();
  return cleaned || 'اختبار إلكتروني';
}

function dataUrlToBytes(dataUrl: string): { mimeType: string; bytes: Uint8Array } | null {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!match) return null;
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return { mimeType: match[1], bytes };
}

async function parseGoogleError(res: Response, fallback: string): Promise<string> {
  try {
    const json = (await res.json()) as {
      error?: { message?: string; status?: string };
    };
    if (json?.error?.message) {
      return json.error.message;
    }
  } catch {
    // ignore json parse error
  }
  return fallback;
}

/**
 * Uploads the generated Google Apps Script directly to Google Drive:
 * 1) Attempts native Google Apps Script project creation (application/vnd.google-apps.script).
 * 2) Falls back cleanly to uploading createElectronicQuiz.gs file to Google Drive if project conversion is restricted.
 */
export async function uploadScriptToGoogleDrive(params: {
  accessToken: string;
  scriptCode: string;
  quizTitle: string;
}): Promise<ScriptUploadResult> {
  const { accessToken, scriptCode, quizTitle } = params;
  const safeName = sanitizeFileName(quizTitle);

  const appsScriptBundle = JSON.stringify({
    files: [
      {
        name: 'Code',
        type: 'SERVER_JS',
        source: scriptCode,
      },
      {
        name: 'appsscript',
        type: 'JSON',
        source: JSON.stringify(
          {
            timeZone: 'Asia/Riyadh',
            dependencies: {},
            exceptionLogging: 'STACKDRIVER',
            runtimeVersion: 'V8',
          },
          null,
          2
        ),
      },
    ],
  });

  const projectUpload = buildMultipartBody(
    {
      name: `${safeName} - سكريبت الاختبار`,
      mimeType: 'application/vnd.google-apps.script',
    },
    'application/vnd.google-apps.script+json',
    appsScriptBundle
  );

  const projectRes = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${projectUpload.boundary}`,
      },
      body: projectUpload.body,
    }
  );

  if (projectRes.status === 401) {
    throw new WorkspaceUnauthorizedError();
  }

  if (projectRes.ok) {
    const data = (await projectRes.json()) as {
      id: string;
      name: string;
      webViewLink?: string;
    };
    const safeId = encodeURIComponent(data.id.trim());
    return {
      mode: 'apps_script_project',
      fileId: data.id,
      fileName: data.name,
      scriptEditUrl: `https://script.google.com/d/${safeId}/edit`,
      driveUrl: data.webViewLink || `https://drive.google.com/file/d/${safeId}/view`,
    };
  }

  // Fallback: upload as .gs script file directly to Google Drive
  const fileUpload = buildMultipartBody(
    {
      name: `${safeName} - createElectronicQuiz.gs`,
      mimeType: 'text/plain',
      description: 'Google Apps Script generated for Google Forms Quiz',
    },
    'text/plain; charset=UTF-8',
    scriptCode
  );

  const fileRes = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${fileUpload.boundary}`,
      },
      body: fileUpload.body,
    }
  );

  if (fileRes.status === 401) {
    throw new WorkspaceUnauthorizedError();
  }

  if (!fileRes.ok) {
    const msg = await parseGoogleError(fileRes, 'تعذر رفع ملف السكريبت إلى Google Drive.');
    throw new Error(msg);
  }

  const fileData = (await fileRes.json()) as {
    id: string;
    name: string;
    webViewLink?: string;
  };
  const safeFileId = encodeURIComponent(fileData.id.trim());
  return {
    mode: 'drive_gs_file',
    fileId: fileData.id,
    fileName: fileData.name,
    driveUrl: fileData.webViewLink || `https://drive.google.com/file/d/${safeFileId}/view`,
  };
}

async function uploadFigureImageToDrive(
  accessToken: string,
  dataUrl: string,
  fileName: string
): Promise<{ figure: UploadedDriveFigure | null; errorReason?: string }> {
  const parsed = dataUrlToBytes(dataUrl);
  if (!parsed) {
    return { figure: null, errorReason: 'صيغة الصورة غير صالحة.' };
  }

  const upload = buildMultipartBody(
    {
      name: fileName,
      mimeType: parsed.mimeType,
    },
    parsed.mimeType,
    parsed.bytes
  );

  const res = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,thumbnailLink,webContentLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${upload.boundary}`,
      },
      body: upload.body,
    }
  );

  if (res.status === 401) {
    throw new WorkspaceUnauthorizedError();
  }
  if (!res.ok) {
    const msg = await parseGoogleError(res, 'تعذر رفع صورة الشكل إلى Google Drive.');
    return { figure: null, errorReason: msg };
  }

  const fileData = (await res.json()) as {
    id?: string;
    thumbnailLink?: string;
    webContentLink?: string;
  };
  if (!fileData.id) {
    return { figure: null, errorReason: 'لم يُرجع Google Drive معرفاً للصورة.' };
  }

  const safeId = encodeURIComponent(fileData.id.trim());

  // Grant public read access so Google Forms servers can fetch the image via sourceUri
  const permRes = await fetch(
    `https://www.googleapis.com/drive/v3/files/${safeId}/permissions`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        role: 'reader',
        type: 'anyone',
      }),
    }
  );

  if (permRes.status === 401) {
    throw new WorkspaceUnauthorizedError();
  }
  if (!permRes.ok) {
    const permMsg = await parseGoogleError(
      permRes,
      'تعذر تفعيل صلاحية العرض العام للصورة في Google Drive.'
    );
    return { figure: null, errorReason: permMsg };
  }

  let freshThumbLink = fileData.thumbnailLink || null;
  if (!freshThumbLink) {
    await sleep(450);
    try {
      const metaRes = await fetch(
        `https://www.googleapis.com/drive/v3/files/${safeId}?fields=thumbnailLink`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      if (metaRes.ok) {
        const meta = (await metaRes.json()) as { thumbnailLink?: string };
        if (meta.thumbnailLink) {
          freshThumbLink = meta.thumbnailLink;
        }
      }
    } catch {
      // ignore metadata poll error
    }
  }

  return {
    figure: {
      fileId: fileData.id,
      urls: {
        driveThumb: `https://drive.google.com/thumbnail?id=${safeId}&sz=w1600`,
        lh3: `https://lh3.googleusercontent.com/d/${safeId}`,
        // Keep Drive's signed thumbnailLink intact (modifying =s220 can invalidate its signature)
        rawThumbLink: freshThumbLink,
        ucView: `https://drive.google.com/uc?export=view&id=${safeId}`,
      },
    },
  };
}

function normalizeUniqueFormChoices(rawChoices: string[]): string[] {
  const seen = new Set<string>();
  const source = rawChoices.length >= 2 ? rawChoices : ['أ', 'ب', 'ج', 'د'];
  return source.map((raw, idx) => {
    let cleaned = formatArabicMathForPlainText(raw)
      .replace(/[\r\n]+/g, ' ')
      .trim();
    if (!cleaned) {
      cleaned = `خيار ${idx + 1}`;
    }
    let candidate = cleaned;
    let suffix = 2;
    while (seen.has(candidate)) {
      candidate = `${cleaned} (${suffix})`;
      suffix++;
    }
    seen.add(candidate);
    return candidate;
  });
}

function buildSingleQuestionRequests(params: {
  question: ExtractedQuestion;
  orderIndex: number;
  startLocationIndex: number;
  settings: QuizSettings;
  figureUrl: string | null;
  choiceFigureUrls: Array<string | null>;
  layout: QuestionImageLayout;
}): { requests: Array<Record<string, unknown>>; itemsAdded: number; usedImage: boolean } {
  const {
    question: q,
    orderIndex,
    startLocationIndex,
    settings,
    figureUrl,
    choiceFigureUrls,
    layout,
  } = params;

  const qNum = q.questionNumber || String(orderIndex + 1);
  const plainQuestion = formatArabicMathForPlainText(q.questionText)
    .replace(/[\r\n]+/g, ' ')
    .trim();
  const formattedTitle = `س${qNum}) ${plainQuestion || 'اختر الإجابة الصحيحة'}`;

  const choices = normalizeUniqueFormChoices(q.choices);
  const safeCorrectIdx =
    q.correctChoiceIndex >= 0 && q.correctChoiceIndex < choices.length
      ? q.correctChoiceIndex
      : 0;
  const correctChoiceValue = choices[safeCorrectIdx];
  const plainExplanation = formatArabicMathForPlainText(q.detailedExplanation).trim();
  const feedbackText = plainExplanation
    ? `الإجابة الصحيحة: ${correctChoiceValue}\n\nالشرح والتفصيل:\n${plainExplanation}`
    : `الإجابة الصحيحة: ${correctChoiceValue}`;

  const requests: Array<Record<string, unknown>> = [];
  let cursor = startLocationIndex;

  const effectiveFigureUrl = layout === 'text_only' ? null : figureUrl;
  const effectiveChoiceUrls =
    layout === 'inline_with_option_images' ? choiceFigureUrls : [];
  const hasAnyOptionImages = effectiveChoiceUrls.some(Boolean);
  const useSeparateItem =
    Boolean(effectiveFigureUrl) &&
    (layout === 'separate_image_item' || !settings.placeFigureBelowQuestion);

  if (effectiveFigureUrl && useSeparateItem) {
    requests.push({
      createItem: {
        item: {
          title: settings.placeFigureBelowQuestion
            ? formattedTitle
            : `الشكل التوضيحي للسؤال (${qNum})`,
          imageItem: {
            image: {
              sourceUri: effectiveFigureUrl,
              altText: `الشكل التوضيحي للسؤال ${qNum}`,
              properties: {
                alignment: 'CENTER',
              },
            },
          },
        },
        location: { index: cursor++ },
      },
    });
  }

  const attachInlineImage = Boolean(effectiveFigureUrl && !useSeparateItem);

  requests.push({
    createItem: {
      item: {
        title:
          effectiveFigureUrl && useSeparateItem && settings.placeFigureBelowQuestion
            ? `اختر الإجابة الصحيحة للسؤال (${qNum}):`
            : formattedTitle,
        questionItem: {
          question: {
            required: true,
            grading: {
              pointValue: Math.max(1, Math.round(q.points || settings.defaultPoints || 1)),
              correctAnswers: {
                answers: [{ value: correctChoiceValue }],
              },
              whenRight: {
                text: feedbackText,
              },
              whenWrong: {
                text: feedbackText,
              },
            },
            choiceQuestion: {
              type: 'RADIO',
              options: choices.map((c, optIdx) => {
                const optImg = effectiveChoiceUrls[optIdx];
                if (optImg) {
                  return {
                    value: c,
                    image: {
                      sourceUri: optImg,
                    },
                  };
                }
                return { value: c };
              }),
              shuffle: false,
            },
          },
          ...(attachInlineImage && effectiveFigureUrl
            ? {
                image: {
                  sourceUri: effectiveFigureUrl,
                  altText: `الشكل التوضيحي للسؤال ${qNum}`,
                  properties: {
                    alignment: 'CENTER',
                  },
                },
              }
            : {}),
        },
      },
      location: { index: cursor++ },
    },
  });

  return {
    requests,
    itemsAdded: cursor - startLocationIndex,
    usedImage: Boolean(effectiveFigureUrl) || hasAnyOptionImages,
  };
}

async function createEmptyForm(
  accessToken: string,
  quizTitle: string
): Promise<{ formId: string; safeFormId: string; responderUri?: string }> {
  const createRes = await fetch('https://forms.googleapis.com/v1/forms', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      info: {
        title: quizTitle,
        documentTitle: quizTitle,
      },
    }),
  });

  if (createRes.status === 401) {
    throw new WorkspaceUnauthorizedError();
  }
  if (!createRes.ok) {
    const msg = await parseGoogleError(createRes, 'تعذر إنشاء النموذج في Google Forms.');
    throw new Error(msg);
  }

  const createdForm = (await createRes.json()) as {
    formId: string;
    responderUri?: string;
  };
  return {
    formId: createdForm.formId,
    safeFormId: encodeURIComponent(createdForm.formId.trim()),
    responderUri: createdForm.responderUri,
  };
}

async function sendBatchUpdateOnce(
  accessToken: string,
  safeFormId: string,
  requests: Array<Record<string, unknown>>
): Promise<void> {
  if (requests.length === 0) return;

  const batchRes = await fetch(
    `https://forms.googleapis.com/v1/forms/${safeFormId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (batchRes.status === 401) {
    throw new WorkspaceUnauthorizedError();
  }
  if (!batchRes.ok) {
    const msg = await parseGoogleError(
      batchRes,
      'تم إنشاء النموذج لكن تعذر إضافة الأسئلة إليه.'
    );
    throw new Error(msg);
  }
}

/**
 * Uploads queued PNG dataUrls with small concurrency to avoid throttling.
 */
async function uploadImageBatch(
  accessToken: string,
  tasks: Array<{ key: string; dataUrl: string; fileName: string }>,
  concurrency = 4
): Promise<{
  results: Map<string, UploadedDriveFigure | null>;
  firstError?: string;
}> {
  const results = new Map<string, UploadedDriveFigure | null>();
  let firstError: string | undefined;

  for (let start = 0; start < tasks.length; start += concurrency) {
    const slice = tasks.slice(start, start + concurrency);
    const settled = await Promise.all(
      slice.map(async (t) => {
        try {
          const res = await uploadFigureImageToDrive(accessToken, t.dataUrl, t.fileName);
          if (!res.figure && !firstError && res.errorReason) {
            firstError = res.errorReason;
          }
          return { key: t.key, figure: res.figure };
        } catch (err) {
          if (err instanceof WorkspaceUnauthorizedError) throw err;
          if (!firstError && err instanceof Error) {
            firstError = err.message;
          }
          return { key: t.key, figure: null };
        }
      })
    );
    for (const item of settled) {
      results.set(item.key, item.figure);
    }
  }

  return { results, firstError };
}

/**
 * Directly creates a Google Forms Quiz with student name question, embedded figures,
 * stacked-fraction Arabic math images (questions & choices), answer keys, and explanations.
 * Uses a single-item probe + resilient small batches so one rejected image never wipes out the quiz.
 */
export async function createGoogleFormQuizDirectly(params: {
  accessToken: string;
  questions: ExtractedQuestion[];
  settings: QuizSettings;
}): Promise<FormCreateResult> {
  const { accessToken, questions, settings } = params;
  const quizTitle = (settings.title.trim() || 'اختبار إلكتروني').replace(/[\r\n]+/g, ' ');
  const safeBaseName = sanitizeFileName(quizTitle);

  // 1. Prepare per-question visual assets (cropped diagrams + stacked-fraction/root math PNGs)
  const initialUploadTasks: Array<{ key: string; dataUrl: string; fileName: string }> = [];
  const questionHasChoiceMath: boolean[] = [];
  const questionNeedsVisual: boolean[] = [];
  const sheetDataUrlByQuestion: Array<string | null> = [];

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const hasQMath = hasStructuredArabicMath(q.questionText);
    const anyChoiceMath = q.choices.some((c) => hasStructuredArabicMath(c));
    const baseDiagram = q.hasFigure && q.figureDataUrl ? q.figureDataUrl : '';

    questionHasChoiceMath.push(anyChoiceMath);
    questionNeedsVisual.push(Boolean(baseDiagram || hasQMath || anyChoiceMath));

    let questionPngDataUrl = baseDiagram;
    if (hasQMath) {
      const compactMath = extractCompactMathSegment(q.questionText);
      const mathHeaderPng = compactMath
        ? renderArabicMathToPngDataUrl(compactMath, {
            maxWidth: 620,
            minWidth: 0,
            fontSize: 24,
            paddingX: 12,
            paddingY: 10,
            showBorder: false,
          })
        : '';
      if (mathHeaderPng) {
        if (questionPngDataUrl) {
          try {
            questionPngDataUrl = await combinePngDataUrlsVertically(
              mathHeaderPng,
              questionPngDataUrl
            );
          } catch {
            // Keep existing diagram if compositing fails
          }
        } else {
          questionPngDataUrl = mathHeaderPng;
        }
      }
    }

    if (questionPngDataUrl) {
      initialUploadTasks.push({
        key: `q-${i}`,
        dataUrl: questionPngDataUrl,
        fileName: `${safeBaseName}_q${i + 1}.png`,
      });
    }

    // Also pre-render fallback stacked-fraction choices sheet in memory (uploaded only if needed)
    if (anyChoiceMath) {
      const sheetPng = renderArabicQuestionAndChoicesPngDataUrl(
        q.questionText,
        q.choices,
        true
      );
      if (sheetPng) {
        const combinedSheet = baseDiagram
          ? await combinePngDataUrlsVertically(sheetPng, baseDiagram).catch(() => sheetPng)
          : sheetPng;
        sheetDataUrlByQuestion.push(combinedSheet);
      } else {
        sheetDataUrlByQuestion.push(null);
      }
    } else {
      sheetDataUrlByQuestion.push(null);
    }

    // Upload per-choice stacked-fraction PNGs for choice buttons
    for (let cIdx = 0; cIdx < q.choices.length; cIdx++) {
      const choiceText = q.choices[cIdx];
      if (hasStructuredArabicMath(choiceText)) {
        const choicePng = renderArabicMathToPngDataUrl(choiceText, {
          minWidth: 0,
          maxWidth: 420,
          fontSize: 24,
          paddingX: 10,
          paddingY: 8,
          showBorder: false,
        });
        if (choicePng) {
          initialUploadTasks.push({
            key: `q-${i}-c-${cIdx}`,
            dataUrl: choicePng,
            fileName: `${safeBaseName}_q${i + 1}_opt${cIdx + 1}.png`,
          });
        }
      }
    }
  }

  const expectedFigureCount = questionNeedsVisual.filter(Boolean).length;

  const { results: uploadedMap, firstError: uploadErrorReason } = await uploadImageBatch(
    accessToken,
    initialUploadTasks,
    4
  );

  const uploadedQuestionFigures: Array<UploadedDriveFigure | null> = questions.map(
    (_q, i) => uploadedMap.get(`q-${i}`) || null
  );
  const uploadedChoiceFigures: Array<Array<UploadedDriveFigure | null>> = questions.map(
    (q, i) => q.choices.map((_c, cIdx) => uploadedMap.get(`q-${i}-c-${cIdx}`) || null)
  );
  const uploadedSheetFigures: Array<UploadedDriveFigure | null> = questions.map(() => null);

  const totalUploadedToDrive =
    uploadedQuestionFigures.filter(Boolean).length +
    uploadedChoiceFigures.flat().filter(Boolean).length;

  if (totalUploadedToDrive > 0) {
    // Allow Drive public ACL + thumbnail CDN to propagate before Forms API fetches sourceUri
    await sleep(1500);
  }

  // 2. Create ONE form and initialize quiz metadata + optional student name field
  const form = await createEmptyForm(accessToken, quizTitle);
  const headerAuthor = settings.headerAuthorText.trim() || 'إعداد \\ أ-فايز فوزي';
  const studentPrompt = (settings.studentNamePrompt.trim() || 'اسم الطالب').replace(/[\r\n]+/g, ' ');

  const headerRequests: Array<Record<string, unknown>> = [
    {
      updateFormInfo: {
        info: {
          description: headerAuthor,
        },
        updateMask: 'description',
      },
    },
    {
      updateSettings: {
        settings: {
          quizSettings: {
            isQuiz: true,
          },
        },
        updateMask: 'quizSettings.isQuiz',
      },
    },
  ];

  let itemIndex = 0;
  if (settings.requireStudentName) {
    headerRequests.push({
      createItem: {
        item: {
          title: studentPrompt,
          description: 'يرجى كتابة الاسم ثلاثياً قبل البدء في الإجابة عن الأسئلة.',
          questionItem: {
            question: {
              required: true,
              textQuestion: {
                paragraph: false,
              },
            },
          },
        },
        location: { index: itemIndex++ },
      },
    });
  }

  await sendBatchUpdateOnce(accessToken, form.safeFormId, headerRequests);

  const getQuestionFigureForLayout = (
    idx: number,
    layout: QuestionImageLayout
  ): UploadedDriveFigure | null => {
    if (layout === 'inline_sheet_only' || layout === 'separate_image_item') {
      return uploadedSheetFigures[idx] || uploadedQuestionFigures[idx];
    }
    return uploadedQuestionFigures[idx];
  };

  let embeddedVisualQuestionCount = 0;
  let lastImageBatchError: string | undefined;

  const firstVisualIdx = questions.findIndex(
    (_q, i) =>
      uploadedQuestionFigures[i] !== null || uploadedChoiceFigures[i].some((f) => f !== null)
  );

  // If no uploaded images exist at all, insert all questions as clean text batches
  if (firstVisualIdx === -1) {
    for (let start = 0; start < questions.length; start += 25) {
      const batchReqs: Array<Record<string, unknown>> = [];
      const end = Math.min(questions.length, start + 25);
      for (let i = start; i < end; i++) {
        const built = buildSingleQuestionRequests({
          question: questions[i],
          orderIndex: i,
          startLocationIndex: itemIndex,
          settings,
          figureUrl: null,
          choiceFigureUrls: [],
          layout: 'text_only',
        });
        batchReqs.push(...built.requests);
        itemIndex += built.itemsAdded;
      }
      await sendBatchUpdateOnce(accessToken, form.safeFormId, batchReqs);
    }

    return {
      formId: form.formId,
      editUrl: `https://docs.google.com/forms/d/${form.safeFormId}/edit`,
      responderUrl:
        form.responderUri || `https://docs.google.com/forms/d/${form.safeFormId}/viewform`,
      uploadedFigureCount: 0,
      expectedFigureCount,
      figuresFallbackSkipped: expectedFigureCount > 0,
      imageWarning:
        expectedFigureCount > 0
          ? uploadErrorReason || 'تعذر رفع الأشكال إلى Google Drive.'
          : undefined,
    };
  }

  // 3. Insert any purely text questions preceding the first visual question
  if (firstVisualIdx > 0) {
    for (let start = 0; start < firstVisualIdx; start += 25) {
      const batchReqs: Array<Record<string, unknown>> = [];
      const end = Math.min(firstVisualIdx, start + 25);
      for (let i = start; i < end; i++) {
        const built = buildSingleQuestionRequests({
          question: questions[i],
          orderIndex: i,
          startLocationIndex: itemIndex,
          settings,
          figureUrl: null,
          choiceFigureUrls: [],
          layout: 'text_only',
        });
        batchReqs.push(...built.requests);
        itemIndex += built.itemsAdded;
      }
      await sendBatchUpdateOnce(accessToken, form.safeFormId, batchReqs);
    }
  }

  // 4. Probe a single visual question to discover which Drive URL format & layout Google Forms accepts
  let winningKind: DriveUrlKind | null = null;
  let winningLayout: QuestionImageLayout | null = null;

  const ensureSheetUploadedForIndices = async (indices: number[]) => {
    const tasks: Array<{ key: string; dataUrl: string; fileName: string }> = [];
    for (const idx of indices) {
      if (!uploadedSheetFigures[idx] && sheetDataUrlByQuestion[idx]) {
        tasks.push({
          key: `sheet-${idx}`,
          dataUrl: sheetDataUrlByQuestion[idx]!,
          fileName: `${safeBaseName}_q${idx + 1}_choices.png`,
        });
      }
    }
    if (tasks.length > 0) {
      const res = await uploadImageBatch(accessToken, tasks, 4);
      for (const idx of indices) {
        const fig = res.results.get(`sheet-${idx}`);
        if (fig) uploadedSheetFigures[idx] = fig;
      }
      await sleep(1300);
    }
  };

  const tryCommitSingleQuestion = async (
    idx: number,
    kind: DriveUrlKind,
    layout: QuestionImageLayout
  ): Promise<boolean> => {
    const qFig = getQuestionFigureForLayout(idx, layout);
    const built = buildSingleQuestionRequests({
      question: questions[idx],
      orderIndex: idx,
      startLocationIndex: itemIndex,
      settings,
      figureUrl: pickFigureUrl(qFig, kind),
      choiceFigureUrls: uploadedChoiceFigures[idx].map((f) => pickFigureUrl(f, kind)),
      layout,
    });
    if (!built.usedImage && layout !== 'text_only') {
      return false;
    }
    try {
      await sendBatchUpdateOnce(accessToken, form.safeFormId, built.requests);
      itemIndex += built.itemsAdded;
      if (built.usedImage) {
        embeddedVisualQuestionCount++;
      }
      return true;
    } catch (err) {
      if (err instanceof WorkspaceUnauthorizedError) throw err;
      lastImageBatchError = err instanceof Error ? err.message : String(err);
      return false;
    }
  };

  // Phase A: Probe inline question image + per-choice stacked-fraction option images
  if (uploadedChoiceFigures[firstVisualIdx].some(Boolean) || uploadedQuestionFigures[firstVisualIdx]) {
    const phaseALayout: QuestionImageLayout = uploadedChoiceFigures[firstVisualIdx].some(Boolean)
      ? 'inline_with_option_images'
      : 'inline_sheet_only';
    for (const kind of URL_KIND_ORDER) {
      if (await tryCommitSingleQuestion(firstVisualIdx, kind, phaseALayout)) {
        winningKind = kind;
        winningLayout = phaseALayout;
        break;
      }
    }
  }

  // Phase B: Probe stacked-fraction sheet inside questionItem.image (no option-level images)
  if (!winningLayout) {
    if (questionHasChoiceMath[firstVisualIdx]) {
      await ensureSheetUploadedForIndices([firstVisualIdx]);
    }
    for (const kind of URL_KIND_ORDER) {
      if (await tryCommitSingleQuestion(firstVisualIdx, kind, 'inline_sheet_only')) {
        winningKind = kind;
        winningLayout = 'inline_sheet_only';
        break;
      }
    }
  }

  // Phase C: Probe standalone imageItem above question
  if (!winningLayout) {
    for (const kind of URL_KIND_ORDER) {
      if (await tryCommitSingleQuestion(firstVisualIdx, kind, 'separate_image_item')) {
        winningKind = kind;
        winningLayout = 'separate_image_item';
        break;
      }
    }
  }

  // If all probes failed on the first image question, insert it as text-only so nothing blocks
  if (!winningLayout) {
    await tryCommitSingleQuestion(firstVisualIdx, 'driveThumb', 'text_only');
  }

  // 5. If winning layout embeds choice fractions via question sheet, upload sheets for remaining choice-math questions
  const remainingIndices: number[] = [];
  for (let i = firstVisualIdx + 1; i < questions.length; i++) {
    remainingIndices.push(i);
  }

  if (
    winningLayout &&
    winningLayout !== 'inline_with_option_images' &&
    remainingIndices.some((idx) => questionHasChoiceMath[idx])
  ) {
    await ensureSheetUploadedForIndices(
      remainingIndices.filter((idx) => questionHasChoiceMath[idx])
    );
  }

  // 6. Send remaining questions in small chunks of 4; fall back to 1-by-1 if a chunk has a flaky image
  const effectiveKind: DriveUrlKind = winningKind || 'driveThumb';
  const effectiveLayout: QuestionImageLayout = winningLayout || 'inline_sheet_only';

  const commitQuestionWithPerItemFallback = async (idx: number) => {
    const hasVisual =
      getQuestionFigureForLayout(idx, effectiveLayout) !== null ||
      uploadedChoiceFigures[idx].some(Boolean);

    if (!hasVisual || !winningLayout) {
      if (!hasVisual) {
        await tryCommitSingleQuestion(idx, effectiveKind, 'text_only');
        return;
      }
    }

    // Try alternate URL kinds + layouts for this single question
    const layoutsToTry: QuestionImageLayout[] =
      effectiveLayout === 'inline_with_option_images'
        ? ['inline_with_option_images', 'inline_sheet_only', 'separate_image_item']
        : [effectiveLayout, 'separate_image_item'];

    for (const layout of layoutsToTry) {
      if (layout !== 'inline_with_option_images' && questionHasChoiceMath[idx]) {
        await ensureSheetUploadedForIndices([idx]);
      }
      const kindsToTry = [effectiveKind, ...URL_KIND_ORDER.filter((k) => k !== effectiveKind)];
      for (const kind of kindsToTry) {
        if (await tryCommitSingleQuestion(idx, kind, layout)) {
          return;
        }
      }
    }

    // Last resort for this single question only: insert as text-only
    await tryCommitSingleQuestion(idx, effectiveKind, 'text_only');
  };

  const chunkSize = 4;
  for (let start = 0; start < remainingIndices.length; start += chunkSize) {
    const slice = remainingIndices.slice(start, start + chunkSize);

    // If the probe failed completely on all layouts, just insert remaining as text or quick per-item
    if (!winningLayout) {
      for (const idx of slice) {
        await tryCommitSingleQuestion(idx, 'driveThumb', 'text_only');
      }
      continue;
    }

    let simulatedCursor = itemIndex;
    const chunkRequests: Array<Record<string, unknown>> = [];
    let chunkImageCount = 0;

    for (const idx of slice) {
      const qFig = getQuestionFigureForLayout(idx, effectiveLayout);
      const built = buildSingleQuestionRequests({
        question: questions[idx],
        orderIndex: idx,
        startLocationIndex: simulatedCursor,
        settings,
        figureUrl: pickFigureUrl(qFig, effectiveKind),
        choiceFigureUrls: uploadedChoiceFigures[idx].map((f) => pickFigureUrl(f, effectiveKind)),
        layout: effectiveLayout,
      });
      chunkRequests.push(...built.requests);
      simulatedCursor += built.itemsAdded;
      if (built.usedImage) chunkImageCount++;
    }

    try {
      await sendBatchUpdateOnce(accessToken, form.safeFormId, chunkRequests);
      itemIndex = simulatedCursor;
      embeddedVisualQuestionCount += chunkImageCount;
    } catch (err) {
      if (err instanceof WorkspaceUnauthorizedError) throw err;
      lastImageBatchError = err instanceof Error ? err.message : String(err);
      // Isolate the failure to individual items instead of losing the whole quiz's images
      for (const idx of slice) {
        await commitQuestionWithPerItemFallback(idx);
      }
    }
  }

  return {
    formId: form.formId,
    editUrl: `https://docs.google.com/forms/d/${form.safeFormId}/edit`,
    responderUrl:
      form.responderUri || `https://docs.google.com/forms/d/${form.safeFormId}/viewform`,
    uploadedFigureCount: embeddedVisualQuestionCount,
    expectedFigureCount,
    figuresFallbackSkipped: embeddedVisualQuestionCount < expectedFigureCount,
    imageWarning:
      embeddedVisualQuestionCount < expectedFigureCount
        ? lastImageBatchError ||
          uploadErrorReason ||
          'تعذر جلب بعض الصور من Google Drive تلقائياً بواسطة Google Forms.'
        : undefined,
  };
}
