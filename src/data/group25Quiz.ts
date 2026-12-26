import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q3 (Page 4): Isosceles triangle with top vertex 61° and bottom-right angle ص
const Q3_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="250" viewBox="0 0 340 250">
  <rect width="340" height="250" fill="#ffffff"/>
  <polygon points="170,34 62,214 278,214" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Equal side ticks -->
  <line x1="106" y1="120" x2="122" y2="129" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="110" y1="113" x2="126" y2="122" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="218" y1="129" x2="234" y2="120" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="214" y1="122" x2="230" y2="113" stroke="#0F172A" stroke-width="2.2"/>
  <text x="170" y="92" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٦١°</text>
  <text x="234" y="200" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
</svg>`;

// Q6 (Page 7): Table of popular sports across 4 cities (Riyadh, Jeddah, Dammam, Abha)
const Q6_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="580" height="260" viewBox="0 0 580 260">
  <rect width="580" height="260" fill="#ffffff"/>
  <rect x="16" y="16" width="548" height="40" fill="#3B82C4"/>
  <rect x="16" y="56" width="548" height="37" fill="#EBF3FA"/>
  <rect x="16" y="93" width="548" height="37" fill="#FFFFFF"/>
  <rect x="16" y="130" width="548" height="37" fill="#EBF3FA"/>
  <rect x="16" y="167" width="548" height="37" fill="#FFFFFF"/>
  <rect x="16" y="204" width="548" height="37" fill="#EBF3FA"/>
  <rect x="16" y="16" width="548" height="225" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
  <g stroke="#CBD5E1" stroke-width="1.2">
    <line x1="118" y1="16" x2="118" y2="241"/>
    <line x1="220" y1="16" x2="220" y2="241"/>
    <line x1="322" y1="16" x2="322" y2="241"/>
    <line x1="424" y1="16" x2="424" y2="241"/>
    <line x1="16" y1="56" x2="564" y2="56"/>
    <line x1="16" y1="93" x2="564" y2="93"/>
    <line x1="16" y1="130" x2="564" y2="130"/>
    <line x1="16" y1="167" x2="564" y2="167"/>
    <line x1="16" y1="204" x2="564" y2="204"/>
  </g>
  <g font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    <text x="373" y="42">الرياض</text>
    <text x="271" y="42">جدة</text>
    <text x="169" y="42">الدمام</text>
    <text x="67" y="42">ابها</text>
  </g>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="494" y="80">كرة السلة</text><text x="373" y="80">٣٥٢٤</text><text x="271" y="80">٣٢٥١</text><text x="169" y="80">٣٣١٢</text><text x="67" y="80">٣٤٠٠</text>
    <text x="494" y="117">كرة القدم</text><text x="373" y="117">٣٤٥١</text><text x="271" y="117">٣١٥٢</text><text x="169" y="117">٣٢٠١</text><text x="67" y="117">٣٣٥٠</text>
    <text x="494" y="154">كرة اليد</text><text x="373" y="154">٢٧٧٦</text><text x="271" y="154">٢٩٧١</text><text x="169" y="154">٢٣٠٥</text><text x="67" y="154">١٢٦٧</text>
    <text x="494" y="191">كرة الطائرة</text><text x="373" y="191">١٦٥٢</text><text x="271" y="191">١٥١٢</text><text x="169" y="191">١٤٦٢</text><text x="67" y="191">١٤٦٥</text>
    <text x="494" y="228">كرة الماء</text><text x="373" y="228">٧٥٨</text><text x="271" y="228">٦٥٢</text><text x="169" y="228">٩١٢</text><text x="67" y="228">١١٤</text>
  </g>
</svg>`;

// Q16 (Page 17): Grouped bar chart of male vs female users for Snapchat, Instagram, Twitter
const Q16_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="310" viewBox="0 0 540 310">
  <rect width="540" height="310" fill="#ffffff"/>
  <rect x="14" y="10" width="512" height="290" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <!-- Grid lines y=80 (45) to y=242 (0), step 18px per 5 -->
  <g stroke="#E2E8F0" stroke-width="1.1">
    <line x1="58" y1="80" x2="435" y2="80"/>
    <line x1="58" y1="98" x2="435" y2="98"/>
    <line x1="58" y1="116" x2="435" y2="116"/>
    <line x1="58" y1="134" x2="435" y2="134"/>
    <line x1="58" y1="152" x2="435" y2="152"/>
    <line x1="58" y1="170" x2="435" y2="170"/>
    <line x1="58" y1="188" x2="435" y2="188"/>
    <line x1="58" y1="206" x2="435" y2="206"/>
    <line x1="58" y1="224" x2="435" y2="224"/>
    <line x1="58" y1="242" x2="435" y2="242" stroke="#64748B" stroke-width="1.5"/>
  </g>
  <g font-family="Arial" font-size="13" fill="#334155" text-anchor="end">
    <text x="48" y="84">45</text>
    <text x="48" y="102">40</text>
    <text x="48" y="120">35</text>
    <text x="48" y="138">30</text>
    <text x="48" y="156">25</text>
    <text x="48" y="174">20</text>
    <text x="48" y="192">15</text>
    <text x="48" y="210">10</text>
    <text x="48" y="228">5</text>
    <text x="48" y="246">0</text>
  </g>
  <!-- Snapchat (40, 35) -->
  <rect x="92" y="98" width="22" height="144" fill="#2563EB"/>
  <rect x="122" y="116" width="22" height="126" fill="#F97316"/>
  <!-- Instagram (30, 25) -->
  <rect x="215" y="134" width="22" height="108" fill="#2563EB"/>
  <rect x="245" y="152" width="22" height="90" fill="#F97316"/>
  <!-- Twitter (35, 35) -->
  <rect x="338" y="116" width="22" height="126" fill="#2563EB"/>
  <rect x="368" y="116" width="22" height="126" fill="#F97316"/>
  <!-- X-axis labels -->
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="118" y="270">سناب شات</text>
    <text x="241" y="270">انستجرام</text>
    <text x="364" y="270">تويتر</text>
  </g>
  <!-- Legend -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A">
    <rect x="492" y="34" width="12" height="12" fill="#2563EB"/>
    <text x="484" y="45" text-anchor="end">ذكور</text>
    <rect x="492" y="64" width="12" height="12" fill="#F97316"/>
    <text x="484" y="75" text-anchor="end">إناث</text>
  </g>
