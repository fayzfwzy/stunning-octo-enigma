import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

export interface MathFormulaExample {
  category: 'الأسس' | 'الجذور' | 'الكسور' | 'الرموز الهندسية';
  title: string;
  formula: string;
  description: string;
}

export const MATH_FORMULA_EXAMPLES: MathFormulaExample[] = [
  {
    category: 'الأسس',
    title: 'الأسس العربية لقوى المتغير',
    formula: 'س^{٢} + ٥س - ٦ = ٠  |  ص^{٣} - ٢٧ = (ص - ٣)(ص^{٢} + ٣ص + ٩)',
    description: 'تُكتب الأسس بأرقام وحروف عربية صريحة (٢، ٣، ٤، ن، س) أعلى يسار الأساس وليس بالأرقام الإنجليزية.',
  },
  {
    category: 'الأسس',
    title: 'الأسس السالبة والمتغيرة العربية',
    formula: '٢^{٥} = ٣٢  |  أ^{-٢} = كسر{١}{أ^{٢}}  |  (س + ١)^{ن}',
    description: 'تظهر الأسس السالبة والمتغيرة العربية بوضوح تام مع إمكانية دمجها مع الكسور الرأسية.',
  },
  {
    category: 'الجذور',
    title: 'الجذور العربية من اليمين لليسار',
    formula: 'جذر{١٦} = ٤  |  جذر{س^{٢} + ٩} = ٥  |  جذر[٣]{٢٧} = ٣',
    description: 'يمتد رمز الجذر العربي من اليمين إلى اليسار مع خط علوي متصل فوق المقدار ودليل الجذر العربي أعلاه.',
  },
  {
    category: 'الجذور',
    title: 'تبسيط وجمع الجذور العربية',
    formula: '٢جذر{٣} + ٥جذر{٣} = ٧جذر{٣}  |  جذر{١٨} = ٣جذر{٢}',
    description: 'تنسيق عربي أصيل من اليمين لليسار لجمع وطرح وتبسيط الجذور في الأسئلة والخيارات والحلول.',
  },
  {
    category: 'الكسور',
    title: 'الكسور على صورة بسط ومقام (رقم فوق ورقم تحت)',
    formula: 'كسر{١}{٢} + كسر{٣}{٤} = كسر{٥}{٤}  |  كسر{٢}{٣} × كسر{٥}{٦} = كسر{٥}{٩}',
    description: 'تُعرض الكسور رأسياً بسطاً فوق خط الكسر ومقاماً أسفله بأرقام عربية واضحة.',
  },
  {
    category: 'الكسور',
    title: 'الكسور الجبرية والمركبة بسط ومقام',
    formula: 'كسر{٣س + ٢}{س - ١} = ٥  |  كسر{جذر{س^{٢} + ١٦}}{٢^{ن}}',
    description: 'يدعم تنسيق البسط والمقام الكسور الجبرية والجمع بين الأسس والجذور العربية داخل الكسر.',
  },
  {
    category: 'الرموز الهندسية',
    title: 'الزوايا والمثلثات والتوازي والتعامد',
    formula: 'ق(∠ أ ب جـ) = ٩٠°  |  △ أ ب جـ  |  أ ب ⊥ ب جـ  |  أ د ∥ ب جـ',
    description: 'رموز هندسية واضحة ومعتمدة في مناهج الرياضيات العربية.',
  },
];

const SAMPLE_GEOMETRY_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="340" viewBox="0 0 640 340">
  <rect width="640" height="340" fill="#ffffff"/>
  <g stroke="#0f172a" stroke-width="3" fill="none" stroke-linejoin="round">
    <polygon points="150,270 470,270 150,70" fill="#f8fafc"/>
    <polyline points="150,242 178,242 178,270" stroke="#1e3a8a" stroke-width="2.5"/>
  </g>
  <text x="128" y="65" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#0f172a">أ</text>
  <text x="122" y="286" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#0f172a">ب</text>
  <text x="482" y="286" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#0f172a">جـ</text>
  <text x="95" y="175" font-family="Arial, sans-serif" font-size="21" font-weight="bold" fill="#1e3a8a">٦ سم</text>
  <text x="295" y="305" font-family="Arial, sans-serif" font-size="21" font-weight="bold" fill="#1e3a8a">٨ سم</text>
  <text x="325" y="152" font-family="Arial, sans-serif" font-size="21" font-weight="bold" fill="#dc2626">أ جـ = ؟</text>
