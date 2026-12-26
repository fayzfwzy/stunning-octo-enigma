import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCheck2,
  FileText,
  FileUp,
  Loader2,
  Lock,
  Plus,
  Presentation,
  RefreshCw,
  Square,
  UserCheck,
} from 'lucide-react';
import { AppsScriptPanel } from './components/AppsScriptPanel';
import { FigureCropModal } from './components/FigureCropModal';
import { MathFormulasSection } from './components/MathFormulasSection';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useAppAuth } from './components/PasswordGate';
import { PWAInstallButton } from './components/PWAInstallButton';
import { QuestionCard } from './components/QuestionCard';
import {
  WorkspaceActionType,
  WorkspaceConfirmModal,
} from './components/WorkspaceConfirmModal';
import { buildGroup12QuizQuestions } from './data/group12Quiz';
import { buildGroup23QuizQuestions } from './data/group23Quiz';
import { buildGroup24QuizQuestions } from './data/group24Quiz';
import { buildGroup25QuizQuestions } from './data/group25Quiz';
import { buildGroup26QuizQuestions } from './data/group26Quiz';
import { buildGroup27QuizQuestions } from './data/group27Quiz';
import { buildGroup28QuizQuestions } from './data/group28Quiz';
import { buildGroup29QuizQuestions } from './data/group29Quiz';
import { buildGroup30QuizQuestions } from './data/group30Quiz';
import { buildGroup31QuizQuestions } from './data/group31Quiz';
import { buildGroup32QuizQuestions } from './data/group32Quiz';
import { buildGroup33QuizQuestions } from './data/group33Quiz';
import { buildSampleQuizQuestions } from './data/sampleQuiz';
import type {
  ExtractedQuestion,
  FigureBoundingBox,
  PageAnalysisStatus,
  PageRenderData,
  QuizSettings,
} from './types/quiz';
import { generateGoogleAppsScript } from './utils/appsScriptGenerator';
import { normalizeArabicMathMarkup } from './utils/arabicMath';
import { copyTextToClipboard } from './utils/clipboard';
import { downloadQuizAsPowerPoint } from './utils/pptxExporter';
import {
  clearWorkspaceAccessToken,
  formatWorkspaceAuthError,
  initWorkspaceAuth,
  signInWithGoogleWorkspace,
  signOutGoogleWorkspace,
} from './utils/googleWorkspaceAuth';
import {
  createGoogleFormQuizDirectly,
  FormCreateResult,
  ScriptUploadResult,
  uploadScriptToGoogleDrive,
  WorkspaceUnauthorizedError,
} from './utils/googleWorkspaceApi';
import {
  cropFigureFromPage,
  openPdfDocument,
  PdfDocumentHandle,
  renderSinglePdfPage,
} from './utils/pdfProcessor';

const DEFAULT_SETTINGS: QuizSettings = {
  title: 'اختبار إلكتروني في الرياضيات',
  headerAuthorText: 'إعداد \\ أ-فايز فوزي',
  requireStudentName: true,
  studentNamePrompt: 'اسم الطالب',
  defaultPoints: 1,
  placeFigureBelowQuestion: true,
  shuffleQuestions: false,
  showCorrectAnswersImmediately: true,
};

interface AnalyzedQuestionPayload {
  pageNumber?: number;
  questionNumber: string;
  questionText: string;
  hasFigure: boolean;
  figureType: 'geometry' | 'graph' | 'table' | 'none';
  figureBox?: FigureBoundingBox;
  choices: string[];
  correctChoiceIndex: number;
  detailedExplanation: string;
}

interface AnalyzedPageResponse {
  pageNumber: number;
  attempts: number;
  detectedTitle?: string;
  questions: AnalyzedQuestionPayload[];
}

interface AnalyzedBatchResponse {
  attempts: number;
  detectedTitle?: string;
  questions: AnalyzedQuestionPayload[];
}