</svg>`;

// Q19 (Page 20): Square of side 10 cm with inscribed diamond connecting midpoints; 4 outer corner triangles shaded orange
const Q19_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="310" viewBox="0 0 320 310">
  <rect width="320" height="310" fill="#ffffff"/>
  <rect x="55" y="30" width="210" height="210" fill="#F59E0B" stroke="#0F172A" stroke-width="2.6"/>
  <polygon points="160,30 265,135 160,240 55,135" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Midpoint tick marks on all 4 sides -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="107.5" y1="22" x2="107.5" y2="38"/>
    <line x1="212.5" y1="22" x2="212.5" y2="38"/>
    <line x1="107.5" y1="232" x2="107.5" y2="248"/>
    <line x1="212.5" y1="232" x2="212.5" y2="248"/>
    <line x1="47" y1="82.5" x2="63" y2="82.5"/>
    <line x1="47" y1="187.5" x2="63" y2="187.5"/>
    <line x1="257" y1="82.5" x2="273" y2="82.5"/>
    <line x1="257" y1="187.5" x2="273" y2="187.5"/>
  </g>
  <text x="160" y="280" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠ سم</text>
</svg>`;

// Q25 (Page 26): Three stacked centered rectangles (small top, medium middle, large bottom)
const Q25_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="240" viewBox="0 0 380 240">
  <rect width="380" height="240" fill="#ffffff"/>
  <rect x="155" y="34" width="70" height="54" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
  <rect x="120" y="88" width="140" height="54" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
  <rect x="55" y="142" width="270" height="58" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
</svg>`;

// Q34 (Page 35): Rectangle with vertices أ (top-right), ج (midpoint of right edge), و (bottom-right), د (bottom-left), dashed أ د, solid ج د
const Q34_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <rect x="75" y="42" width="220" height="145" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="75" y1="187" x2="295" y2="42" stroke="#0F172A" stroke-width="2.2" stroke-dasharray="6,5"/>
  <line x1="75" y1="187" x2="295" y2="114.5" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Midpoint tick marks on أ و -->
  <line x1="288" y1="78" x2="302" y2="78" stroke="#0F172A" stroke-width="2"/>
  <line x1="288" y1="151" x2="302" y2="151" stroke="#0F172A" stroke-width="2"/>
  <text x="312" y="48" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A">أ</text>
  <text x="312" y="122" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A">ج</text>
  <text x="312" y="196" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A">و</text>
  <text x="56" y="216" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A">د</text>
</svg>`;