</svg>`;

const SAMPLE_GRAPH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
  <rect width="640" height="360" fill="#ffffff"/>
  <g stroke="#e2e8f0" stroke-width="1">
    <line x1="120" y1="30" x2="120" y2="330"/>
    <line x1="170" y1="30" x2="170" y2="330"/>
    <line x1="220" y1="30" x2="220" y2="330"/>
    <line x1="270" y1="30" x2="270" y2="330"/>
    <line x1="370" y1="30" x2="370" y2="330"/>
    <line x1="420" y1="30" x2="420" y2="330"/>
    <line x1="470" y1="30" x2="470" y2="330"/>
    <line x1="520" y1="30" x2="520" y2="330"/>
    <line x1="80" y1="60" x2="560" y2="60"/>
    <line x1="80" y1="110" x2="560" y2="110"/>
    <line x1="80" y1="160" x2="560" y2="160"/>
    <line x1="80" y1="260" x2="560" y2="260"/>
    <line x1="80" y1="310" x2="560" y2="310"/>
  </g>
  <g stroke="#0f172a" stroke-width="2.5">
    <line x1="80" y1="210" x2="560" y2="210"/>
    <line x1="320" y1="30" x2="320" y2="330"/>
  </g>
  <line x1="190" y1="310" x2="470" y2="60" stroke="#1e3a8a" stroke-width="3.5"/>
  <circle cx="320" cy="110" r="6" fill="#dc2626"/>
  <circle cx="420" cy="210" r="6" fill="#dc2626"/>
  <text x="548" y="198" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#0f172a">س</text>
  <text x="332" y="42" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#0f172a">ص</text>
  <text x="275" y="116" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#dc2626">(٠ ، ٢)</text>
  <text x="415" y="238" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="#dc2626">(-٢ ، ٠)</text>
  <text x="455" y="95" font-family="Arial, sans-serif" font-size="17" font-weight="bold" fill="#1e3a8a">المستقيم ل</text>
</svg>`;

