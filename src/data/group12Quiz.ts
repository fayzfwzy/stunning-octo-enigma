import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q8 (Page 9): Equilateral triangle with circle centered at vertex و passing through midpoints م and ن
const Q8_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320">
  <rect width="420" height="320" fill="#ffffff"/>
  <circle cx="210" cy="110" r="78" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <polygon points="210,110 120,266 300,266" fill="none" stroke="#0F172A" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="210" cy="110" r="4" fill="#0F172A"/>
  <circle cx="249" cy="177" r="4" fill="#0F172A"/>
  <circle cx="171" cy="177" r="4" fill="#0F172A"/>
  <text x="210" y="96" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">و</text>
  <text x="270" y="182" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">م</text>
  <text x="148" y="182" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">ن</text>
</svg>`;

// Q10 (Page 11): Pie chart (قمامة ورقية ٣٥٪، قمامة معدنية ١٥٪، قمامة بلاستيكية، قمامة طعام)
const Q10_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320">
  <rect width="420" height="320" fill="#ffffff"/>
  <circle cx="210" cy="160" r="120" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="210" y1="40" x2="210" y2="280" stroke="#0F172A" stroke-width="2"/>
  <line x1="90" y1="160" x2="210" y2="160" stroke="#0F172A" stroke-width="2"/>
  <line x1="210" y1="160" x2="305" y2="235" stroke="#0F172A" stroke-width="2"/>
  <line x1="210" y1="160" x2="250" y2="47" stroke="#0F172A" stroke-width="2"/>
  <text x="266" y="128" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">قمامة ورقية</text>
  <text x="266" y="152" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#1E3A8A" text-anchor="middle">٣٥٪</text>
  <text x="152" y="102" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">قمامة</text>
  <text x="152" y="126" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">بلاستيكية</text>
  <text x="152" y="210" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">قمامة</text>
  <text x="152" y="234" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">طعام</text>
  <text x="255" y="220" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">قمامة</text>
  <text x="255" y="242" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">معدنية</text>
  <text x="242" y="196" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#1E3A8A" text-anchor="middle">١٥٪</text>
</svg>`;

// Q16 (Page 17): Line chart of student scores vs counts (١:٣، ٢:٤، ٣:٣، ٤:٦، ٥:٥، ٦:٢، ٧:٣)
const Q16_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="310" viewBox="0 0 540 310">
  <rect width="540" height="310" fill="#ffffff"/>
  <rect x="16" y="12" width="508" height="286" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="270" y="38" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">عدد الطلاب مقابل الدرجات</text>
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="75" y1="60" x2="495" y2="60"/>
    <line x1="75" y1="90" x2="495" y2="90"/>
    <line x1="75" y1="120" x2="495" y2="120"/>
    <line x1="75" y1="150" x2="495" y2="150"/>
    <line x1="75" y1="180" x2="495" y2="180"/>
    <line x1="75" y1="210" x2="495" y2="210"/>
    <line x1="75" y1="240" x2="495" y2="240" stroke="#64748B" stroke-width="1.5"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" fill="#334155" text-anchor="end">
    <text x="64" y="65">٦</text>
    <text x="64" y="95">٥</text>
    <text x="64" y="125">٤</text>
    <text x="64" y="155">٣</text>
    <text x="64" y="185">٢</text>
    <text x="64" y="215">١</text>
    <text x="64" y="245">٠</text>
  </g>
  <polyline points="110,150 168,120 226,150 284,60 342,90 400,180 458,150" fill="none" stroke="#1D4ED8" stroke-width="3.5" stroke-linejoin="round"/>
  <g fill="#1D4ED8">
    <rect x="105" y="145" width="10" height="10"/>
    <rect x="163" y="115" width="10" height="10"/>
    <rect x="221" y="145" width="10" height="10"/>
    <rect x="279" y="55" width="10" height="10"/>
    <rect x="337" y="85" width="10" height="10"/>
    <rect x="395" y="175" width="10" height="10"/>
    <rect x="453" y="145" width="10" height="10"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="110" y="262">١</text>
    <text x="168" y="262">٢</text>
    <text x="226" y="262">٣</text>
    <text x="284" y="262">٤</text>
    <text x="342" y="262">٥</text>
    <text x="400" y="262">٦</text>
    <text x="458" y="262">٧</text>
  </g>
  <text x="285" y="286" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">الدرجات</text>
</svg>`;

// Q17 (Page 18): Rectangle divided vertically into 4 congruent rectangles of width 1 and height س
const Q17_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="270" viewBox="0 0 440 270">
  <rect width="440" height="270" fill="#ffffff"/>
  <rect x="75" y="40" width="260" height="165" fill="none" stroke="#0F172A" stroke-width="2.8"/>
  <line x1="140" y1="40" x2="140" y2="205" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="205" y1="40" x2="205" y2="205" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="270" y1="40" x2="270" y2="205" stroke="#0F172A" stroke-width="2.2"/>
  <text x="360" y="128" font-family="Cairo, Arial" font-size="24" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <g font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="107" y="236">١</text>
    <text x="172" y="236">١</text>
    <text x="237" y="236">١</text>
    <text x="302" y="236">١</text>
  </g>
</svg>`;

// Q21 (Page 22): Intersecting lines with top horizontal bar, exterior angles س، ص and lower intersection angle ٥٠°
const Q21_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="290" viewBox="0 0 400 290">
  <rect width="400" height="290" fill="#ffffff"/>
  <line x1="100" y1="35" x2="290" y2="260" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="300" y1="35" x2="110" y2="260" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="125" y1="65" x2="275" y2="65" stroke="#0F172A" stroke-width="2.6"/>
  <text x="286" y="54" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <text x="112" y="54" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
  <text x="200" y="185" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٥٠°</text>