export async function buildGroup25QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    q3Fig,
    q6Fig,
    q16Fig,
    q19Fig,
    q25Fig,
    q34Fig,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q3_SVG, 340, 250),
    svgStringToPngDataUrl(Q6_SVG, 580, 260),
    svgStringToPngDataUrl(Q16_SVG, 540, 310),
    svgStringToPngDataUrl(Q19_SVG, 320, 310),
    svgStringToPngDataUrl(Q25_SVG, 380, 240),
    svgStringToPngDataUrl(Q34_SVG, 380, 250),
  ]);

  return [
    {
      id: 'g25-q1',
      pageNumber: 2,
      questionNumber: '١',
      questionText: 'إذا كان متوسط أوزان عدد من الأطفال = ٥٠ كجم، وعند اضافة سعد الذي وزنه ٦٢ كجم أصبح متوسط أوزان الأطفال = ٥٢ كجم، كم أصبح عدد الأطفال؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٥', '٦', '٧'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نفرض عدد الأطفال قبل إضافة سعد = س.\nالمجموع قبل = المجموع بعد - وزن سعد:\n٥٠ س = ٥٢ (س + ١) - ٦٢ = ٥٢ س + ٥٢ - ٦٢ = ٥٢ س - ١٠.\n٢ س = ١٠ ← س = ٥ أطفال قبل الإضافة.\nإذاً عدد الأطفال بعد إضافة سعد = ٥ + ١ = ٦ أطفال.',
      points: 1,
    },
    {
      id: 'g25-q2',
      pageNumber: 3,
      questionNumber: '٢',
      questionText: 'إذا كان متوسط أوزان عدد من الأطفال = ٥٠ كجم، وعند اضافة سعد الذي وزنه ٦٢ كجم أصبح متوسط أوزان الأطفال = ٥٢ كجم، كم كان عدد الأطفال؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٥', '٦', '٧'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نفرض عدد الأطفال الأصلي = س.\n٥٠ س = ٥٢ (س + ١) - ٦٢ ← ٥٠ س = ٥٢ س - ١٠ ← ٢ س = ١٠ ← س = ٥.\nإذاً كان عدد الأطفال ٥ أطفال.',
      points: 1,
    },
    {
      id: 'g25-q3',
      pageNumber: 4,
      questionNumber: '٣',
      questionText: 'قارن بين: القيمة الأولى: ص | القيمة الثانية: ٥٩',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q3Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'المثلث متطابق الضلعين وزاوية الرأس = ٦١°، لذا زاويتا القاعدة متساويتان:\nص = كسر{١٨٠° - ٦١°}{٢} = كسر{١١٩°}{٢} = ٥٩,٥°.\nبما أن ٥٩,٥ > ٥٩، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g25-q4',
      pageNumber: 5,
      questionNumber: '٤',
      questionText: 'أوجد قيمة كسر{(-٢)^{٢} - (-٢)^{٣}}{(-٣)^{٢} - (-٣)^{٣}}',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{٢}{٣}', 'كسر{٤}{٩}', 'كسر{١}{٣}', 'كسر{-٢}{٣}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نحسب البسط: (-٢)^{٢} - (-٢)^{٣} = ٤ - (-٨) = ٤ + ٨ = ١٢.\nنحسب المقام: (-٣)^{٢} - (-٣)^{٣} = ٩ - (-٢٧) = ٩ + ٢٧ = ٣٦.\nالناتج = كسر{١٢}{٣٦} = كسر{١}{٣}.',
      points: 1,
    },
    {
      id: 'g25-q5',
      pageNumber: 6,
      questionNumber: '٥',
      questionText: 'خليه ينقص عدد البكتيريا بها كل ساعتين إلى النصف، فإذا كان بها ١٢٨٠ ، فبعد ٨ ساعات كم تصبح؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦٤٠', '٣٢٠', '١٦٠', '٨٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'خلال ٨ ساعات تتضاعف القسمة على ٢ أربع مرات (كل ساعتين):\nبعد ساعتين: كسر{١٢٨٠}{٢} = ٦٤٠\nبعد ٤ ساعات: كسر{٦٤٠}{٢} = ٣٢٠\nبعد ٦ ساعات: كسر{٣٢٠}{٢} = ١٦٠\nبعد ٨ ساعات: كسر{١٦٠}{٢} = ٨٠.',
      points: 1,
    },
    {
      id: 'g25-q6',
      pageNumber: 7,
      questionNumber: '٦',
      questionText: 'أي الرياضات الأكثر شعبياً في الأربع مدن؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q6Fig,
      choices: ['كرة السلة', 'كرة القدم', 'كرة اليد', 'كرة الطائر'],
      correctChoiceIndex: 0,
      detailedExplanation: 'من الجدول نلاحظ أن كرة السلة سجلت أعلى عدد مشتركين في كل مدينة من المدن الأربع (الرياض ٣٥٢٤، جدة ٣٢٥١، الدمام ٣٣١٢، أبها ٣٤٠٠)، لذلك هي الأكثر شعبية.',
      points: 1,
    },
    {
      id: 'g25-q7',
      pageNumber: 8,
      questionNumber: '٧',
      questionText: 'إذا كان سعر دفتر + سعر ٥ أقلام = سعر دفترين، قارن بين: القيمة الأولى: سعر ٣ أقلام | القيمة الثانية: سعر دفتر',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بطرح سعر دفتر واحد من الطرفين:\nسعر ٥ أقلام = سعر دفتر واحد.\nبما أن سعر الدفتر يعادل سعر ٥ أقلام، وهو أكبر من سعر ٣ أقلام، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g25-q8',
      pageNumber: 9,
      questionNumber: '٨',
      questionText: 'وزعت ٦٤ طابعة و ٤٨ حاسبة على عدد من الغرف بحيث يكون عدد الحاسبات وعدد الطابعات متساوي في كل غرفة ما أكبر عدد من الطابعات والحاسبات في كل غرفة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨', '١٢', '١٦', '٢٤'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نوجد القاسم المشترك الأكبر للعددين ٦٤ و ٤٨:\n٦٤ = ١٦ × ٤\n٤٨ = ١٦ × ٣\nالقاسم المشترك الأكبر = ١٦.',
      points: 1,
    },
    {
      id: 'g25-q9',
      pageNumber: 10,
      questionNumber: '٩',
      questionText: 'إذا كان كسر{١}{٣} + كسر{١}{٤} + كسر{١}{٥} + كسر{١}{٦} < كسر{١}{س} + كسر{١}{٤} + كسر{١}{٥} + كسر{١}{٦} قارن بين: القيمة الأولى: س | القيمة الثانية: ٢',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بحذف الحدود المتشابهة (كسر{١}{٤} + كسر{١}{٥} + كسر{١}{٦}) من الطرفين:\nكسر{١}{س} > كسر{١}{٣}.\nقد تكون س موجبة أصغر من ٣ مثل ١ أو ٢ أو ٢,٥ (فتتغير المقارنة مع ٢)، كما لم يحدد ما إذا كانت س عدداً صحيحاً أم كسراً.\nلذلك المعطيات غير كافية.',
      points: 1,
    },
    {
      id: 'g25-q10',
      pageNumber: 11,
      questionNumber: '١٠',
      questionText: 'إذا كان س عدد موجب، كسر{١}{٣} + كسر{١}{٤} + كسر{١}{٥} + كسر{١}{٦} > كسر{١}{س} + كسر{١}{٤} + كسر{١}{٥} + كسر{١}{٦} قارن بين: القيمة الأولى: س | القيمة الثانية: ٢',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بحذف الحدود المتشابهة من الطرفين نحصل على: كسر{١}{٣} > كسر{١}{س}.\nبما أن س عدد موجب، فإن قلب الكسرين يقلب إشارة المتباينة: س > ٣.\nبما أن س > ٣، فهي حتماً أكبر من ٢، إذاً القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g25-q11',
      pageNumber: 12,
      questionNumber: '١١',
      questionText: 'إذا س > الصفر، ما النسبة المئوية للمقدار: كسر{٣}{٥٠ س} من س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٪', '٥٪', '٦٪', '١٥٪'],
      correctChoiceIndex: 2,
      detailedExplanation: 'النسبة المئوية للمقدار كسر{٣}{٥٠ س} من س تساوي:\nكسر{٣}{٥٠ س} × س × ١٠٠٪ = كسر{٣}{٥٠} × ١٠٠٪ = ٣ × ٢٪ = ٦٪.',
      points: 1,
    },
    {
      id: 'g25-q12',
      pageNumber: 13,
      questionNumber: '١٢',
      questionText: 'إذا كانت الساعة في الهند ٤ مساءً تكون الساعة في الرياض ٧ مساءً، فإذا أقلعت طائرة من الرياض الساعة ٩ صباحاً ووصلت إلى الهند الساعة ١٢ مساءً، كم مدة الرحلة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٥', '٦', '٧'],
      correctChoiceIndex: 2,
      detailedExplanation: 'توقيت الرياض يسبق توقيت الهند بمقدار ٧ - ٤ = ٣ ساعات.\nعند وصول الطائرة الساعة ١٢ ظهراً (مساءً) بتوقيت الهند، تكون الساعة في الرياض ١٢ + ٣ = ٣ عصراً.\nمدة الرحلة من ٩ صباحاً إلى ٣ عصراً = ٦ ساعات.',
      points: 1,
    },
    {
      id: 'g25-q13',
      pageNumber: 14,
      questionNumber: '١٣',
      questionText: 'إذا كان كسر{٤ س + ص}{س} = ٩ ، أوجد قيمة كسر{س}{ص} ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٣', 'كسر{١}{١٣}', '٥', 'كسر{١}{٥}'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بالضرب التبادلي: ٤ س + ص = ٩ س ← ص = ٩ س - ٤ س = ٥ س.\nإذاً كسر{س}{ص} = كسر{س}{٥ س} = كسر{١}{٥}.',
      points: 1,
    },
    {
      id: 'g25-q14',
      pageNumber: 15,
      questionNumber: '١٤',
      questionText: '٨ + ٠,٨ + ٠,٠٨ + ٠,٠٠٨ + ٠,٠٠٨ =',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨,٨٦٩٠', '٨,٨٨٨٠', '٨,٨٩٦', '٨,٨٨٦٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نرتب الفواصل العشرية ونجمع:\n٨,٠٠٠ + ٠,٨٠٠ + ٠,٠٨٠ + ٠,٠٠٨ + ٠,٠٠٨ = ٨,٨٩٦.',
      points: 1,
    },
    {
      id: 'g25-q15',
      pageNumber: 16,
      questionNumber: '١٥',
      questionText: 'مثلث أطوال أضلاعه ٩ سم، ٨ سم، ٧ سم ومحيط المثلث = محيط المربع، قارن بين: القيمة الأولى: طول ضلع المربع | القيمة الثانية: ٨ سم',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'محيط المثلث = ٩ + ٨ + ٧ = ٢٤ سم = محيط المربع.\nطول ضلع المربع = كسر{٢٤}{٤} = ٦ سم.\nبما أن ٨ سم > ٦ سم، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g25-q16',
      pageNumber: 17,
      questionNumber: '١٦',
      questionText: 'أوجد متوسط الذكور والإناث المستخدمين لتويتر؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q16Fig,
      choices: ['٢٠', '٢٥', '٢٧', '٣٥'],
      correctChoiceIndex: 3,
      detailedExplanation: 'من الرسم البياني لتويتر: عدد الذكور = ٣٥، وعدد الإناث = ٣٥.\nالمتوسط = كسر{٣٥ + ٣٥}{٢} = كسر{٧٠}{٢} = ٣٥.',
      points: 1,
    },
    {
      id: 'g25-q17',
      pageNumber: 18,
      questionNumber: '١٧',
      questionText: 'عددان أصغرهما س والفرق بينهما ١٥ ، س ≠ صفر، أوجد العدد الأكبر؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['س + ١٥', '٢ س + ١٥', '١٥ - س', 'س - ١٥'],
      correctChoiceIndex: 0,
      detailedExplanation: 'العدد الأكبر - العدد الأصغر = ١٥.\nالعدد الأكبر = الأصغر + ١٥ = س + ١٥.',
      points: 1,
    },
    {
      id: 'g25-q18',
      pageNumber: 19,
      questionNumber: '١٨',
      questionText: 'حاصل ضرب الأعداد الكلية { ١٠ ، ١ ، ٥ ، ٠ } = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠', '١٠', '٥٠', '٥٠٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'لأن الصفر من ضمن الأعداد المضروبة، فإن حاصل الضرب الكلي = ٠.',
      points: 1,
    },
    {
      id: 'g25-q19',
      pageNumber: 20,
      questionNumber: '١٩',
      questionText: 'أوجد مساحة الجزء المظلل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q19Fig,
      choices: ['١٠٠', '٧٥', '٥٠', '٢٥'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مساحة المربع الكبير = ١٠ × ١٠ = ١٠٠ سم^{٢}.\nالشكل الأبيض الداخلي رؤوسه عند منتصفات أضلاع المربع، لذا مساحته تساوي نصف مساحة المربع الكبير (٥٠ سم^{٢}).\nومساحة الجزء المظلل = ١٠٠ - ٥٠ = ٥٠ سم^{٢}.',
      points: 1,
    },
    {
      id: 'g25-q20',
      pageNumber: 21,
      questionNumber: '٢٠',
      questionText: 'مثلث مساحته = ٢٨ سم^{٢} ، ارتفاعه ٨ سم ومربع مساحته = ٤٩ سم^{٢} ، قارن بين: القيمة الأولى: طول قاعدة المثلث | القيمة الثانية: طول ضلع المربع',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مساحة المثلث = كسر{١}{٢} × القاعدة × الارتفاع ← ٢٨ = كسر{١}{٢} × القاعدة × ٨ = ٤ × القاعدة ← القاعدة = ٧ سم.\nطول ضلع المربع = جذر{٤٩} = ٧ سم.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g25-q21',
      pageNumber: 22,
      questionNumber: '٢١',
      questionText: 'إذا كان س، ص أعداد طبيعية، ٥^{س} - ٢^{ص} = ٩٣ ، قارن بين: القيمة الأولى: س + ص | القيمة الثانية: ٨',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بالتجريب بقوى العدد ٥ الأكبر من ٩٣: ٥^{٣} = ١٢٥.\n١٢٥ - ٩٣ = ٣٢ = ٢^{٥}.\nإذاً س = ٣ و ص = ٥.\nالقيمة الأولى: س + ص = ٣ + ٥ = ٨.\nالقيمة الثانية = ٨، إذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g25-q22',
      pageNumber: 23,
      questionNumber: '٢٢',
      questionText: 'إذا كان ٣ س - ٤ = ٢ ، كسر{س}{ص} = ٤ ، قارن بين: القيمة الأولى: س | القيمة الثانية: ص^{٢}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'من المعادلة الأولى: ٣ س = ٢ + ٤ = ٦ ← س = ٢.\nمن المعادلة الثانية: كسر{٢}{ص} = ٤ ← ص = كسر{٢}{٤} = كسر{١}{٢}.\nالقيمة الأولى س = ٢، والقيمة الثانية ص^{٢} = (كسر{١}{٢})^{٢} = كسر{١}{٤}.\nبما أن ٢ > كسر{١}{٤}، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g25-q23',
      pageNumber: 24,
      questionNumber: '٢٣',
      questionText: 'إذا كان وزن شخص ١٣٠ كجم ويريد أن يصبح وزنه ٩٠ كجم، كم كيلو جرام يجب أن ينقص وزنه؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '٣٠', '٤٠', '٥٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مقدار النقص المطلوب = ١٣٠ - ٩٠ = ٤٠ كجم.',
      points: 1,
    },
    {
      id: 'g25-q24',
      pageNumber: 25,
      questionNumber: '٢٤',
      questionText: 'قارن بين: القيمة الأولى: كسر{جذر{١٥}}{جذر{٦}} | القيمة الثانية: ٤',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بتربيع القيمتين للمقارنة:\nمربع القيمة الأولى = كسر{١٥}{٦} = ٢,٥.\nمربع القيمة الثانية = ٤^{٢} = ١٦.\nبما أن ١٦ > ٢,٥، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g25-q25',
      pageNumber: 26,
      questionNumber: '٢٥',
      questionText: 'مساحة كل مستطيل = ٥٠٪ من مساحة المستطيل الذي أسفله، فإذا كان مساحة المستطيل الصغير = ٨ سم، أوجد النسبة بين مساحة المستطيل الصغير إلى مساحة المستطيل الكبير؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q25Fig,
      choices: ['كسر{١}{٢}', 'كسر{١}{٣}', 'كسر{١}{٤}', 'كسر{١}{٥}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مساحة المستطيل الصغير = ٨.\nمساحة المستطيل الأوسط = ٢ × ٨ = ١٦.\nمساحة المستطيل الكبير = ٢ × ١٦ = ٣٢.\nالنسبة بين الصغير والكبير = كسر{٨}{٣٢} = كسر{١}{٤}.',
      points: 1,
    },
    {
      id: 'g25-q26',
      pageNumber: 27,
      questionNumber: '٢٦',
      questionText: 'يريد معلم وثلاثة طلاب شراء هدية لطالب في الفصل، دفع المعلم نصف مبلغ الهدية ودفع الثلاثة طلاب الباقي بالتساوي، ما نسبة ما دفعه الطالب الواحد إلى ما دفعه المعلم؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{١}{٢}', 'كسر{١}{٣}', 'كسر{١}{٤}', 'كسر{١}{٥}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نفرض سعر الهدية ٦ أجزاء: دفع المعلم النصف = ٣ أجزاء، وتبقى ٣ أجزاء للطلاب الثلاثة (جزء واحد لكل طالب).\nنسبة ما دفعه الطالب الواحد إلى المعلم = كسر{١}{٣}.',
      points: 1,
    },
    {
      id: 'g25-q27',
      pageNumber: 28,
      questionNumber: '٢٧',
      questionText: '٦ أصدقاء يريدون شراء سلعة بمبلغ ٧٥٠ ريال، ودفع كل شخص نفس المبلغ، قارن بين: القيمة الأولى: المبلغ الذي يدفعه كل شخص | القيمة الثانية: ١٥٠ ريال',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'المبلغ الذي يدفعه كل شخص = كسر{٧٥٠}{٦} = ١٢٥ ريالاً.\nبما أن ١٥٠ ريال > ١٢٥ ريال، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g25-q28',
      pageNumber: 29,
      questionNumber: '٢٨',
      questionText: 'قارن بين: القيمة الأولى: كسر{جذر{٥}}{٣} | القيمة الثانية: كسر{٣}{جذر{٥}}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بالضرب التبادلي بين القيمتين الموجبتين:\nالطرف الأول: جذر{٥} × جذر{٥} = ٥.\nالطرف الثاني: ٣ × ٣ = ٩.\nبما أن ٩ > ٥، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g25-q29',
      pageNumber: 30,
      questionNumber: '٢٩',
      questionText: 'أوجد قيمة كسر{١}{٢^{٣}} × ٥^{٢} × كسر{١}{٥ × كسر{١}{٢^{٤}}} ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{١}{١٠}', '١٠', 'كسر{١}{٥}', '٥'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نبسط الكسر الأخير بقلب مقام المقام إلى البسط:\nكسر{١}{٥ × كسر{١}{٢^{٤}}} = كسر{٢^{٤}}{٥}.\nفتصبح العبارة: كسر{١}{٢^{٣}} × ٥^{٢} × كسر{٢^{٤}}{٥} = ٢^{٤ - ٣} × ٥^{٢ - ١} = ٢ × ٥ = ١٠.',
      points: 1,
    },
    {
      id: 'g25-q30',
      pageNumber: 31,
      questionNumber: '٣٠',
      questionText: 'سلك مطاطي طوله ١٥٠ سم وعند تعليق ثقل ٣ جرام يزيد طوله ٢ سم، فإذا أضيف ثقل فأصبح طول السلك ١٧٠ سم، ما كتلة الثقل؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠', '١٥', '٢٥', '٣٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'الزيادة في الطول = ١٧٠ - ١٥٠ = ٢٠ سم.\nبما أن كل ٢ سم زيادة تقابل ٣ جرامات، فإن:\nكتلة الثقل = كسر{٢٠}{٢} × ٣ = ١٠ × ٣ = ٣٠ جراماً.',
      points: 1,
    },
    {
      id: 'g25-q31',
      pageNumber: 32,
      questionNumber: '٣١',
      questionText: 'إذا كان ٥ ممرضين يراجعون ٥ مرضي في ٥ دقائق، ففي كم دقيقة يراجع ١٠٠ ممرض يراجع ١٠٠ مريض؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٣', '٤', '٥'],
      correctChoiceIndex: 3,
      detailedExplanation: 'باستخدام التناسب الثلاثي (الضرب التبادلي للفاعل والمفعول والزمن):\n٥ × ١٠٠ × س = ١٠٠ × ٥ × ٥ ← س = ٥ دقائق.',
      points: 1,
    },
    {
      id: 'g25-q32',
      pageNumber: 33,
      questionNumber: '٣٢',
      questionText: 'كان نسبة البروتين إلى الكربوهيدرات في وجبة ما ٢ : ٨ ، فإذا كان وزن هذه الوجبة ١٠٠ جرام، كم جرام بروتين في هذه الوجبة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '٨٠', '١٠٠', '١٢٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'مجموع الأجزاء = ٢ + ٨ = ١٠.\nوزن البروتين = كسر{٢}{١٠} × ١٠٠ = ٢٠ جراماً.',
      points: 1,
    },
    {
      id: 'g25-q33',
      pageNumber: 34,
      questionNumber: '٣٣',
      questionText: 'إذا كان ن < الصفر، أي ما يلي أكبر قيمة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['ن', '٢ ن', 'ن^{٢}', 'ن^{٣}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بما أن ن عدد سالب (ن < ٠)، مثلاً ن = -١:\nن = -١ ، ٢ ن = -٢ ، ن^{٢} = ١ ، ن^{٣} = -١.\nالقيمة الموجبة الوحيدة هي ن^{٢}، لذا هي الأكبر قيمة.',
      points: 1,
    },
    {
      id: 'g25-q34',
      pageNumber: 35,
      questionNumber: '٣٤',
      questionText: 'قارن بين: القيمة الأولى: مساحة △ أ ج د | القيمة الثانية: مساحة △ ج و د',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q34Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'المثلثان △ أ ج د و △ ج و د يشتركان في نفس الارتفاع (د و) ولهما قاعدتان متساويتان (أ ج = ج و)، لذلك مساحتاهما متساويتان.',
      points: 1,
    },
    {
      id: 'g25-q35',
      pageNumber: 36,
      questionNumber: '٣٥',
      questionText: '٤ أعداد فردية متوسطهم = ١٠ ، ومتوسط أول عددين = ٨ ، ما متوسط آخر عددين؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨', '١٠', '١٢', '١٤'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مجموع الأعداد الأربعة = ٤ × ١٠ = ٤٠.\nمجموع أول عددين = ٢ × ٨ = ١٦.\nمجموع آخر عددين = ٤٠ - ١٦ = ٢٤.\nمتوسط آخر عددين = كسر{٢٤}{٢} = ١٢.',
      points: 1,
    },
    {
      id: 'g25-q36',
      pageNumber: 37,
      questionNumber: '٣٦',
      questionText: 'كم خُمس في ٤٥٪ ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٢,٢٥', '٢,٥', '٣'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الخُمس الواحد = كسر{١}{٥} = ٢٠٪.\nفي ٤٥٪ يوجد خمسان كاملان (٢٠٪ + ٢٠٪ = ٤٠٪)، ويتبقى ٥٪ لا تكمل خمساً ثالثاً، إذاً الإجابة الصحيحة ٢.',
      points: 1,
    },
    {
      id: 'g25-q37',
      pageNumber: 38,
      questionNumber: '٣٧',
      questionText: 'ثلاثة أعداد ٥ ، ٩ ، س متوسطهم = ١١ ، ما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٩', '١٩', '٢٩', '٣٣'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مجموع الأعداد الثلاثة = ٣ × ١١ = ٣٣.\n٥ + ٩ + س = ٣٣ ← ١٤ + س = ٣٣ ← س = ٣٣ - ١٤ = ١٩.',
      points: 1,
    },
    {
      id: 'g25-q38',
      pageNumber: 39,
      questionNumber: '٣٨',
      questionText: 'مدرسة تستوعب ٥٠٠ طالب وتم قبول ٤٧٠ طالب، ما النسبة المئوية للمقاعد المتبقية؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٪', '٤٪', '٥٪', '٦٪'],
      correctChoiceIndex: 3,
      detailedExplanation: 'عدد المقاعد المتبقية = ٥٠٠ - ٤٧٠ = ٣٠ مقعداً.\nالنسبة المئوية للمقاعد المتبقية = كسر{٣٠}{٥٠٠} × ١٠٠٪ = ٦٪.',
      points: 1,
    },
    {
      id: 'g25-q39',
      pageNumber: 40,
      questionNumber: '٣٩',
      questionText: 'المحل الأول: يبيع على كل ٢ قطعة قماش تحصل على القطعة الثالثة مجاناً | المحل الثاني: يبيع بخصم ٥٠٪ على نفس قطعة القماش ، قارن بين: القيمة الأولى: سعر ٣ قطع في المحل الأول | القيمة الثانية: ٣ قطع في المحل الثاني',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بفرض سعر القطعة الواحدة = ١٠٠ ريال:\nفي المحل الأول: تدفع ثمن قطعتين وتحصل على الثالثة مجاناً = ٢ × ١٠٠ = ٢٠٠ ريال.\nفي المحل الثاني: بخصم ٥٠٪ يصبح سعر القطعة ٥٠ ريالاً، وسعر ٣ قطع = ٣ × ٥٠ = ١٥٠ ريالاً.\nإذاً القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g25-q40',
      pageNumber: 41,
      questionNumber: '٤٠',
      questionText: 'إذا كان كسر{٢^{٥}}{س^{٢}} = كسر{٢^{س + ١}}{١٦}',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٥', '٦', '٧'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بتجريب الخيارات، عند س = ٤:\nالطرف الأيمن = كسر{٢^{٥}}{٤^{٢}} = كسر{٣٢}{١٦} = ٢.\nالطرف الأيسر = كسر{٢^{٤ + ١}}{١٦} = كسر{٢^{٥}}{١٦} = كسر{٣٢}{١٦} = ٢.\nإذاً س = ٤.',
      points: 1,
    },
    {
      id: 'g25-q41',
      pageNumber: 42,
      questionNumber: '٤١',
      questionText: 'أي الآتي عدد ليس أولي؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠١', '٧٧', '٢٣', '٤١'],
      correctChoiceIndex: 1,
      detailedExplanation: 'العدد ٧٧ يقبل القسمة على ٧ و ١١ (٧٧ = ٧ × ١١)، لذلك هو عدد غير أولي.',
      points: 1,
    },
    {
      id: 'g25-q42',
      pageNumber: 43,
      questionNumber: '٤٢',
      questionText: 'أوجد قيمة: ٦ (ج - ١) + ٢ (١١ - ج)؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨ (٥ - ج)', '٨ (ج - ٥)', '٤ (ج - ٤)', '٤ (ج + ٤)'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نفك الأقواس:\n٦ ج - ٦ + ٢٢ - ٢ ج = ٤ ج + ١٦.\nبأخذ ٤ عاملاً مشتركاً = ٤ (ج + ٤).',
      points: 1,
    },
    {
      id: 'g25-q43',
      pageNumber: 44,
      questionNumber: '٤٣',
      questionText: 'قارن بين: القيمة الأولى: قياس الزواية الداخلية للسداسي المنتظم | القيمة الثانية: ١٢٠°',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'قياس الزاوية الداخلية لمضلع منتظم ذي ن ضلعاً = كسر{(ن - ٢) × ١٨٠°}{ن}.\nللسداسي المنتظم: كسر{(٦ - ٢) × ١٨٠°}{٦} = ٤ × ٣٠° = ١٢٠°.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g25-q44',
      pageNumber: 45,
      questionNumber: '٤٤',
      questionText: '١ - ٠,٠٠٠٠١ = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠,٩٩', '٠,٩٩٩', '٠,٩٩٩٩', '٠,٩٩٩٩٩'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نوحد المنازل العشرية: ١,٠٠٠٠٠ - ٠,٠٠٠٠١ = ٠,٩٩٩٩٩.',
      points: 1,
    },
    {
      id: 'g25-q45',
      pageNumber: 46,
      questionNumber: '٤٥',
      questionText: 'قارن بين: القيمة الأولى: ٦٠ | القيمة الثانية: جذر{٤٩} + جذر{١٢}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'جذر{٤٩} = ٧.\nوجذر{١٢} يقع بين ٣ و ٤ (أقل من ٤).\nفيكون مجموع جذر{٤٩} + جذر{١٢} أقل من ٧ + ٤ = ١١.\nبما أن ٦٠ > ١١، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g25-q46',
      pageNumber: 47,
      questionNumber: '٤٦',
      questionText: 'قطعة أرض مستطيلة الشكل طولها ١٥٠٠ م وعرضها ١٠٠٠ م، و ١ كيلو جرام من بذور القمح تغطي ١٥ م^{٢} من الأرض، وعلبة البذور الواحدة تحتوي ٢٠ كيلو جرام من البذور، كم علبة نحتاج لتغطية الأرض كاملة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٥٠٠', '٥٠٠٠', '٧٥٠٠', '١٠٠٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مساحة الأرض = ١٥٠٠ × ١٠٠٠ = ١٥٠٠٠٠٠ م^{٢}.\nكل علبة تحتوي ٢٠ كجم وتغطي: ٢٠ × ١٥ = ٣٠٠ م^{٢}.\nعدد العلب المطلوبة = كسر{١٥٠٠٠٠٠}{٣٠٠} = ٥٠٠٠ علبة.',
      points: 1,
    },
    {
      id: 'g25-q47',
      pageNumber: 48,
      questionNumber: '٤٧',
      questionText: 'مثلث إحدى زواياه قياسها ١٠٠° والزاويتين الآخرتين متساويين في القياس، ما نوع المثلث؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['حاد الزوايا', 'منفرج الزاوية', 'قائم الزاوية', 'متطابق الزوايا'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بما أن إحدى زوايا المثلث قياسها ١٠٠° وهي أكبر من ٩٠°، فإن المثلث منفرج الزاوية.',
      points: 1,
    },
    {
      id: 'g25-q48',
      pageNumber: 49,
      questionNumber: '٤٨',
      questionText: 'خالد ومحمد معهما ٣٠٠ ريال، أخذ خالد الثلث، كم أخذ محمد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠٠', '٢٠٠', '٣٠٠', '٤٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'أخذ خالد الثلث = كسر{١}{٣} × ٣٠٠ = ١٠٠ ريال.\nفيكون ما أخذه محمد (الثلثان الباقيان) = ٣٠٠ - ١٠٠ = ٢٠٠ ريال.',
      points: 1,
    },
  ];
}
