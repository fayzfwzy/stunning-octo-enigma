import type { ExtractedQuestion, QuizSettings } from '../types/quiz';
import {
  formatArabicMathForPlainText,
  hasStructuredArabicMath,
  renderArabicQuestionAndChoicesPngDataUrl,
} from './arabicMath';

function escapeAppsScriptString(value: string): string {
  return JSON.stringify(value);
}

function splitDataUrl(dataUrl: string): { mimeType: string; base64: string } {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (match) {
    return { mimeType: match[1], base64: match[2] };
  }
  return { mimeType: 'image/png', base64: dataUrl };
}

export function generateGoogleAppsScript(
  questions: ExtractedQuestion[],
  settings: QuizSettings
): string {
  const quizTitle = settings.title.trim() || 'اختبار إلكتروني';
  const headerAuthor = settings.headerAuthorText.trim() || 'إعداد \\ أ-فايز فوزي';
  const studentPrompt = settings.studentNamePrompt.trim() || 'اسم الطالب';

  const serializedQuestions = questions.map((q, index) => {
    const hasQMath = hasStructuredArabicMath(q.questionText);
    const hasChoiceMath = q.choices.some((c) => hasStructuredArabicMath(c));
    const diagramDataUrl = q.hasFigure && q.figureDataUrl ? q.figureDataUrl : '';
    const mathDataUrl =
      (hasQMath || hasChoiceMath) && typeof document !== 'undefined'
        ? renderArabicQuestionAndChoicesPngDataUrl(q.questionText, q.choices, hasChoiceMath)
        : '';

    const figureInfo = diagramDataUrl ? splitDataUrl(diagramDataUrl) : null;
    const mathInfo = mathDataUrl ? splitDataUrl(mathDataUrl) : null;

    return {
      order: index + 1,
      number: q.questionNumber || String(index + 1),
      questionText: formatArabicMathForPlainText(q.questionText),
      hasFigure: Boolean(figureInfo),
      figureType: q.figureType,
      figureMime: figureInfo ? figureInfo.mimeType : '',
      figureBase64: figureInfo ? figureInfo.base64 : '',
      mathMime: mathInfo ? mathInfo.mimeType : '',
      mathBase64: mathInfo ? mathInfo.base64 : '',
      choices: (q.choices.length >= 2 ? q.choices : ['أ', 'ب', 'ج', 'د']).map((c) =>
        formatArabicMathForPlainText(c)
      ),
      correctIndex: q.correctChoiceIndex,
      explanation: formatArabicMathForPlainText(q.detailedExplanation),
      points: Math.max(1, Math.round(Number(q.points || settings.defaultPoints || 1))),
    };
  });

  return `/**
 * ============================================================================
 * سكريبت إنشاء اختبار إلكتروني تلقائياً (Google Forms Quiz)
 * ${headerAuthor}
 * عدد الأسئلة: ${questions.length}
 * طريقة التشغيل:
 * 1. افتح https://script.google.com واضغط "مشروع جديد" (New project).
 * 2. الصق هذا الكود بالكامل بدلاً من الكود الافتراضي.
 * 3. احفظ المشروع (Ctrl+S) ثم اضغط "تشغيل" (Run) للدالة createElectronicQuiz.
 * 4. امنح الأذونات المطلوبة عند الطلب، ثم انسخ رابط النموذج من سجل التنفيذ (Execution log).
 * ============================================================================
 */

function createElectronicQuiz() {
  var quizTitle = ${escapeAppsScriptString(quizTitle)};
  var quizHeader = ${escapeAppsScriptString(headerAuthor)};
  var requireStudentName = ${settings.requireStudentName ? 'true' : 'false'};
  var studentNameTitle = ${escapeAppsScriptString(studentPrompt)};
  var placeFigureBelowQuestion = ${settings.placeFigureBelowQuestion ? 'true' : 'false'};

  // 1. إنشاء النموذج وتفعيله كاختبار إلكتروني (Quiz)
  var form = runWithRetry_(function () {
    return FormApp.create(quizTitle);
  });

  runWithRetry_(function () {
    form.setIsQuiz(true);
    form.setTitle(quizTitle);
    form.setDescription(quizHeader);
    form.setProgressBar(true);
    form.setShuffleQuestions(${settings.shuffleQuestions ? 'true' : 'false'});
    form.setShowLinkToRespondAgain(false);
    form.setConfirmationMessage('تم استلام إجابتك بنجاح. مع تمنياتنا بالتوفيق — ' + quizHeader);
  });

  // 2. سؤال إجباري في بداية الاختبار: اسم الطالب (بدون درجة)
  if (requireStudentName) {
    runWithRetry_(function () {
      var nameItem = form.addTextItem();
      nameItem.setTitle(studentNameTitle);
      nameItem.setHelpText('يرجى كتابة الاسم ثلاثياً قبل البدء في الإجابة عن الأسئلة.');
      nameItem.setRequired(true);
    });
  }

  // 3. مصفوفة الأسئلة مرتبة طبق الأصل من الملف
  var questionsData = ${JSON.stringify(serializedQuestions, null, 2)};

  // 4. بناء كل سؤال مع الشكل والكسور المنسقة (إن وجدت) ومفتاح الإجابة والشرح التفصيلي
  for (var i = 0; i < questionsData.length; i++) {
    var q = questionsData[i];
    addQuestionToForm_(form, q, placeFigureBelowQuestion);
  }

  Logger.log('====================================================');
  Logger.log('تم إنشاء الاختبار الإلكتروني بنجاح!');
  Logger.log('العنوان: ' + quizTitle);
  Logger.log('الإعداد: ' + quizHeader);
  Logger.log('رابط التعديل للمعلم (Edit URL): ' + form.getEditUrl());
  Logger.log('رابط الإرسال للطلاب (Published URL): ' + form.getPublishedUrl());
  Logger.log('====================================================');
}

/**
 * إضافة سؤال اختيار من متعدد مع معالجة الكسور العمودية والجذور والرسومات الهندسية ومفتاح الإجابة
 */
function addQuestionToForm_(form, q, placeFigureBelowQuestion) {
  var formattedTitle = 'س' + q.number + ') ' + q.questionText;
  var hasMathImage = Boolean(q.mathBase64);
  var hasDiagramImage = Boolean(q.hasFigure && q.figureBase64);

  // أ) إدراج بطاقة الرياضيات (كسور بسط/مقام وجذور عربية) إن وجدت
  if (hasMathImage) {
    runWithRetry_(function () {
      var mathBytes = Utilities.base64Decode(q.mathBase64);
      var mathBlob = Utilities.newBlob(
        mathBytes,
        q.mathMime || 'image/png',
        'math_q_' + q.order + '.png'
      );
      var mathItem = form.addImageItem();
      if (placeFigureBelowQuestion) {
        mathItem.setTitle(formattedTitle);
      } else {
        mathItem.setTitle('نص الصيغ والكسور للسؤال (' + q.number + ')');
      }
      mathItem.setAlignment(FormApp.Alignment.CENTER);
      mathItem.setImage(mathBlob);
    });
  }

  // ب) إدراج الشكل الهندسي أو الرسم البياني أو الجدول المقتطع من الملف إن وجد
  if (hasDiagramImage) {
    runWithRetry_(function () {
      var decodedBytes = Utilities.base64Decode(q.figureBase64);
      var ext = q.figureMime === 'image/jpeg' ? 'jpg' : 'png';
      var imageBlob = Utilities.newBlob(
        decodedBytes,
        q.figureMime || 'image/png',
        'figure_q_' + q.order + '.' + ext
      );
      var imgItem = form.addImageItem();
      if (placeFigureBelowQuestion && !hasMathImage) {
        imgItem.setTitle(formattedTitle);
        imgItem.setHelpText('تأمل الشكل الموضح أعلاه جيداً ثم اختر الإجابة الصحيحة بالأسفل.');
      } else {
        imgItem.setTitle('الشكل التوضيحي للسؤال (' + q.number + ')');
      }
      imgItem.setAlignment(FormApp.Alignment.CENTER);
      imgItem.setImage(imageBlob);
    });
  }

  // ج) إضافة سؤال الاختيار من متعدد + مفتاح الإجابة + الشرح التفصيلي
  runWithRetry_(function () {
    var mcItem = form.addMultipleChoiceItem();

    if ((hasMathImage || hasDiagramImage) && placeFigureBelowQuestion) {
      mcItem.setTitle('اختر الإجابة الصحيحة للسؤال (' + q.number + '):');
    } else {
      mcItem.setTitle(formattedTitle);
    }

    mcItem.setRequired(true);
    mcItem.setPoints(Math.max(1, Math.round(Number(q.points) || 1)));

    var rawChoices = (q.choices && q.choices.length >= 2) ? q.choices : ['أ', 'ب', 'ج', 'د'];
    var safeCorrectIdx = (q.correctIndex >= 0 && q.correctIndex < rawChoices.length) ? q.correctIndex : 0;
    var resolvedCorrectText = '';
    var seenChoices = {};
    var choicesObj = [];
    for (var c = 0; c < rawChoices.length; c++) {
      var rawChoice = (rawChoices[c] || ('خيار ' + (c + 1))).trim();
      var candidate = rawChoice;
      var suffix = 2;
      while (seenChoices[candidate]) {
        candidate = rawChoice + ' (' + suffix + ')';
        suffix++;
      }
      seenChoices[candidate] = true;
      var isCorrect = c === safeCorrectIdx;
      if (isCorrect) {
        resolvedCorrectText = candidate;
      }
      choicesObj.push(mcItem.createChoice(candidate, isCorrect));
    }
    mcItem.setChoices(choicesObj);

    if (q.explanation && q.explanation.trim() !== '') {
      var fullFeedback =
        'الإجابة الصحيحة: ' + resolvedCorrectText + '\\n\\n' +
        'الشرح والتفصيل:\\n' + q.explanation;

      var feedback = FormApp.createFeedback()
        .setText(fullFeedback)
        .build();

      mcItem.setFeedbackForCorrect(feedback);
      mcItem.setFeedbackForIncorrect(feedback);
    }
  });
}

/**
 * دالة معالجة الأخطاء وإعادة المحاولة تلقائياً (withRetry - Exponential Backoff)
 * لحماية تنفيذ السكريبت من انقطاعات الشبكة أو حدود طلبات Google المؤقتة
 */
function withRetry(fn, maxRetries) {
  return runWithRetry_(fn, maxRetries);
}

function runWithRetry_(fn, maxRetries) {
  var retries = maxRetries || 4;
  var delayMs = 1200;

  for (var attempt = 1; attempt <= retries; attempt++) {
    try {
      return fn();
    } catch (err) {
      if (attempt === retries) {
        throw new Error('فشل التنفيذ بعد ' + retries + ' محاولات: ' + err.message);
      }
      Logger.log('تحذير مؤقت (محاولة ' + attempt + '): ' + err.message + ' — جارٍ إعادة المحاولة...');
      Utilities.sleep(delayMs);
      delayMs = delayMs * 2;
    }
  }
}
`;
}