</svg>`;

// Q27 (Page 28): Bowtie similar triangles with ٢س - ٣, ١٢, ٨, س + ١
const Q27_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="280" viewBox="0 0 460 280">
  <rect width="460" height="280" fill="#ffffff"/>
  <polygon points="85,45 85,235 280,140" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <polygon points="280,140 380,82 380,198" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="58" y="146" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٢س - ٣</text>
  <text x="195" y="210" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">١٢</text>
  <text x="322" y="94" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٨</text>
  <text x="415" y="146" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">س + ١</text>
</svg>`;

// Q28 (Page 29): Rectangle with orange shaded trapezoid (top 2, bottom 4) and unshaded bottom 4
const Q28_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="270" viewBox="0 0 440 270">
  <rect width="440" height="270" fill="#ffffff"/>
  <polygon points="85,65 155,65 225,205 85,205" fill="#F59E0B" stroke="#0F172A" stroke-width="2.5"/>
  <rect x="85" y="65" width="270" height="140" fill="none" stroke="#0F172A" stroke-width="2.8"/>
  <line x1="155" y1="65" x2="225" y2="205" stroke="#0F172A" stroke-width="2.4"/>
  <text x="120" y="52" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٢</text>
  <text x="155" y="235" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٤</text>
  <text x="290" y="235" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٤</text>
</svg>`;

// Q33 (Page 34): Grouped bar chart (إبل، غنم، بقر، ضأن) for أحمد & محمد
const Q33_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="310" viewBox="0 0 540 310">
  <rect width="540" height="310" fill="#ffffff"/>
  <rect x="16" y="12" width="508" height="286" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="70" y1="45" x2="495" y2="45"/>
    <line x1="70" y1="85" x2="495" y2="85"/>
    <line x1="70" y1="125" x2="495" y2="125"/>
    <line x1="70" y1="165" x2="495" y2="165"/>
    <line x1="70" y1="205" x2="495" y2="205" stroke="#64748B" stroke-width="1.5"/>
  </g>
  <g font-family="Cairo, Arial" font-size="13" fill="#334155" text-anchor="end">
    <text x="60" y="50">٢٠</text>
    <text x="60" y="90">١٥</text>
    <text x="60" y="130">١٠</text>
    <text x="60" y="170">٥</text>
    <text x="60" y="210">٠</text>
  </g>
  <!-- إبل: 5, 7 -->
  <rect x="100" y="165" width="24" height="40" fill="#2563EB"/>
  <text x="112" y="158" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">٥</text>
  <rect x="128" y="149" width="24" height="56" fill="#EA580C"/>
  <text x="140" y="142" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">٧</text>
  <text x="126" y="232" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">إبل</text>
  <!-- غنم: 6, 8 -->
  <rect x="200" y="157" width="24" height="48" fill="#2563EB"/>
  <text x="212" y="150" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">٦</text>
  <rect x="228" y="141" width="24" height="64" fill="#EA580C"/>
  <text x="240" y="134" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">٨</text>
  <text x="226" y="232" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">غنم</text>
  <!-- بقر: 3, 6 -->
  <rect x="300" y="181" width="24" height="24" fill="#2563EB"/>
  <text x="312" y="174" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">٣</text>
  <rect x="328" y="157" width="24" height="48" fill="#EA580C"/>
  <text x="340" y="150" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">٦</text>
  <text x="326" y="232" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">بقر</text>
  <!-- ضأن: 12, 16 -->
  <rect x="400" y="109" width="24" height="96" fill="#2563EB"/>
  <text x="412" y="102" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">١٢</text>
  <rect x="428" y="77" width="24" height="128" fill="#EA580C"/>
  <text x="440" y="70" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">١٦</text>
  <text x="426" y="232" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">ضأن</text>
  <!-- Legend -->
  <rect x="210" y="262" width="14" height="14" fill="#2563EB"/>
  <text x="200" y="274" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="end">أحمد</text>
  <rect x="320" y="262" width="14" height="14" fill="#EA580C"/>
  <text x="310" y="274" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="end">محمد</text>
</svg>`;

// Q42 (Page 43): Square (16 cm²), rectangle (24 cm²), triangle (10 cm²) along segment أ ب
const Q42_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="220" viewBox="0 0 460 220">
  <rect width="460" height="220" fill="#ffffff"/>
  <polygon points="85,155 185,155 185,55" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <rect x="185" y="55" width="130" height="100" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <rect x="315" y="55" width="80" height="100" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <text x="150" y="138" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠ سم²</text>
  <text x="250" y="112" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٢٤ سم²</text>
  <text x="355" y="112" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">١٦ سم²</text>
  <text x="68" y="166" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">ب</text>
  <text x="414" y="166" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">أ</text>
</svg>`;

// Q45 (Page 46): Crossed lines forming 90° apex, lower angles 45° and 35°, interior reflex angle س
const Q45_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="290" viewBox="0 0 400 290">
  <rect width="400" height="290" fill="#ffffff"/>
  <line x1="155" y1="30" x2="310" y2="245" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="245" y1="30" x2="90" y2="245" stroke="#0F172A" stroke-width="2.6"/>
  <polyline points="90,245 200,195 310,245" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M 164 140 A 40 40 0 0 0 236 140" fill="none" stroke="#0F172A" stroke-width="2"/>
  <path d="M 180 204 A 22 22 0 0 1 220 204 L 200 195 Z" fill="#64748B" stroke="#0F172A" stroke-width="1.5"/>
  <text x="200" y="162" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <text x="232" y="96" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٩٠°</text>
  <text x="132" y="218" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٤٥°</text>
  <text x="268" y="218" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٣٥°</text>
</svg>`;

// Q46 (Page 47): Square of side 6 cm with inscribed triangle and inscribed rhombus
const Q46_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="300" viewBox="0 0 320 300">
  <rect width="320" height="300" fill="#ffffff"/>
  <rect x="60" y="35" width="200" height="200" fill="none" stroke="#0F172A" stroke-width="2.8"/>
  <polygon points="160,35 60,235 260,235" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <polygon points="160,35 260,135 160,235 60,135" fill="none" stroke="#0F172A" stroke-width="2.2"/>