export default function App() {
  const { authToken, lockApp } = useAppAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cancelAnalysisRef = useRef(false);

  const [settings, setSettings] = useState<QuizSettings>(DEFAULT_SETTINGS);
  const [pdfFileName, setPdfFileName] = useState<string>('');
  const [pages, setPages] = useState<PageRenderData[]>([]);
  const [pageStatuses, setPageStatuses] = useState<PageAnalysisStatus[]>([]);
  const [questions, setQuestions] = useState<ExtractedQuestion[]>([]);

  const [isDragging, setIsDragging] = useState(false);
  const [isReadingPdf, setIsReadingPdf] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loadingAttachedPdf, setLoadingAttachedPdf] = useState(false);
  const [loadingGroup12, setLoadingGroup12] = useState(false);
  const [loadingGroup23, setLoadingGroup23] = useState(false);
  const [loadingGroup24, setLoadingGroup24] = useState(false);
  const [loadingGroup25, setLoadingGroup25] = useState(false);
  const [loadingGroup26, setLoadingGroup26] = useState(false);
  const [loadingGroup27, setLoadingGroup27] = useState(false);
  const [loadingGroup28, setLoadingGroup28] = useState(false);
  const [loadingGroup29, setLoadingGroup29] = useState(false);
  const [loadingGroup30, setLoadingGroup30] = useState(false);
  const [loadingGroup31, setLoadingGroup31] = useState(false);
  const [loadingGroup32, setLoadingGroup32] = useState(false);
  const [loadingGroup33, setLoadingGroup33] = useState(false);
  const [loadingSample, setLoadingSample] = useState(false);
  const [isExportingPptx, setIsExportingPptx] = useState(false);
  const [copiedDirect, setCopiedDirect] = useState(false);
  const [copiedSignal, setCopiedSignal] = useState<{ count: number; source: string } | null>(null);
  const copiedTimerRef = useRef<number | null>(null);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [cropTargetQuestion, setCropTargetQuestion] = useState<ExtractedQuestion | null>(null);

  const [workspaceUser, setWorkspaceUser] = useState<User | null>(null);
  const [workspaceToken, setWorkspaceToken] = useState<string | null>(null);
  const [isSigningInWorkspace, setIsSigningInWorkspace] = useState(false);
  const [workspaceAuthNotice, setWorkspaceAuthNotice] = useState<string | null>(null);

  const [pendingWorkspaceAction, setPendingWorkspaceAction] =
    useState<WorkspaceActionType | null>(null);
  const [isUploadingWorkspace, setIsUploadingWorkspace] = useState(false);
  const [uploadResult, setUploadResult] = useState<ScriptUploadResult | null>(null);
  const [formResult, setFormResult] = useState<FormCreateResult | null>(null);
  const [workspaceError, setWorkspaceError] = useState<string | null>(null);

  const initialAutoLoadedRef = useRef(false);
  const hasUserActionRef = useRef(false);

  useEffect(() => {
    const unsubscribe = initWorkspaceAuth(
      (signedInUser, accessToken) => {
        setWorkspaceUser(signedInUser);
        setWorkspaceToken(accessToken);
      },
      () => {
        setWorkspaceUser(null);
        setWorkspaceToken(null);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (initialAutoLoadedRef.current) return;
    initialAutoLoadedRef.current = true;
    let cancelled = false;
    (async () => {
      try {
        const group33 = await buildGroup33QuizQuestions();
        if (cancelled || hasUserActionRef.current) return;
        setPdfFileName('شرح_بنك_المنصف_المجموعة_33.pdf');
        setPageStatuses([
          {
            pageNumber: 1,
            status: 'done',
            attempts: 1,
            questionCount: group33.length,
          },
        ]);
        setSettings((s) => ({
          ...s,
          title: 'تجميعات المنصف المجموعة ٣٣ (من ١٥٣٧ – ١٥٨٤)',
          headerAuthorText: 'إعداد \\ أ-فايز فوزي',
        }));
        setQuestions(group33);
      } catch {
        // Ignore auto-load fallback error
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleWorkspaceSignIn = async (): Promise<string | null> => {
    setIsSigningInWorkspace(true);
    setWorkspaceAuthNotice(null);
    try {
      const res = await signInWithGoogleWorkspace();
      if (res) {
        setWorkspaceUser(res.user);
        setWorkspaceToken(res.accessToken);
        return res.accessToken;
      }
      return null;
    } catch (err) {
      console.error('Google Workspace sign-in error:', err);
      const formatted = formatWorkspaceAuthError(err);
      setWorkspaceAuthNotice(formatted.userMessage);
      return null;
    } finally {
      setIsSigningInWorkspace(false);
    }
  };

  const handleWorkspaceSignOut = async () => {
    await signOutGoogleWorkspace();
    setWorkspaceUser(null);
    setWorkspaceToken(null);
  };

  const handleWorkspaceSessionExpired = (message: string) => {
    clearWorkspaceAccessToken();
    setWorkspaceToken(null);
    setWorkspaceAuthNotice(message);
  };

  const handleRequestWorkspaceAction = async (action: WorkspaceActionType) => {
    if (questions.length === 0 || isUploadingWorkspace) return;
    setWorkspaceError(null);

    if (workspaceToken && workspaceUser) {
      setPendingWorkspaceAction(action);
      return;
    }

    const token = await handleWorkspaceSignIn();
    if (token) {
      setPendingWorkspaceAction(action);
    } else {
      document.getElementById('apps-script')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExecuteConfirmedWorkspaceAction = async () => {
    if (!pendingWorkspaceAction || !workspaceToken) return;
    const action = pendingWorkspaceAction;
    setIsUploadingWorkspace(true);
    setWorkspaceError(null);

    try {
      if (action === 'upload_script') {
        const res = await uploadScriptToGoogleDrive({
          accessToken: workspaceToken,
          scriptCode,
          quizTitle: settings.title,
        });
        setUploadResult(res);
      } else {
        const res = await createGoogleFormQuizDirectly({
          accessToken: workspaceToken,
          questions,
          settings,
        });
        setFormResult(res);
      }
      setPendingWorkspaceAction(null);
      document.getElementById('apps-script')?.scrollIntoView({ behavior: 'smooth' });
    } catch (err) {
      setPendingWorkspaceAction(null);
      if (err instanceof WorkspaceUnauthorizedError) {
        handleWorkspaceSessionExpired(err.message);
      } else {
        setWorkspaceError(
          err instanceof Error ? err.message : 'حدث خطأ أثناء الاتصال بخدمات Google.'
        );
      }
      document.getElementById('apps-script')?.scrollIntoView({ behavior: 'smooth' });
    } finally {
      setIsUploadingWorkspace(false);
    }
  };

  const scriptCode = useMemo(
    () => generateGoogleAppsScript(questions, settings),
    [questions, settings]
  );

  const figureCount = useMemo(
    () => questions.filter((q) => q.hasFigure && q.figureDataUrl).length,
    [questions]
  );

  const totalPoints = useMemo(
    () => questions.reduce((acc, q) => acc + (q.points || settings.defaultPoints), 0),
    [questions, settings.defaultPoints]
  );

  const analyzeSinglePageWithRetry = async (
    page: PageRenderData,
    maxClientRetries = 2
  ): Promise<AnalyzedPageResponse> => {
    let lastError: unknown;
    for (let attempt = 1; attempt <= maxClientRetries; attempt++) {
      setPageStatuses((prev) =>
        prev.map((st) =>
          st.pageNumber === page.pageNumber
            ? { ...st, status: 'processing', attempts: attempt, errorMessage: undefined }
            : st
        )
      );

      try {
        const res = await fetch('/api/analyze-page', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
          },
          body: JSON.stringify({
            pageNumber: page.pageNumber,
            imageDataUrl: page.imageDataUrl,
            extractedText: page.extractedText,
          }),
        });

        const payload = (await res.json()) as AnalyzedPageResponse & { error?: string };
        if (res.status === 401) {
          lockApp();
          throw new Error(payload.error || 'انتهت الجلسة، يرجى إدخال كلمة المرور.');
        }
        if (!res.ok) {
          throw new Error(payload.error || `فشل التحليل برمز ${res.status}`);
        }
        return payload;
      } catch (err) {
        lastError = err;
        if (attempt < maxClientRetries) {
          await new Promise((r) => setTimeout(r, 1000 * attempt));
          continue;
        }
      }
    }
    throw lastError;
  };

  const analyzeBatchWithRetry = async (
    batchPages: PageRenderData[],
    maxClientRetries = 2
  ): Promise<AnalyzedBatchResponse> => {
    const batchNums = new Set(batchPages.map((p) => p.pageNumber));
    let lastError: unknown;

    for (let attempt = 1; attempt <= maxClientRetries; attempt++) {
      setPageStatuses((prev) =>
        prev.map((st) =>
          batchNums.has(st.pageNumber)
            ? { ...st, status: 'processing', attempts: attempt, errorMessage: undefined }
            : st
        )
      );

      try {
        const res = await fetch('/api/analyze-batch', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
          },
          body: JSON.stringify({
            pages: batchPages.map((p) => ({
              pageNumber: p.pageNumber,
              imageDataUrl: p.imageDataUrl,
              extractedText: p.extractedText,
            })),
          }),
        });

        const payload = (await res.json()) as AnalyzedBatchResponse & { error?: string };
        if (res.status === 401) {
          lockApp();
          throw new Error(payload.error || 'انتهت الجلسة، يرجى إدخال كلمة المرور.');
        }
        if (!res.ok) {
          throw new Error(payload.error || `فشل التحليل برمز ${res.status}`);
        }
        return payload;
      } catch (err) {
        lastError = err;
        if (attempt < maxClientRetries) {
          await new Promise((r) => setTimeout(r, 1000 * attempt));
          continue;
        }
      }
    }

    throw lastError;
  };

  const mapQuestionsWithCrops = async (
    pageLookup: Map<number, PageRenderData>,
    fallbackPageNumber: number,
    analyzedQuestions: AnalyzedQuestionPayload[]
  ): Promise<ExtractedQuestion[]> => {
    const mapped: ExtractedQuestion[] = [];
    for (let i = 0; i < analyzedQuestions.length; i++) {
      const q = analyzedQuestions[i];
      const targetPageNum =
        typeof q.pageNumber === 'number' && pageLookup.has(q.pageNumber)
          ? q.pageNumber
          : fallbackPageNumber;
      const sourcePage = pageLookup.get(targetPageNum);
      let figureDataUrl: string | undefined;

      if (q.hasFigure && q.figureBox && sourcePage) {
        try {
          figureDataUrl = await cropFigureFromPage(sourcePage.imageDataUrl, q.figureBox);
        } catch {
          figureDataUrl = undefined;
        }
      }

      mapped.push({
        id: `p${targetPageNum}-q${i + 1}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        pageNumber: targetPageNum,
        questionNumber: q.questionNumber || String(i + 1),
        questionText: normalizeArabicMathMarkup(q.questionText),
        hasFigure: Boolean(q.hasFigure && figureDataUrl),
        figureType: q.hasFigure && figureDataUrl ? q.figureType : 'none',
        figureBox: q.figureBox,
        figureDataUrl,
        choices: q.choices.map((c) => normalizeArabicMathMarkup(c)),
        correctChoiceIndex: q.correctChoiceIndex,
        detailedExplanation: normalizeArabicMathMarkup(q.detailedExplanation),
        points: settings.defaultPoints,
      });
    }
    return mapped;
  };

  const processPdfFile = async (file: File) => {
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setGlobalError('يرجى اختيار ملف بصيغة PDF فقط.');
      return;
    }

    hasUserActionRef.current = true;
    cancelAnalysisRef.current = false;
    setGlobalError(null);
    setPdfFileName(file.name);
    setIsReadingPdf(true);
    setQuestions([]);
    setPageStatuses([]);
    setPages([]);

    let pdfHandle: PdfDocumentHandle | null = null;

    try {
      const handle = await openPdfDocument(file);
      pdfHandle = handle;
      const { pdf, totalPages } = handle;

      const initialStatuses: PageAnalysisStatus[] = Array.from(
        { length: totalPages },
        (_, idx) => ({
          pageNumber: idx + 1,
          status: 'pending',
          attempts: 0,
          questionCount: 0,
        })
      );
      setPageStatuses(initialStatuses);
      setIsReadingPdf(false);
      setIsAnalyzing(true);

      const renderedPages: PageRenderData[] = [];
      const pageLookup = new Map<number, PageRenderData>();
      const collectedQuestions: ExtractedQuestion[] = [];
      let titleApplied = false;
      const BATCH_SIZE = 3;

      for (let start = 1; start <= totalPages; start += BATCH_SIZE) {
        if (cancelAnalysisRef.current) {
          break;
        }

        const end = Math.min(totalPages, start + BATCH_SIZE - 1);
        const batchPages: PageRenderData[] = [];

        for (let pNum = start; pNum <= end; pNum++) {
          if (cancelAnalysisRef.current) break;
          setPageStatuses((prev) =>
            prev.map((st) =>
              st.pageNumber === pNum
                ? { ...st, status: 'processing', attempts: 1, errorMessage: undefined }
                : st
            )
          );
          const rendered = await renderSinglePdfPage(pdf, pNum);
          batchPages.push(rendered);
          renderedPages.push(rendered);
          pageLookup.set(rendered.pageNumber, rendered);
        }

        setPages([...renderedPages]);
        if (cancelAnalysisRef.current || batchPages.length === 0) {
          break;
        }

        try {
          const analyzed = await analyzeBatchWithRetry(batchPages, 2);
          if (cancelAnalysisRef.current) {
            break;
          }
          if (!titleApplied && analyzed.detectedTitle && analyzed.detectedTitle.trim()) {
            setSettings((prev) => ({
              ...prev,
              title: analyzed.detectedTitle!.trim(),
            }));
            titleApplied = true;
          }

          const batchQuestions = await mapQuestionsWithCrops(
            pageLookup,
            batchPages[0].pageNumber,
            analyzed.questions
          );
          collectedQuestions.push(...batchQuestions);
          collectedQuestions.sort((a, b) => a.pageNumber - b.pageNumber);
          setQuestions([...collectedQuestions]);

          const countsByPage = new Map<number, number>();
          for (const q of batchQuestions) {
            countsByPage.set(q.pageNumber, (countsByPage.get(q.pageNumber) || 0) + 1);
          }

          const batchNums = new Set(batchPages.map((p) => p.pageNumber));
          setPageStatuses((prev) =>
            prev.map((st) =>
              batchNums.has(st.pageNumber)
                ? {
                    ...st,
                    status: 'done',
                    questionCount: countsByPage.get(st.pageNumber) || 0,
                    errorMessage: undefined,
                  }
                : st
            )
          );
        } catch {
          // If a multi-page batch fails, automatically fall back page-by-page
          for (const page of batchPages) {
            if (cancelAnalysisRef.current) break;
            try {
              const analyzed = await analyzeSinglePageWithRetry(page, 2);
              if (cancelAnalysisRef.current) break;
              if (!titleApplied && analyzed.detectedTitle && analyzed.detectedTitle.trim()) {
                setSettings((prev) => ({
                  ...prev,
                  title: analyzed.detectedTitle!.trim(),
                }));
                titleApplied = true;
              }
              const pageQuestions = await mapQuestionsWithCrops(
                pageLookup,
                page.pageNumber,
                analyzed.questions
              );
              collectedQuestions.push(...pageQuestions);
              collectedQuestions.sort((a, b) => a.pageNumber - b.pageNumber);
              setQuestions([...collectedQuestions]);
              setPageStatuses((prev) =>
                prev.map((st) =>
                  st.pageNumber === page.pageNumber
                    ? {
                        ...st,
                        status: 'done',
                        questionCount: pageQuestions.length,
                        errorMessage: undefined,
                      }
                    : st
                )
              );
            } catch (pageErr) {
              const errMsg =
                pageErr instanceof Error ? pageErr.message : 'تعذر تحليل هذه الصفحة.';
              setPageStatuses((prev) =>
                prev.map((st) =>
                  st.pageNumber === page.pageNumber
                    ? { ...st, status: 'error', errorMessage: errMsg }
                    : st
                )
              );
              setGlobalError(errMsg);
            }
          }
        }
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'حدث خطأ أثناء قراءة ملف PDF.';
      setGlobalError(msg);
    } finally {
      if (pdfHandle) {
        try {
          await pdfHandle.close();
        } catch {
          // Ignore cleanup error
        }
      }
      setIsReadingPdf(false);
      setIsAnalyzing(false);
    }
  };

  const handleLoadAttachedPdf = async () => {
    hasUserActionRef.current = true;
    setLoadingAttachedPdf(true);
    setGlobalError(null);
    document.getElementById('setup')?.scrollIntoView({ behavior: 'smooth' });
    try {
      const response = await fetch('/assets/aistudio/33_____________7a843b51.pdf');
      if (!response.ok) {
        throw new Error('تعذر تحميل ملف PDF المرفق.');
      }
      const blob = await response.blob();
      const attachedFile = new File([blob], '33 المنصف.pdf', {
        type: 'application/pdf',
      });
      setLoadingAttachedPdf(false);
      await processPdfFile(attachedFile);
    } catch (err) {
      setLoadingAttachedPdf(false);
      setGlobalError(
        err instanceof Error ? err.message : 'تعذر فتح ملف المجموعة ٣٣ المرفق.'
      );
    }
  };

  const handleRetryPage = async (pageNumber: number) => {
    const page = pages.find((p) => p.pageNumber === pageNumber);
    if (!page) return;
    setGlobalError(null);

    try {
      const analyzed = await analyzeSinglePageWithRetry(page, 2);
      const pageQuestions = await mapQuestionsWithCrops(
        new Map([[page.pageNumber, page]]),
        page.pageNumber,
        analyzed.questions
      );

      setQuestions((prev) => {
        const withoutPage = prev.filter((q) => q.pageNumber !== pageNumber);
        const merged = [...withoutPage, ...pageQuestions];
        merged.sort((a, b) => a.pageNumber - b.pageNumber);
        return merged;
      });

      setPageStatuses((prev) =>
        prev.map((st) =>
          st.pageNumber === pageNumber
            ? {
                ...st,
                status: 'done',
                questionCount: pageQuestions.length,
                errorMessage: undefined,
              }
            : st
        )
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'تعذر إعادة تحليل الصفحة.';
      setPageStatuses((prev) =>
        prev.map((st) =>
          st.pageNumber === pageNumber ? { ...st, status: 'error', errorMessage: msg } : st
        )
      );
      setGlobalError(msg);
    }
  };

  const handleLoadGroup33 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup33(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group33 = await buildGroup33QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_33.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group33.length,
        },
      ]);
      setQuestions(group33);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٣٣ (من ١٥٣٧ – ١٥٨٤)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٣٣.');
    } finally {
      setLoadingGroup33(false);
    }
  };

  const handleLoadGroup32 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup32(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group32 = await buildGroup32QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_32.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group32.length,
        },
      ]);
      setQuestions(group32);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٣٢ (من ١٤٨٩ – ١٥٣٦)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٣٢.');
    } finally {
      setLoadingGroup32(false);
    }
  };

  const handleLoadGroup31 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup31(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group31 = await buildGroup31QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_31.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group31.length,
        },
      ]);
      setQuestions(group31);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٣١ (من ١٤٤١ – ١٤٨٨)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٣١.');
    } finally {
      setLoadingGroup31(false);
    }
  };

  const handleLoadGroup30 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup30(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group30 = await buildGroup30QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_30.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group30.length,
        },
      ]);
      setQuestions(group30);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٣٠ (من ١٣٩٣ – ١٤٤٠)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٣٠.');
    } finally {
      setLoadingGroup30(false);
    }
  };

  const handleLoadGroup29 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup29(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group29 = await buildGroup29QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_29.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group29.length,
        },
      ]);
      setQuestions(group29);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٢٩ (من ١٣٤٥ – ١٣٩٢)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٢٩.');
    } finally {
      setLoadingGroup29(false);
    }
  };

  const handleLoadGroup28 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup28(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group28 = await buildGroup28QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_28.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group28.length,
        },
      ]);
      setQuestions(group28);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٢٨ (من ١٢٩٧ – ١٣٤٤)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٢٨.');
    } finally {
      setLoadingGroup28(false);
    }
  };

  const handleLoadGroup27 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup27(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group27 = await buildGroup27QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_27.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group27.length,
        },
      ]);
      setQuestions(group27);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٢٧ (من ١٢٤٩ – ١٢٩٦)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٢٧.');
    } finally {
      setLoadingGroup27(false);
    }
  };

  const handleLoadGroup26 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup26(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group26 = await buildGroup26QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_26.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group26.length,
        },
      ]);
      setQuestions(group26);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٢٦ (من ١٢٠١ – ١٢٤٨)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٢٦.');
    } finally {
      setLoadingGroup26(false);
    }
  };

  const handleLoadGroup25 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup25(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group25 = await buildGroup25QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_25.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group25.length,
        },
      ]);
      setQuestions(group25);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٢٥ (من ١١٥٣ – ١٢٠٠)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٢٥.');
    } finally {
      setLoadingGroup25(false);
    }
  };

  const handleLoadGroup24 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup24(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group24 = await buildGroup24QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_24.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group24.length,
        },
      ]);
      setQuestions(group24);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٢٤ (من ١١٠٥ – ١١٥٢)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٢٤.');
    } finally {
      setLoadingGroup24(false);
    }
  };

  const handleLoadGroup23 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup23(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group23 = await buildGroup23QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_23.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group23.length,
        },
      ]);
      setQuestions(group23);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ٢٣ (من ١٠٥٧ – ١١٠٤)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل اختبار المجموعة ٢٣.');
    } finally {
      setLoadingGroup23(false);
    }
  };

  const handleLoadGroup12 = async () => {
    hasUserActionRef.current = true;
    setLoadingGroup12(true);
    setGlobalError(null);
    setUploadResult(null);
    setFormResult(null);
    try {
      const group12 = await buildGroup12QuizQuestions();
      setPdfFileName('شرح_بنك_المنصف_المجموعة_12.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: group12.length,
        },
      ]);
      setQuestions(group12);
      setSettings((prev) => ({
        ...prev,
        title: 'تجميعات المنصف المجموعة ١٢ (من ٥٢٩ – ٥٧٦)',
        headerAuthorText: 'إعداد \\ أ-فايز فوزي',
      }));
      document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth' });
    } catch {
      setGlobalError('تعذر تحميل الاختبار الثاني (المجموعة ١٢).');
    } finally {
      setLoadingGroup12(false);
    }
  };

  const handleLoadSample = async () => {
    hasUserActionRef.current = true;
    setLoadingSample(true);
    setGlobalError(null);
    try {
      const sample = await buildSampleQuizQuestions();
      setPdfFileName('نموذج_اختبار_رياضيات_تجريبي.pdf');
      setPages([]);
      setPageStatuses([
        {
          pageNumber: 1,
          status: 'done',
          attempts: 1,
          questionCount: sample.length,
        },
      ]);
      setQuestions(sample);
      setSettings((prev) => ({
        ...prev,
        title: 'اختبار إلكتروني في الرياضيات (الأسس والجذور والكسور والهندسة)',
      }));
    } catch {
      setGlobalError('تعذر تحميل النموذج التجريبي.');
    } finally {
      setLoadingSample(false);
    }
  };

  const handleExportPowerPoint = async () => {
    if (questions.length === 0 || isExportingPptx) return;
    setIsExportingPptx(true);
    setGlobalError(null);
    try {
      await downloadQuizAsPowerPoint(questions, settings);
    } catch (err) {
      setGlobalError(
        err instanceof Error ? err.message : 'تعذر تصدير ملف PowerPoint (.pptx).'
      );
    } finally {
      setIsExportingPptx(false);
    }
  };

  const markCopied = (sourceLabel: string) => {
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
    }
    setCopiedDirect(true);
    setCopiedSignal((prev) => ({ count: (prev?.count || 0) + 1, source: sourceLabel }));
    copiedTimerRef.current = window.setTimeout(() => {
      setCopiedDirect(false);
      copiedTimerRef.current = null;
    }, 5000);
  };

  const handleDirectCopyScript = async (sourceLabel = 'اللوحة الرئيسية') => {
    if (questions.length === 0) return;
    const ok = await copyTextToClipboard(scriptCode);
    if (ok) {
      markCopied(sourceLabel);
    } else {
      setGlobalError('تعذر النسخ التلقائي من المتصفح، يمكنك استخدام زر تحميل Code.gs.');
    }
  };

  const handleDirectDownloadScript = () => {
    if (questions.length === 0) return;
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

  const handleVerifyQuestion = async (question: ExtractedQuestion) => {
    setVerifyingId(question.id);
    setGlobalError(null);
    try {
      const res = await fetch('/api/verify-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({
          questionText: question.questionText,
          choices: question.choices,
          figureDataUrl: question.figureDataUrl,
        }),
      });
      const data = (await res.json()) as {
        correctChoiceIndex: number;
        detailedExplanation: string;
        error?: string;
      };
      if (res.status === 401) {
        lockApp();
        throw new Error(data.error || 'انتهت الجلسة، يرجى إدخال كلمة المرور.');
      }
      if (!res.ok) {
        throw new Error(data.error || 'تعذر التحقق من السؤال.');
      }
      setQuestions((prev) =>
        prev.map((q) =>
          q.id === question.id
            ? {
                ...q,
                correctChoiceIndex: data.correctChoiceIndex,
                detailedExplanation: normalizeArabicMathMarkup(data.detailedExplanation),
                verifiedByUser: true,
              }
            : q
        )
      );
    } catch (err) {
      setGlobalError(
        err instanceof Error ? err.message : 'حدث خطأ أثناء إعادة التحقق من الحل.'
      );
    } finally {
      setVerifyingId(null);
    }
  };

  const handleMoveQuestion = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= questions.length) return;
    setQuestions((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const handleAddBlankQuestion = () => {
    const nextNum = String(questions.length + 1);
    const newQ: ExtractedQuestion = {
      id: `manual-${Date.now()}`,
      pageNumber: 1,
      questionNumber: nextNum,
      questionText: 'اكتب نص السؤال هنا...',
      hasFigure: false,
      figureType: 'none',
      choices: ['الخيار أ', 'الخيار ب', 'الخيار ج', 'الخيار د'],
      correctChoiceIndex: 0,
      detailedExplanation: 'اكتب خطوات الحل التفصيلية هنا...',
      points: settings.defaultPoints,
    };
    setQuestions((prev) => [...prev, newQ]);
  };

  const cropPageData = cropTargetQuestion
    ? pages.find((p) => p.pageNumber === cropTargetQuestion.pageNumber)
    : undefined;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
          {/* Zone 1: Single-line Brand Title */}
          <a
            href="#setup"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            محوّل الاختبارات الذكي
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#setup"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              إعداد الاختبار
            </a>
            <a
              href="#questions"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              الأسئلة والحلول
            </a>
            <a
              href="#apps-script"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              سكريبت Google Apps
            </a>
            <a
              href="#math-examples"
              className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              الصيغ الرياضية
            </a>
          </nav>

          {/* Zone 3: Install App, Lock & Primary Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={lockApp}
              title="قفل التطبيق"
              aria-label="قفل التطبيق"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
            >
              <Lock className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">قفل</span>
            </button>
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#172554] whitespace-nowrap shrink-0"
            >
              <FileUp className="h-4 w-4" />
              <span>رفع ملف PDF</span>
            </button>
          </div>
        </div>
      </header>

      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) processPdfFile(file);
          e.target.value = '';
        }}
      />

      <main className="mx-auto max-w-[1200px] space-y-8 px-6 py-8">
        {/* Hero / Setup & PDF Upload Section */}
        <section id="setup" className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {/* Upload Dropzone Column */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>تحليل PDF التعليمي</span>
                <span aria-hidden="true">·</span>
                <span>Google Forms Quiz</span>
                <span aria-hidden="true">·</span>
                <span>Google Apps Script</span>
              </div>
              <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl text-balance">
                تحويل ملفات PDF إلى اختبارات Google Forms مع الحل والشرح التفصيلي
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                ارفع ملف الأسئلة ليقوم النظام بقراءته سؤالاً بسؤال بالترتيب الدقيق، وقص الرسومات الهندسية والبيانية تلقائياً أسفل السؤال قبل الخيارات، وحل المسائل الرياضية بالشرح الكامل في مفتاح الإجابة.
              </p>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files?.[0];
                if (file) processPdfFile(file);
              }}
              className={`mt-6 flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition-colors ${
                isDragging
                  ? 'border-[#1E3A8A] bg-[#1E3A8A]/5'
                  : 'border-slate-300 bg-slate-50/70 hover:border-slate-400'
              }`}
            >
              {loadingAttachedPdf || isReadingPdf || isAnalyzing ? (
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-[#1E3A8A]" />
                  <div className="text-sm font-semibold text-slate-900 tabular-nums">
                    {loadingAttachedPdf
                      ? 'جارٍ تحميل الملف المرفق (المجموعة ٣٣)...'
                      : isReadingPdf
                        ? 'جارٍ فتح ملف PDF وتجهيز الصفحات...'
                        : `جارٍ قراءة وتحليل الأسئلة وقص الأشكال (${pageStatuses.filter((p) => p.status === 'done').length} من ${pageStatuses.length} صفحة)...`}
                  </div>
                  <p className="text-xs text-slate-500">
                    تظهر الأسئلة المستخرجة والحلول أسفل الصفحة فور انتهاء كل دفعة من الصفحات
                  </p>
                  {isAnalyzing && (
                    <button
                      type="button"
                      onClick={() => {
                        cancelAnalysisRef.current = true;
                      }}
                      className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                      <span>إيقاف التحليل والاحتفاظ بما تم استخراجه</span>
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <FileText className="h-9 w-9 text-[#1E3A8A]" />
                  <div className="mt-3 text-sm font-semibold text-slate-900">
                    اسحب ملف PDF التعليمي وأفلته هنا، أو اختر الملف من جهازك
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    يدعم المعادلات والأسس والجذور والكسور والجداول والرسومات الهندسية والبيانية
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172554] whitespace-nowrap shrink-0"
                    >
                      <FileUp className="h-4 w-4" />
                      <span>اختيار ملف PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup33}
                      disabled={loadingGroup33}
                      className="inline-flex items-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup33
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٣٣ المرفقة (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup32}
                      disabled={loadingGroup32}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup32
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٣٢ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup31}
                      disabled={loadingGroup31}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup31
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٣١ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup30}
                      disabled={loadingGroup30}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup30
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٣٠ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup29}
                      disabled={loadingGroup29}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup29
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٢٩ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup28}
                      disabled={loadingGroup28}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup28
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٢٨ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup27}
                      disabled={loadingGroup27}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup27
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٢٧ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup26}
                      disabled={loadingGroup26}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup26
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٢٦ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup25}
                      disabled={loadingGroup25}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup25
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٢٥ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup24}
                      disabled={loadingGroup24}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup24
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٢٤ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup23}
                      disabled={loadingGroup23}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup23
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ٢٣ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadGroup12}
                      disabled={loadingGroup12}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <FileCheck2 className="h-4 w-4" />
                      <span>
                        {loadingGroup12
                          ? 'جارٍ التحميل...'
                          : 'المجموعة ١٢ (٤٨ سؤالاً)'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadAttachedPdf}
                      disabled={loadingAttachedPdf}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#1E3A8A]/30 bg-[#1E3A8A]/5 px-4 py-2.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:bg-[#1E3A8A]/10 whitespace-nowrap shrink-0"
                    >
                      <FileText className="h-4 w-4" />
                      <span>
                        {loadingAttachedPdf
                          ? 'جارٍ فتح الملف...'
                          : 'تحليل PDF المرفق بالذكاء الاصطناعي'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleLoadSample}
                      disabled={loadingSample}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>
                        {loadingSample ? 'جارٍ التحميل...' : 'معاينة نموذج رياضيات تجريبي'}
                      </span>
                    </button>
                  </div>
                </>
              )}
            </div>

            {pdfFileName && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
                <span>
                  الملف الحالي: <strong className="text-slate-900">{pdfFileName}</strong>
                </span>
                <span>
                  {questions.length} سؤال · {figureCount} شكل · {totalPoints} درجة إجمالية
                </span>
              </div>
            )}
          </div>

          {/* Quiz Configuration Column */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">إعدادات الاختبار الإلكتروني</h2>
              <p className="mt-1 text-xs text-slate-500">
                تُطبق هذه الإعدادات مباشرة في رأس Google Forms وفي سكريبت Google Apps.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    عنوان الاختبار
                  </label>
                  <input
                    type="text"
                    value={settings.title}
                    onChange={(e) => setSettings({ ...settings, title: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    عبارة أول الاختبار (الإعداد)
                  </label>
                  <input
                    type="text"
                    value={settings.headerAuthorText}
                    onChange={(e) =>
                      setSettings({ ...settings, headerAuthorText: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-[#1E3A8A] focus:border-[#1E3A8A] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      سؤال الاسم الإجباري
                    </label>
                    <input
                      type="text"
                      value={settings.studentNamePrompt}
                      onChange={(e) =>
                        setSettings({ ...settings, studentNamePrompt: e.target.value })
                      }
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-[#1E3A8A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      الدرجة الافتراضية للسؤال
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={settings.defaultPoints}
                      onChange={(e) => {
                        const pts = Math.max(1, Number(e.target.value) || 1);
                        setSettings({ ...settings, defaultPoints: pts });
                      }}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm tabular-nums text-slate-900 focus:border-[#1E3A8A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.requireStudentName}
                      onChange={(e) =>
                        setSettings({ ...settings, requireStudentName: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-slate-300 accent-[#1E3A8A]"
                    />
                    <span>بدء الاختبار بسؤال إجباري «اسم الطالب» بدون درجة</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.placeFigureBelowQuestion}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          placeFigureBelowQuestion: e.target.checked,
                        })
                      }
                      className="h-4 w-4 rounded border-slate-300 accent-[#1E3A8A]"
                    />
                    <span>وضع الأشكال الهندسية والبيانية أسفل السؤال قبل الخيارات</span>
                  </label>

                  <label className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.shuffleQuestions}
                      onChange={(e) =>
                        setSettings({ ...settings, shuffleQuestions: e.target.checked })
                      }
                      className="h-4 w-4 rounded border-slate-300 accent-[#1E3A8A]"
                    />
                    <span>ترتيب الأسئلة عشوائياً (يُنصح بإبقائه مغلقاً للحفاظ على الترتيب)</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => handleDirectCopyScript('لوحة الإعدادات')}
                disabled={questions.length === 0}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors disabled:opacity-45 whitespace-nowrap ${
                  copiedDirect
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-[#1E3A8A] bg-[#1E3A8A] text-white hover:bg-[#172554]'
                }`}
              >
                {copiedDirect ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copiedDirect ? 'تم نسخ السكريبت بنجاح' : 'نسخ السكريبت مباشر'}</span>
              </button>
              <button
                type="button"
                onClick={handleDirectDownloadScript}
                disabled={questions.length === 0}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" />
                <span>تحميل Code.gs</span>
              </button>
              <a
                href="#apps-script"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
              >
                <span>عرض الكود</span>
              </a>
            </div>
          </div>
        </section>

        {/* Global Error Banner */}
        {globalError && (
          <div
            role="alert"
            className="flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-900"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <div className="font-semibold">تنبيه أثناء المعالجة</div>
                <p className="mt-0.5 text-xs text-red-800">{globalError}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setGlobalError(null)}
              className="text-xs font-semibold text-red-700 hover:underline whitespace-nowrap shrink-0"
            >
              إخفاء
            </button>
          </div>
        )}

        {/* Per-Page Analysis Status Tracker (with Automatic & Manual Retry) */}
        {pageStatuses.length > 0 && (
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <h2 className="text-sm font-bold text-slate-900">
                حالة تحليل صفحات الملف ({pageStatuses.length} صفحة)
              </h2>
              <span className="text-xs text-slate-500 tabular-nums">
                تم إنجاز {pageStatuses.filter((p) => p.status === 'done').length} من{' '}
                {pageStatuses.length}
              </span>
            </div>
            <div
              className={`mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 ${
                pageStatuses.length > 8 ? 'max-h-72 overflow-y-auto pl-1' : ''
              }`}
            >
              {pageStatuses.map((st) => (
                <div
                  key={st.pageNumber}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 tabular-nums">
                      صفحة {st.pageNumber}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600 tabular-nums">
                      {st.status === 'pending' && 'في الانتظار'}
                      {st.status === 'processing' &&
                        `جارٍ التحليل (محاولة ${st.attempts})`}
                      {st.status === 'done' && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{st.questionCount} سؤال</span>
                        </span>
                      )}
                      {st.status === 'error' && (
                        <span className="inline-flex items-center gap-1 text-red-700 font-medium">
                          <AlertTriangle className="h-3.5 w-3.5" />
                          <span>تعذر التحليل</span>
                        </span>
                      )}
                    </div>
                  </div>
                  {st.status === 'error' && pages.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleRetryPage(st.pageNumber)}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>إعادة</span>
                    </button>
                  )}
                  {st.status === 'processing' && (
                    <Loader2 className="h-4 w-4 animate-spin text-[#1E3A8A]" />
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 2: Question-by-Question Review & Answer Key */}
        <section id="questions" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                الأسئلة المقسمة ومفتاح الإجابة التفصيلي
              </h2>
              <p className="mt-0.5 text-sm text-slate-600">
                رتّب الأسئلة وراجع النص طبق الأصل، وموضع الأشكال أسفل السؤال، والإجابة الصحيحة مع الشرح.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {questions.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleDirectCopyScript('شريط الأسئلة')}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      copiedDirect
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-[#1E3A8A]/30 bg-[#1E3A8A]/5 text-[#1E3A8A] hover:bg-[#1E3A8A]/10'
                    }`}
                  >
                    {copiedDirect ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copiedDirect ? 'تم النسخ بنجاح' : 'نسخ السكريبت مباشر'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportPowerPoint}
                    disabled={isExportingPptx}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700/30 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:opacity-50 whitespace-nowrap shrink-0"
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
                    onClick={() => handleRequestWorkspaceAction('create_form')}
                    disabled={isUploadingWorkspace || isSigningInWorkspace}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#172554] disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    {isUploadingWorkspace && pendingWorkspaceAction === 'create_form' ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <FileCheck2 className="h-4 w-4" />
                    )}
                    <span>إنشاء الاختبار مباشرة في Google Forms</span>
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={handleAddBlankQuestion}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <Plus className="h-4 w-4" />
                <span>إضافة سؤال يدوياً</span>
              </button>
            </div>
          </div>

          {/* Mandatory Header Preview + Question 0 (Student Name without points) */}
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="border-b border-slate-100 pb-4">
              <div className="text-xs font-medium text-slate-500">رأس النموذج في Google Forms</div>
              <div className="mt-1 text-lg font-bold text-slate-900">{settings.title}</div>
              <div className="mt-1 text-sm font-semibold text-[#1E3A8A]">
                {settings.headerAuthorText}
              </div>
            </div>

            {settings.requireStudentName && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-[#1E3A8A]" />
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {settings.studentNamePrompt} <span className="text-red-600">*</span>
                    </div>
                    <div className="text-xs text-slate-500">
                      سؤال إجابة قصيرة إجباري في بداية الاختبار · بدون درجات (٠ درجة)
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  السؤال التمهيدي #0
                </span>
              </div>
            )}
          </div>

          {questions.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center">
              <div className="mx-auto max-w-md">
                <h3 className="text-base font-bold text-slate-900">
                  لم يتم استخراج أسئلة بعد
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  قم برفع ملف PDF يحتوي على أسئلة اختيار من متعدد ليتم تحليلها وحلها وتوليد السكريبت تلقائياً، أو جرّب معاينة نموذج الرياضيات التجريبي.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1E3A8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#172554] whitespace-nowrap shrink-0"
                  >
                    <FileUp className="h-4 w-4" />
                    <span>رفع ملف PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup33}
                    disabled={loadingGroup33}
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-700/30 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup33 ? 'جارٍ التحميل...' : 'المجموعة ٣٣ المرفقة (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup32}
                    disabled={loadingGroup32}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup32 ? 'جارٍ التحميل...' : 'المجموعة ٣٢ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup31}
                    disabled={loadingGroup31}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup31 ? 'جارٍ التحميل...' : 'المجموعة ٣١ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup30}
                    disabled={loadingGroup30}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup30 ? 'جارٍ التحميل...' : 'المجموعة ٣٠ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup29}
                    disabled={loadingGroup29}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup29 ? 'جارٍ التحميل...' : 'المجموعة ٢٩ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup28}
                    disabled={loadingGroup28}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup28 ? 'جارٍ التحميل...' : 'المجموعة ٢٨ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup27}
                    disabled={loadingGroup27}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup27 ? 'جارٍ التحميل...' : 'المجموعة ٢٧ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup26}
                    disabled={loadingGroup26}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup26 ? 'جارٍ التحميل...' : 'المجموعة ٢٦ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup25}
                    disabled={loadingGroup25}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup25 ? 'جارٍ التحميل...' : 'المجموعة ٢٥ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup24}
                    disabled={loadingGroup24}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup24 ? 'جارٍ التحميل...' : 'المجموعة ٢٤ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup23}
                    disabled={loadingGroup23}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup23 ? 'جارٍ التحميل...' : 'المجموعة ٢٣ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadGroup12}
                    disabled={loadingGroup12}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>
                      {loadingGroup12 ? 'جارٍ التحميل...' : 'المجموعة ١٢ (٤٨ سؤالاً)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadAttachedPdf}
                    disabled={loadingAttachedPdf || isReadingPdf || isAnalyzing}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#1E3A8A]/30 bg-[#1E3A8A]/5 px-4 py-2.5 text-sm font-semibold text-[#1E3A8A] hover:bg-[#1E3A8A]/10 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <FileText className="h-4 w-4" />
                    <span>
                      {loadingAttachedPdf ? 'جارٍ فتح الملف...' : 'تحليل PDF المرفق بالذكاء الاصطناعي'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLoadSample}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>تحميل نموذج تجريبي</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((question, idx) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  index={idx}
                  totalCount={questions.length}
                  hasSourcePage={pages.some((p) => p.pageNumber === question.pageNumber)}
                  isVerifying={verifyingId === question.id}
                  onUpdate={(updated) =>
                    setQuestions((prev) =>
                      prev.map((q) => (q.id === updated.id ? updated : q))
                    )
                  }
                  onDelete={(id) =>
                    setQuestions((prev) => prev.filter((q) => q.id !== id))
                  }
                  onMove={handleMoveQuestion}
                  onVerifyWithAi={handleVerifyQuestion}
                  onOpenCropModal={(q) => setCropTargetQuestion(q)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Generated Google Apps Script & Direct Google Upload */}
        <AppsScriptPanel
          scriptCode={scriptCode}
          settings={settings}
          questionCount={questions.length}
          figureCount={figureCount}
          workspaceUser={workspaceUser}
          workspaceToken={workspaceToken}
          isSigningIn={isSigningInWorkspace}
          authNotice={workspaceAuthNotice}
          isUploading={isUploadingWorkspace}
          isExportingPptx={isExportingPptx}
          copiedSignal={copiedSignal}
          pendingAction={pendingWorkspaceAction}
          uploadResult={uploadResult}
          formResult={formResult}
          workspaceError={workspaceError}
          onSignIn={handleWorkspaceSignIn}
          onSignOut={handleWorkspaceSignOut}
          onRequestAction={handleRequestWorkspaceAction}
          onExportPowerPoint={handleExportPowerPoint}
          onCopiedScript={() => {
            if (copiedTimerRef.current !== null) {
              window.clearTimeout(copiedTimerRef.current);
            }
            setCopiedDirect(true);
            copiedTimerRef.current = window.setTimeout(() => {
              setCopiedDirect(false);
              copiedTimerRef.current = null;
            }, 5000);
          }}
          onDismissWorkspaceError={() => setWorkspaceError(null)}
        />

        {/* Section 4: Mathematical Formula Examples (Exponents, Roots, Fractions) */}
        <MathFormulasSection />
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-xs text-slate-500">
          <span>محوّل الاختبارات الذكي — {settings.headerAuthorText}</span>
          <span>Google Forms Quiz · Google Apps Script</span>
        </div>
      </footer>

      {pendingWorkspaceAction && (
        <WorkspaceConfirmModal
          actionType={pendingWorkspaceAction}
          quizTitle={settings.title}
          questionCount={questions.length}
          figureCount={figureCount}
          userEmail={workspaceUser?.email || ''}
          isSubmitting={isUploadingWorkspace}
          onConfirm={handleExecuteConfirmedWorkspaceAction}
          onCancel={() => setPendingWorkspaceAction(null)}
        />
      )}

      {cropTargetQuestion && cropPageData && (
        <FigureCropModal
          pageImageDataUrl={cropPageData.imageDataUrl}
          initialBox={cropTargetQuestion.figureBox}
          questionNumber={cropTargetQuestion.questionNumber}
          onClose={() => setCropTargetQuestion(null)}
          onConfirm={(newBox, croppedDataUrl) => {
            setQuestions((prev) =>
              prev.map((q) =>
                q.id === cropTargetQuestion.id
                  ? {
                      ...q,
                      hasFigure: true,
                      figureType: q.figureType === 'none' ? 'geometry' : q.figureType,
                      figureBox: newBox,
                      figureDataUrl: croppedDataUrl,
                    }
                  : q
              )
            );
            setCropTargetQuestion(null);
          }}
        />
      )}

      <OfflineIndicator />
    </div>
  );
}