export async function buildSampleQuizQuestions(): Promise<ExtractedQuestion[]> {
  const [geometryDataUrl, graphDataUrl] = await Promise.all([
    svgStringToPngDataUrl(SAMPLE_GEOMETRY_SVG, 640, 340),
    svgStringToPngDataUrl(SAMPLE_GRAPH_SVG, 640, 360),
  ]);

  return [
    {
      id: 'sample-q1',
      pageNumber: 1,
      questionNumber: '١',
      questionText: 'إذا كان ٢^{س} = ٨ ، فما قيمة المقدار س^{٣} + ١ ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠', '٢٨', '٩', '٦٥'],
      correctChoiceIndex: 1,
      detailedExplanation:
        '١) نحلل العدد ٨ إلى قوى الأساس ٢: ٨ = ٢^{٣}.\n٢) بما أن ٢^{س} = ٢^{٣} إذن الأساس متساوٍ، ومنه س = ٣.\n٣) نعوض في المقدار المطلوب: س^{٣} + ١ = ٣^{٣} + ١ = ٢٧ + ١ = ٢٨.',
      points: 1,
      verifiedByUser: true,
    },
    {
      id: 'sample-q2',
      pageNumber: 1,
      questionNumber: '٢',
      questionText: 'أبسط صورة للمقدار الجذري: جذر{٥٠} + جذر{١٨} - جذر{٨} هي:',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦جذر{٢}', '٨جذر{٢}', '٤جذر{٢}', '١٠جذر{٢}'],
      correctChoiceIndex: 0,
      detailedExplanation:
        '١) نبسط كل جذر تربيعي إلى أبسط صورة:\n• جذر{٥٠} = جذر{٢٥ × ٢} = ٥جذر{٢}\n• جذر{١٨} = جذر{٩ × ٢} = ٣جذر{٢}\n• جذر{٨} = جذر{٤ × ٢} = ٢جذر{٢}\n٢) نجمع ونطرح الجذور المتشابهة:\n٥جذر{٢} + ٣جذر{٢} - ٢جذر{٢} = (٥ + ٣ - ٢)جذر{٢} = ٦جذر{٢}.',
      points: 1,
      verifiedByUser: true,
    },
    {
      id: 'sample-q3',
      pageNumber: 1,
      questionNumber: '٣',
      questionText: 'ما ناتج العملية الحسابية للكسور: (كسر{٣}{٤} + كسر{٢}{٣}) ÷ كسر{١}{١٢} في أبسط صورة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٧', '١٤', 'كسر{١٧}{١٢}', '٥'],
      correctChoiceIndex: 0,
      detailedExplanation:
        '١) نوحّد المقامات داخل القوس الأول (المقام المشترك الأصغر للعددين ٤ و ٣ هو ١٢):\nكسر{٣}{٤} = كسر{٩}{١٢} ، و كسر{٢}{٣} = كسر{٨}{١٢}.\n٢) نجمع الكسرين: كسر{٩}{١٢} + كسر{٨}{١٢} = كسر{١٧}{١٢}.\n٣) نقسم الناتج على كسر{١}{١٢} وذلك بالضرب في المقلوب:\nكسر{١٧}{١٢} × ١٢ = ١٧.',
      points: 1,
      verifiedByUser: true,
    },
    {
      id: 'sample-q4',
      pageNumber: 1,
      questionNumber: '٤',
      questionText:
        'في الشكل الهندسي المقابل: △ أ ب جـ قائم الزاوية في ب، فيه أ ب = ٦ سم، ب جـ = ٨ سم. أوجد طول الوتر أ جـ.',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: geometryDataUrl,
      choices: ['١٠ سم', '١٤ سم', '١٢ سم', 'جذر{٢٨} سم'],
      correctChoiceIndex: 0,
      detailedExplanation:
        '١) المثلث أ ب جـ قائم الزاوية في ب، لذا نطبق نظرية فيثاغورس:\n(أ جـ)^{٢} = (أ ب)^{٢} + (ب جـ)^{٢}\n٢) نعوض بالأطوال المعطاة:\n(أ جـ)^{٢} = ٦^{٢} + ٨^{٢} = ٣٦ + ٦٤ = ١٠٠\n٣) نأخذ الجذر التربيعي الموجب للطرفين:\nأ جـ = جذر{١٠٠} = ١٠ سم.',
      points: 1,
      verifiedByUser: true,
    },
    {
      id: 'sample-q5',
      pageNumber: 1,
      questionNumber: '٥',
      questionText:
        'من الرسم البياني المقابل للمستقيم ل المار بالنقطتين (٠ ، ٢) و (-٢ ، ٠)، ما ميل المستقيم ل؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: graphDataUrl,
      choices: ['١', '-١', '٢', 'كسر{١}{٢}'],
      correctChoiceIndex: 0,
      detailedExplanation:
        '١) قانون ميل المستقيم المار بنقطتين (س١ ، ص١) و (س٢ ، ص٢) هو:\nالميل (م) = كسر{ص٢ - ص١}{س٢ - س١}\n٢) نعوض بالنقطتين (٠ ، ٢) و (-٢ ، ٠):\nم = كسر{٠ - ٢}{-٢ - ٠} = كسر{-٢}{-٢} = ١.\n٣) نلاحظ أيضاً من الرسم البياني أن المستقيم صاعد من اليسار إلى اليمين، مما يؤكد أن الميل موجب وقيمته ١.',
      points: 1,
      verifiedByUser: true,
    },
  ];
}