</svg>`;

// Q47 (Page 48): Five cars moving in directions (الشرق، شمال شرق، شمال غرب، جنوب، جنوب غرب)
const Q47_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="290" viewBox="0 0 460 290">
  <rect width="460" height="290" fill="#ffffff"/>
  <polygon points="340,145 275,75 160,75 160,215 225,215" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <line x1="225" y1="145" x2="340" y2="145" stroke="#0F172A" stroke-width="2"/>
  <line x1="225" y1="145" x2="275" y2="75" stroke="#0F172A" stroke-width="2"/>
  <line x1="225" y1="145" x2="160" y2="75" stroke="#0F172A" stroke-width="2"/>
  <line x1="225" y1="145" x2="160" y2="215" stroke="#0F172A" stroke-width="2"/>
  <line x1="225" y1="145" x2="225" y2="215" stroke="#0F172A" stroke-width="2"/>
  <circle cx="225" cy="145" r="4" fill="#0F172A"/>
  <text x="372" y="150" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">شرق</text>
  <text x="305" y="58" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">شمال شرق</text>
  <text x="125" y="58" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">شمال غرب</text>
  <text x="115" y="236" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">جنوب غرب</text>
  <text x="230" y="244" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">جنوب</text>
</svg>`;

export async function buildGroup12QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    q8Fig,
    q10Fig,
    q16Fig,
    q17Fig,
    q21Fig,
    q27Fig,
    q28Fig,
    q33Fig,
    q42Fig,
    q45Fig,
    q46Fig,
    q47Fig,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q8_SVG, 420, 320),
    svgStringToPngDataUrl(Q10_SVG, 420, 320),
    svgStringToPngDataUrl(Q16_SVG, 540, 310),
    svgStringToPngDataUrl(Q17_SVG, 440, 270),
    svgStringToPngDataUrl(Q21_SVG, 400, 290),
    svgStringToPngDataUrl(Q27_SVG, 460, 280),
    svgStringToPngDataUrl(Q28_SVG, 440, 270),
    svgStringToPngDataUrl(Q33_SVG, 540, 310),
    svgStringToPngDataUrl(Q42_SVG, 460, 220),
    svgStringToPngDataUrl(Q45_SVG, 400, 290),
    svgStringToPngDataUrl(Q46_SVG, 320, 300),
    svgStringToPngDataUrl(Q47_SVG, 460, 290),
  ]);

  return [
    {
      id: 'g12-q1',
      pageNumber: 2,
      questionNumber: '١',
      questionText: 'شخص معه ٣٠ ورقة نقدية من فئة ٢٠ ريال و ٥ ريال، إذا كان معه ٤٢٠ ريال، فكم عدد الأوراق من فئة ٢٠ ريال؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '١٨', '١٥', '١٢'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بتجريب الخيارات: إذا كان عدد أوراق فئة ٢٠ ريال = ١٨ ورقة، فإن عدد أوراق فئة ٥ ريال = ٣٠ - ١٨ = ١٢ ورقة.\nالمبلغ الإجمالي = (١٨ × ٢٠) + (١٢ × ٥) = ٣٦٠ + ٦٠ = ٤٢٠ ريال، وهو مطابق للمعطى.',
      points: 1,
    },
    {
      id: 'g12-q2',
      pageNumber: 3,
      questionNumber: '٢',
      questionText: 'ما نصف العدد ٢^{٥٠} ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢^{٢٦}', '٢^{٢٥}', '٢^{٤٩}', '١^{٥٠}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نصف العدد يعني القسمة على ٢:\nكسر{٢^{٥٠}}{٢^{١}} = ٢^{٥٠ - ١} = ٢^{٤٩}.',
      points: 1,
    },
    {
      id: 'g12-q3',
      pageNumber: 4,
      questionNumber: '٣',
      questionText: 'ما قيمة كسر{٣}{٤}٪ ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠,٧٥', '٠,٠٧٥', '٠,٠٠٧٥', '٧,٥'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نعلم أن كسر{٣}{٤} = ٠,٧٥.\nوبما أن النسبة المئوية تعني القسمة على ١٠٠:\nكسر{٠,٧٥}{١٠٠} = ٠,٠٠٧٥.',
      points: 1,
    },
    {
      id: 'g12-q4',
      pageNumber: 5,
      questionNumber: '٤',
      questionText: 'أربعة أعداد متوسطهم = ٢٤ ومتوسط أول عددين = ١٠ ما متوسط العددين الآخرين؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٦', '٣٧', '٣٨', '٧٦'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مجموع الأعداد الأربعة = ٤ × ٢٤ = ٩٦.\nمجموع أول عددين = ٢ × ١٠ = ٢٠.\nمجموع العددين الآخرين = ٩٦ - ٢٠ = ٧٦.\nمتوسط العددين الآخرين = كسر{٧٦}{٢} = ٣٨.',
      points: 1,
    },
    {
      id: 'g12-q5',
      pageNumber: 6,
      questionNumber: '٥',
      questionText: '٣، ٥، ٩، ١٥، ٢٣، ....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٢', '٣٣', '٣٥', '٣٦'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نلاحظ نمط الزيادة في المتتابعة:\n٣ + ٢ = ٥\n٥ + ٤ = ٩\n٩ + ٦ = ١٥\n١٥ + ٨ = ٢٣\nوبالتالي نضيف ١٠ للحد التالي: ٢٣ + ١٠ = ٣٣.',
      points: 1,
    },
    {
      id: 'g12-q6',
      pageNumber: 7,
      questionNumber: '٦',
      questionText: 'رجل أعطى زوجته ثُمن الراتب وأعطى ابنته رُبع الراتب وابنه مثلي البنت وتبقى معه ٤٠٠٠ ريال ما راتب الرجل؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٠٠٠', '١٤٠٠٠', '١٦٠٠٠', '٣٢٠٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نصيب الزوجة = كسر{١}{٨}، نصيب البنت = كسر{١}{٤} = كسر{٢}{٨}، نصيب الابن = ٢ × كسر{١}{٤} = كسر{١}{٢} = كسر{٤}{٨}.\nمجموع ما أُعطي = كسر{١}{٨} + كسر{٢}{٨} + كسر{٤}{٨} = كسر{٧}{٨} من الراتب.\nالمتبقي = كسر{١}{٨} من الراتب = ٤٠٠٠ ريال، إذاً الراتب الكلي = ٤٠٠٠ × ٨ = ٣٢٠٠٠ ريال.',
      points: 1,
    },
    {
      id: 'g12-q7',
      pageNumber: 8,
      questionNumber: '٧',
      questionText: '٥ أعداد متتالية مجموعهم ٨٥، ما العدد الأكبر؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٧', '١٨', '١٩', '٢٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'المتوسط الحسابي للأعداد المتتالية يساوي العدد الأوسط = كسر{٨٥}{٥} = ١٧.\nالأعداد الخمسة المتتالية هي: ١٥، ١٦، ١٧، ١٨، ١٩.\nفيكون العدد الأكبر = ١٩.',
      points: 1,
    },
    {
      id: 'g12-q8',
      pageNumber: 9,
      questionNumber: '٨',
      questionText: 'في الشكل المجاور المثلث متطابق الأضلاع طول ضلعه ٦ سم، م منتصف ضلع فيه، ما محيط الدائرة ؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q8Fig,
      choices: ['ط', '٣ ط', '٥ ط', '٦ ط'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بما أن مركز الدائرة هو الرأس و، والنقطة م تقع في منتصف الضلع الذي طوله ٦ سم، فإن نصف قطر الدائرة نق = و م = كسر{٦}{٢} = ٣ سم.\nمحيط الدائرة = ٢ ط نق = ٢ × ٣ × ط = ٦ ط.',
      points: 1,
    },
    {
      id: 'g12-q9',
      pageNumber: 10,
      questionNumber: '٩',
      questionText: 'قارن بين: القيمة الأولى: عدد الدقائق من ٩:١٢ مساءً إلى ٩:٠٢ مساء اليوم التالي | القيمة الثانية: ١٤٩٠ دقيقة',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'اليوم الكامل (٢٤ ساعة) = ٢٤ × ٦٠ = ١٤٤٠ دقيقة.\nمن ٩:١٢ مساءً إلى ٩:٠٢ مساء اليوم التالي = ٢٣ ساعة و ٥٠ دقيقة = (٢٣ × ٦٠) + ٥٠ = ١٣٨٠ + ٥٠ = ١٤٣٠ دقيقة.\nبما أن ١٤٣٠ < ١٤٩٠، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g12-q10',
      pageNumber: 11,
      questionNumber: '١٠',
      questionText: 'إذا تضاعفت النفايات المعدنية على حساب النفايات الورقية، كم تصبح النفايات الورقية؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q10Fig,
      choices: ['١٥٪', '٢٠٪', '٢٥٪', '٣٠٪'],
      correctChoiceIndex: 1,
      detailedExplanation: 'النفايات المعدنية نسبتها ١٥٪، وعندما تتضاعف تزيد بمقدار ١٥٪ إضافية لتصبح ٣٠٪.\nوبما أن الزيادة على حساب النفايات الورقية (٣٥٪)، فإن نسبة النفايات الورقية تصبح: ٣٥٪ - ١٥٪ = ٢٠٪.',
      points: 1,
    },
    {
      id: 'g12-q11',
      pageNumber: 12,
      questionNumber: '١١',
      questionText: 'الأعداد ٨٩، ١٣٩، ١٨٩ تقبل القسمة على ن ولها نفس الباقي، فما أكبر قيمة لـ ن؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠', '٢٥', '٣٠', '٣٥'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نحسب الفروق بين الأعداد: ١٣٩ - ٨٩ = ٥٠، و ١٨٩ - ١٣٩ = ٥٠.\nيجب أن يكون ن قاسماً للعدد ٥٠. وبمراجعة الخيارات: ٢٥ أكبر قيمة تقسم ٥٠، وباقي قسمة كل من ٨٩ و ١٣٩ و ١٨٩ على ٢٥ يساوي ١٤.',
      points: 1,
    },
    {
      id: 'g12-q12',
      pageNumber: 13,
      questionNumber: '١٢',
      questionText: 'إذا كان جذر{س^{٣}} = ٣٤٣، فما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٧', '٤٩', '١٤', '٢١'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نعلم أن ٣٤٣ = ٧^{٣}.\nبتربيع الطرفين للتخلص من الجذر التربيعي:\nس^{٣} = (٧^{٣})^{٢} = (٧^{٢})^{٣} = ٤٩^{٣}.\nبمساواة الأساسات (الأسس متساوية): س = ٤٩.',
      points: 1,
    },
    {
      id: 'g12-q13',
      pageNumber: 14,
      questionNumber: '١٣',
      questionText: 'صرف أحمد ٣٧٥٠ ريال وهي تمثل ١٥٪ من راتبه، ما راتب أحمد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠٠٠٠', '٢٥٠٠٠', '٣٠٠٠٠', '٣٥٠٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'كسر{١٥}{١٠٠} × الراتب = ٣٧٥٠.\nالراتب = ٣٧٥٠ × كسر{١٠٠}{١٥} = ٢٥٠ × ١٠٠ = ٢٥٠٠٠ ريال.',
      points: 1,
    },
    {
      id: 'g12-q14',
      pageNumber: 15,
      questionNumber: '١٤',
      questionText: 'إذا كانت مساحة المربع = مساحة مستطيل طوله ٧ سم وعرضه ٤ سم ، قارن بين: القيمة الأولى: محيط المربع | القيمة الثانية: محيط المستطيل',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مساحة المستطيل = ٧ × ٤ = ٢٨ سم^{٢} = مساحة المربع.\nطول ضلع المربع = جذر{٢٨}، فيكون محيط المربع = ٤ جذر{٢٨} = جذر{١٦ × ٢٨} = جذر{٤٤٨}.\nمحيط المستطيل = ٢ × (٧ + ٤) = ٢٢ = جذر{٤٨٤}.\nوبما أن جذر{٤٨٤} > جذر{٤٤٨}، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g12-q15',
      pageNumber: 16,
      questionNumber: '١٥',
      questionText: 'إذا كان (س + ٣)^{٢٢} = (٩)^{٢٢} ، ما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٦', '٩', '١٢'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بما أن الأسس متساوية (٢٢)، فإن الأساسات متساوية (للحل الموجب الموافق للخيارات):\nس + ٣ = ٩\nس = ٩ - ٣ = ٦.',
      points: 1,
    },
    {
      id: 'g12-q16',
      pageNumber: 17,
      questionNumber: '١٦',
      questionText: 'ما الدرجة التي حصل عليها أكبر عدد من الطلاب؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q16Fig,
      choices: ['٣', '٤', '٥', '٦'],
      correctChoiceIndex: 1,
      detailedExplanation: 'من الرسم البياني، أعلى قمة للمنحنى تبلغ ٦ طلاب على المحور الرأسي، وتقابلها على المحور الأفقي الدرجة ٤.',
      points: 1,
    },
    {
      id: 'g12-q17',
      pageNumber: 18,
      questionNumber: '١٧',
      questionText: 'في الشكل المجاور مستطيل بداخله ٤ مستطيلات تشابه المستطيل الكبير، ما قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q17Fig,
      choices: ['١', '٢', '٣', '٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'أبعاد المستطيل الصغير هي ١ و س، وأبعاد المستطيل الكبير هي س و ٤.\nبما أن المستطيلات متشابهة، فإن نسبة العرض إلى الطول متساوية:\nكسر{١}{س} = كسر{س}{٤}\nبالضرب التبادلي: س^{٢} = ٤، ومنها س = ٢.',
      points: 1,
    },
    {
      id: 'g12-q18',
      pageNumber: 19,
      questionNumber: '١٨',
      questionText: 'إذا كان كسر{أ + ب + ج + د}{٤} = ٨ ، كسر{أ + ب}{٢} = ١٠ أوجد كسر{ج + د}{٢} ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٦', '٩', '١٢'],
      correctChoiceIndex: 1,
      detailedExplanation: 'من المعادلة الأولى: أ + ب + ج + د = ٤ × ٨ = ٣٢.\nمن المعادلة الثانية: أ + ب = ٢ × ١٠ = ٢٠.\nبطرح المعادلتين: ج + د = ٣٢ - ٢٠ = ١٢.\nإذاً كسر{ج + د}{٢} = كسر{١٢}{٢} = ٦.',
      points: 1,
    },
    {
      id: 'g12-q19',
      pageNumber: 20,
      questionNumber: '١٩',
      questionText: 'نقص سعر قلم ١٠٪، وزاد سعر دفتر ١٠٪ فأصبحا متساويين في السعر فإذا كان ثمن الدفتر الأصلي ١٠٠ ريال، كم سعر القلم الأصلي؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١١٠٠', 'كسر{١١٠٠}{٩}', 'كسر{٩}{١١٠٠}', 'كسر{١}{١١٠٠}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'سعر الدفتر بعد زيادة ١٠٪ = ١٠٠ + ١٠ = ١١٠ ريال.\nبعد نقص ١٠٪ من سعر القلم يصبح ٩٠٪ من سعره الأصلي مساوياً لـ ١١٠:\nكسر{٩٠}{١٠٠} × سعر القلم = ١١٠\nسعر القلم = ١١٠ × كسر{١٠٠}{٩٠} = كسر{١١٠٠}{٩} ريال.',
      points: 1,
    },
    {
      id: 'g12-q20',
      pageNumber: 21,
      questionNumber: '٢٠',
      questionText: '٢^{٥} ÷ ٢^{-٤} = ...',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٢^{-٩}', '٢^{٩}', 'كسر{٥}{٤٩}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'عند قسمة الأساسات المتشابهة نطرح الأسس:\n٢^{٥ - (-٤)} = ٢^{٥ + ٤} = ٢^{٩}.',
      points: 1,
    },
    {
      id: 'g12-q21',
      pageNumber: 22,
      questionNumber: '٢١',
      questionText: 'أوجد قيمة س + ص؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q21Fig,
      choices: ['١٣٠', '٢٣٠', '٢١٠', '٣١٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الزاوية الرأسية داخل المثلث العلوي = ٥٠° بالتقابل بالرأس.\nمجموع الزاويتين الداخليتين الأخريين في المثلث = ١٨٠° - ٥٠° = ١٣٠°.\nوبما أن س و ص هما الزاويتان المكملتان لهاتين الزاويتين على استقامة واحدة:\nس + ص = ٣٦٠° - ١٣٠° = ٢٣٠°.',
      points: 1,
    },
    {
      id: 'g12-q22',
      pageNumber: 23,
      questionNumber: '٢٢',
      questionText: 'هند تصنع كيكة فواكه وتحتاج ٥٠ مل من البرتقال و١٥٠ ملم من الليمون فإذا استخدمت ٦٠٠ مل من الليمون فكم تحتاج مل من البرتقال؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٥٠', '١٠٠', '٥٠', '٢٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بالتناسب الطردي:\n٥٠ برتقال ← ١٥٠ ليمون\nس برتقال ← ٦٠٠ ليمون\nس = كسر{٥٠ × ٦٠٠}{١٥٠} = ٥٠ × ٤ = ٢٠٠ مل.',
      points: 1,
    },
    {
      id: 'g12-q23',
      pageNumber: 24,
      questionNumber: '٢٣',
      questionText: 'إذا كان ل ن - م = ل - م ن، فما قيمة ن؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١', '-١', 'ل', 'م'],
      correctChoiceIndex: 0,
      detailedExplanation: 'ننقل الحدود التي تحتوي على ن إلى طرف والبقية إلى الطرف الآخر:\nل ن + م ن = ل + م\nبأخذ ن عاملاً مشتركاً:\nن(ل + م) = ل + م\nبقسمة الطرفين على (ل + م): ن = ١.',
      points: 1,
    },
    {
      id: 'g12-q24',
      pageNumber: 25,
      questionNumber: '٢٤',
      questionText: 'إذا كانت نسبة المتفوقين إلى الكل ١ : ٤ فما نسبتهم المئوية؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٥٪', '٣٠٪', '٣٥٪', '٤٠٪'],
      correctChoiceIndex: 0,
      detailedExplanation: 'النسبة كسر{١}{٤} تعادل كسر{١}{٤} × ١٠٠٪ = ٢٥٪.',
      points: 1,
    },
    {
      id: 'g12-q25',
      pageNumber: 26,
      questionNumber: '٢٥',
      questionText: 'مساحة مربع = محيطه عددياً، فما مساحته بالمتر المربع؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦', '٨', '١٢', '١٦'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نفرض طول ضلع المربع = ل.\nمساحة المربع = ل^{٢}، ومحيطه = ٤ل.\nل^{٢} = ٤ل ← ل = ٤.\nالمساحة = ٤ × ٤ = ١٦ م^{٢}.',
      points: 1,
    },
    {
      id: 'g12-q26',
      pageNumber: 27,
      questionNumber: '٢٦',
      questionText: 'ما عدد المئات في العدد ٧٩٦٣٥؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٧٩٦', '٩٦', '٦٣', '٦'],
      correctChoiceIndex: 0,
      detailedExplanation: 'لإيجاد عدد المئات الكاملة في العدد نقسم على ١٠٠ مع أخذ الجزء الصحيح (حذف خانتي الآحاد والعشرات):\n٧٩٦٣٥ ÷ ١٠٠ = ٧٩٦ مئة.',
      points: 1,
    },
    {
      id: 'g12-q27',
      pageNumber: 28,
      questionNumber: '٢٧',
      questionText: 'المثلثان متشابهان، أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q27Fig,
      choices: ['٦', '٧', '٨', '٩'],
      correctChoiceIndex: 3,
      detailedExplanation: 'من تشابه المثلثين تتناسب الأضلاع المتناظرة:\nكسر{س + ١}{٢س - ٣} = كسر{٨}{١٢} = كسر{٢}{٣}\nبالضرب التبادلي:\n٣(س + ١) = ٢(٢س - ٣)\n٣س + ٣ = ٤س - ٦\nس = ٩.',
      points: 1,
    },
    {
      id: 'g12-q28',
      pageNumber: 29,
      questionNumber: '٢٨',
      questionText: 'إذا كانت مساحة المظلل = ١٥ سم^{٢} أوجد مساحة المستطيل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q28Fig,
      choices: ['٣٢', '٣٥', '٤٠', '٥٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'الشكل المظلل شبه منحرف قاعدتاه ٢ و ٤ وارتفاعه ع (وهو عرض المستطيل):\nمساحة شبه المنحرف = كسر{٢ + ٤}{٢} × ع = ٣ع = ١٥ ← ع = ٥ سم.\nطول المستطيل = ٤ + ٤ = ٨ سم.\nمساحة المستطيل = ٨ × ٥ = ٤٠ سم^{٢}.',
      points: 1,
    },
    {
      id: 'g12-q29',
      pageNumber: 30,
      questionNumber: '٢٩',
      questionText: 'قارن بين: القيمة الأولى: حجم مكعب طول حرفه ٣ سم | القيمة الثانية: حجم ٦٠ مكعب طول حرفه ٠,٥ سم',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'القيمة الأولى = ٣ × ٣ × ٣ = ٢٧ سم^{٣}.\nالقيمة الثانية = ٦٠ × (٠,٥)^{٣} = ٦٠ × كسر{١}{٨} = ٧,٥ سم^{٣}.\nبما أن ٢٧ > ٧,٥، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g12-q30',
      pageNumber: 31,
      questionNumber: '٣٠',
      questionText: 'إذا كتب أحمد مقالة من ٣٧٥ كلمة في ١٥ دقيقة، فكم دقيقة يكتب مقالة من ٢٠٠ كلمة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦', '٧', '٨', '١٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بالتناسب الطردي:\nس = كسر{٢٠٠ × ١٥}{٣٧٥} = كسر{٣٠٠٠}{٣٧٥} = ٨ دقائق.',
      points: 1,
    },
    {
      id: 'g12-q31',
      pageNumber: 32,
      questionNumber: '٣١',
      questionText: 'إذا كان شخص يقرأ خمسة أسباع كتاب في ١٥ يوم ففي كم يوم ينهي الكتاب؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٨', '٢٠', '٢١', '٢٤'],
      correctChoiceIndex: 2,
      detailedExplanation: 'كسر{٥}{٧} من الكتاب يُقرأ في ١٥ يوماً، إذاً كسر{١}{٧} في ٣ أيام.\nلإنهاء الكتاب كاملاً (كسر{٧}{٧}): ٣ × ٧ = ٢١ يوماً.',
      points: 1,
    },
    {
      id: 'g12-q32',
      pageNumber: 33,
      questionNumber: '٣٢',
      questionText: 'ما قيمة ٢ - ٠,٠٠١ ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١,٠٠٩', '١٠,٩٩', '١,٩٩٩', '١,٩٩٩٩'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نضع الفاصلة والأصفار للموازنة: ٢,٠٠٠ - ٠,٠٠١ = ١,٩٩٩.',
      points: 1,
    },
    {
      id: 'g12-q33',
      pageNumber: 34,
      questionNumber: '٣٣',
      questionText: 'ما نسبة ما يملكه أحمد إلى محمد في الغنم؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q33Fig,
      choices: ['كسر{١}{٢}', 'كسر{١}{٣}', 'كسر{٢}{٣}', 'كسر{٣}{٤}'],
      correctChoiceIndex: 3,
      detailedExplanation: 'من الرسم البياني عند عمود الغنم:\nيملك أحمد = ٦، ويملك محمد = ٨.\nالنسبة = كسر{٦}{٨} = كسر{٣}{٤}.',
      points: 1,
    },
    {
      id: 'g12-q34',
      pageNumber: 35,
      questionNumber: '٣٤',
      questionText: 'قارن بين: القيمة الأولى: ٢^{٥} | القيمة الثانية: ٥^{٢}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'القيمة الأولى: ٢^{٥} = ٢ × ٢ × ٢ × ٢ × ٢ = ٣٢.\nالقيمة الثانية: ٥^{٢} = ٥ × ٥ = ٢٥.\nبما أن ٣٢ > ٢٥، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g12-q35',
      pageNumber: 36,
      questionNumber: '٣٥',
      questionText: 'إذا ظمئ جمل فإن نسبة الماء في جسده ٨٤٪ وعندما يشرب يصبح وزنه ٨٠٠ كجم وتصبح نسبة الماء إلى وزنه ٨٥٪ فما وزنه وهو ظمآن؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٧٥٠ كجم', '٧٠٠ كجم', '٦٢٠ كجم', '٦٨٠ كجم'],
      correctChoiceIndex: 0,
      detailedExplanation: 'كمية المادة الجافة (غير الماء) ثابتة في الحالتين:\nوهو ظمآن نسبتها = ١٠٠٪ - ٨٤٪ = ١٦٪ من وزنه س.\nبعد الشرب نسبتها = ١٠٠٪ - ٨٥٪ = ١٥٪ من ٨٠٠ كجم.\nإذاً كسر{١٦}{١٠٠} × س = كسر{١٥}{١٠٠} × ٨٠٠\n١٦س = ١٢٠٠٠ ← س = كسر{١٢٠٠٠}{١٦} = ٧٥٠ كجم.',
      points: 1,
    },
    {
      id: 'g12-q36',
      pageNumber: 37,
      questionNumber: '٣٦',
      questionText: 'إذا كان جذر{٢} + جذر{٢} + جذر{٢} + جذر{٢} = جذر{س} أوجد قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨', '١٦', '٢٤', '٣٢'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بجمع الجذور المتشابهة في الطرف الأيمن:\n٤ جذر{٢} = جذر{س}\nبتربيع الطرفين: (٤)^{٢} × ٢ = س ← س = ١٦ × ٢ = ٣٢.',
      points: 1,
    },
    {
      id: 'g12-q37',
      pageNumber: 38,
      questionNumber: '٣٧',
      questionText: 'ما عدد الأعداد الصحيحة من ١ إلى ٤٠ التي تحتوي خاناتها على ٢ أو ٣ كليهما؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '٢٢', '٢٤', '٢٦'],
      correctChoiceIndex: 2,
      detailedExplanation: 'الأعداد التي تحتوي على ٢ أو ٣ هي:\n- في العشرة الأولى (١–١٠): ٢، ٣ (عددان).\n- في العشرة الثانية (١١–٢٠): ١٢، ١٣، ٢٠ (٣ أعداد).\n- من ٢١ إلى ٢٩: جميعها تحتوي ٢ (٩ أعداد).\n- من ٣٠ إلى ٣٩: جميعها تحتوي ٣ (١٠ أعداد).\nالمجموع الكلي = ٢ + ٣ + ٩ + ١٠ = ٢٤ عدداً.',
      points: 1,
    },
    {
      id: 'g12-q38',
      pageNumber: 39,
      questionNumber: '٣٨',
      questionText: 'إذا كان : كسر{١}{س} + س = ٥ ، إذا كان كسر{١}{س^{٢}} + س^{٢} = ....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٥', '٢٣', '٢٠', '١٧'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بتربيع طرفي المعادلة (كسر{١}{س} + س)^{٢} = ٥^{٢}:\nكسر{١}{س^{٢}} + ٢ × كسر{١}{س} × س + س^{٢} = ٢٥\nكسر{١}{س^{٢}} + س^{٢} + ٢ = ٢٥\nكسر{١}{س^{٢}} + س^{٢} = ٢٥ - ٢ = ٢٣.',
      points: 1,
    },
    {
      id: 'g12-q39',
      pageNumber: 40,
      questionNumber: '٣٩',
      questionText: 'محمد يقطع ٦٠ كلم/ساعة وبعد ساعتين كان المتبقي ٢٠٪ من المسافة، كم المسافة الكلية؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٠ كم', '١٨٠ كم', '١٥٠ كم', '٢٢٠ كم'],
      correctChoiceIndex: 2,
      detailedExplanation: 'المسافة المقطوعة في ساعتين = ٢ × ٦٠ = ١٢٠ كم.\nبما أن المتبقي ٢٠٪، فإن ١٢٠ كم تمثل ٨٠٪ من المسافة الكلية.\nالمسافة الكلية = ١٢٠ × كسر{١٠٠}{٨٠} = ١٥٠ كم.',
      points: 1,
    },
    {
      id: 'g12-q40',
      pageNumber: 41,
      questionNumber: '٤٠',
      questionText: 'حظيرة كلها ضأن ما عدا ١٠، وكلها إبل ما عدا ١٢، وكلها بقر ما عدا ١٤، كم عدد الإبل؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١', '٤', '٥', '٦'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نجمع الأعداد المعطاة ونقسم على ٢ لإيجاد المجموع الكلي للحيوانات:\nالعدد الكلي = كسر{١٠ + ١٢ + ١٤}{٢} = كسر{٣٦}{٢} = ١٨ حيواناً.\nعدد الإبل = العدد الكلي - ١٢ = ١٨ - ١٢ = ٦.',
      points: 1,
    },
    {
      id: 'g12-q41',
      pageNumber: 42,
      questionNumber: '٤١',
      questionText: 'إذا كانت هناك حلوى تتكون من سبعة مواد وكانت ثلاثة مواد منها تشكل أكثر من ٩٩٪ من الحلوى فقارن بين: القيمة الأولى: نسبة الأربع المواد الباقية | القيمة الثانية: ١٪',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مجموع نسب جميع المواد = ١٠٠٪.\nبما أن الثلاث مواد تشكل أكثر من ٩٩٪، فإن المواد الأربع المتبقية تشكل أقل من (١٠٠٪ - ٩٩٪) أي أقل من ١٪.\nلذلك القيمة الثانية (١٪) أكبر.',
      points: 1,
    },
    {
      id: 'g12-q42',
      pageNumber: 43,
      questionNumber: '٤٢',
      questionText: 'في الشكل المجاور: مساحات مربع ومستطيل ومثلث متلاصقين، ما طول أ ب ؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q42Fig,
      choices: ['١٥ سم', '١٦ سم', '١٧ سم', '١٤ سم'],
      correctChoiceIndex: 0,
      detailedExplanation: 'طول ضلع المربع = جذر{١٦} = ٤ سم (وهو ارتفاع الشكل بالكامل).\nطول المستطيل = كسر{٢٤}{٤} = ٦ سم.\nمساحة المثلث = كسر{١}{٢} × القاعدة × ٤ = ١٠ ← القاعدة = ٥ سم.\nطول أ ب = ٤ + ٦ + ٥ = ١٥ سم.',
      points: 1,
    },
    {
      id: 'g12-q43',
      pageNumber: 44,
      questionNumber: '٤٣',
      questionText: 'متوازي مستطيلات النسبة بين الطول : الارتفاع : العرض = ٦ : ٢ : ٥ على الترتيب ما ارتفاعه إذا علمت أن حجمه = ١٦٢٠ م^{٣}',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤ م', '٥ م', '٦ م', '٧ م'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نفرض الأبعاد: الطول = ٦س، الارتفاع = ٢س، العرض = ٥س.\nالحجم = ٦س × ٢س × ٥س = ٦٠س^{٣} = ١٦٢٠.\nس^{٣} = كسر{١٦٢٠}{٦٠} = ٢٧ ← س = ٣.\nالارتفاع = ٢س = ٢ × ٣ = ٦ م.',
      points: 1,
    },
    {
      id: 'g12-q44',
      pageNumber: 45,
      questionNumber: '٤٤',
      questionText: 'قارن بين: القيمة الأولى: ١ | القيمة الثانية: ١ كسر{٢}{٩} ÷ كسر{٤}{٩}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نرفع الكسر في القيمة الثانية: ١ كسر{٢}{٩} = كسر{١١}{٩}.\nالقيمة الثانية = كسر{١١}{٩} ÷ كسر{٤}{٩} = كسر{١١}{٩} × كسر{٩}{٤} = كسر{١١}{٤} = ٢,٧٥.\nبما أن ٢,٧٥ > ١، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g12-q45',
      pageNumber: 46,
      questionNumber: '٤٥',
      questionText: 'في الشكل المجاور قارن بين: القيمة الأولى: س | القيمة الثانية: ١٩٠',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q45Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'الزاوية العلوية داخل الرباعي المقعر = ٩٠° بالتقابل بالرأس.\nمجموع زوايا الشكل الرباعي = ٣٦٠°:\nس = ٣٦٠ - (٩٠ + ٤٥ + ٣٥) = ٣٦٠ - ١٧٠ = ١٩٠.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g12-q46',
      pageNumber: 47,
      questionNumber: '٤٦',
      questionText: 'في الشكل المقابل مربع طول ضلعه ٦ سم، بداخله مثلث ومعين، قارن بين: القيمة الأولى: مساحة المثلث | القيمة الثانية: مساحة المعين',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q46Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مساحة المربع = ٦ × ٦ = ٣٦ سم^{٢}.\nمساحة المثلث = كسر{١}{٢} × القاعدة × الارتفاع = كسر{١}{٢} × ٦ × ٦ = ١٨ سم^{٢} (نصف المربع).\nمساحة المعين = كسر{١}{٢} × حاصل ضرب القطرين = كسر{١}{٢} × ٦ × ٦ = ١٨ سم^{٢} (نصف المربع).\nالقيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g12-q47',
      pageNumber: 48,
      questionNumber: '٤٧',
      questionText: 'خمس سيارات ينطلقن من نقطة محددة بسرعة متساوية ويقفون في نفس الوقت فإذا تحركوا في الاتجاهات (الشرق - شمال شرق - شمال غرب - جنوب - جنوب غرب)',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q47Fig,
      choices: ['خماسي منتظم', 'خماسي غير منتظم', 'سداسي منتظم', 'سداسي غير منتظم'],
      correctChoiceIndex: 1,
      detailedExplanation: 'انطلاق ٥ سيارات من نفس النقطة بنفس السرعة وفي نفس الزمن يعطي ٥ رؤوس متساوية البعد عن المركز لتكوين مضلع خماسي.\nوبما أن الزوايا المحصورة بين الاتجاهات غير متساوية (٤٥° بين الشرق وشمال شرق، و٩٠° بين شمال شرق وشمال غرب)، فإن المضلع خماسي غير منتظم.',
      points: 1,
    },
    {
      id: 'g12-q48',
      pageNumber: 49,
      questionNumber: '٤٨',
      questionText: 'إذا كان ن × ن^{-ن} × ن = ن × ن فإن ن = ....',
      hasFigure: false,
      figureType: 'none',
      choices: ['صفر', '٢', '١', '٣'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بقسمة الطرفين على (ن × ن) مع ن ≠ ٠:\nن^{-ن} = ١.\nبتجريب الخيارات: عند ن = ١ ← ١^{-١} = ١ (صحيح). وعند ن = ٢ ← ٢^{-٢} = كسر{١}{٤} ≠ ١.\nإذاً ن = ١.',
      points: 1,
    },
  ];
}
