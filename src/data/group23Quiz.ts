import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q8 (Page 9): Rhombus split by horizontal diagonal, 100° top & bottom, س left-top, ص right-top & right-bottom
const Q8_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="320" viewBox="0 0 380 320">
  <rect width="380" height="320" fill="#ffffff"/>
  <polygon points="190,26 300,160 190,294 80,160" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="80" y1="160" x2="300" y2="160" stroke="#0F172A" stroke-width="2.2"/>
  <text x="190" y="76" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠٠°</text>
  <text x="190" y="256" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠٠°</text>
  <text x="116" y="150" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <text x="262" y="149" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
  <text x="262" y="184" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
</svg>`;

// Q10 (Page 11): Square side 2cm with midpoints marked on top & left edges, shaded middle quadrilateral/triangle region
const Q10_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="300" viewBox="0 0 320 300">
  <rect width="320" height="300" fill="#ffffff"/>
  <polygon points="60,45 160,45 260,245 60,145" fill="#F59E0B" stroke="none"/>
  <rect x="60" y="45" width="200" height="200" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="160" y1="45" x2="260" y2="245" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="60" y1="145" x2="260" y2="245" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Midpoint tick marks on top edge -->
  <line x1="110" y1="38" x2="110" y2="52" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="210" y1="38" x2="210" y2="52" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Midpoint tick marks on left edge -->
  <line x1="53" y1="95" x2="67" y2="95" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="53" y1="195" x2="67" y2="195" stroke="#0F172A" stroke-width="2.2"/>
</svg>`;

// Q11 (Page 12): Comparison between Cube (4cm) and Cuboid (8cm × 2cm × 4cm)
const Q11_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="250" viewBox="0 0 540 250">
  <rect width="540" height="250" fill="#ffffff"/>
  <!-- Right: Cube (4 cm) -->
  <g transform="translate(365,55)">
    <polygon points="0,30 85,30 112,6 27,6" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="0" y="30" width="85" height="85" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.2"/>
    <polygon points="85,30 112,6 112,91 85,115" fill="#F1F5F9" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="42" y="142" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٤ سم</text>
  </g>
  <!-- Left: Cuboid (8 cm × 2 cm × 4 cm) -->
  <g transform="translate(55,55)">
    <polygon points="0,34 150,34 195,4 45,4" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="0" y="34" width="150" height="82" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.2"/>
    <polygon points="150,34 195,4 195,86 150,116" fill="#F1F5F9" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="75" y="144" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٨ سم</text>
    <text x="195" y="116" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">٢ سم</text>
    <text x="228" y="52" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">٤ سم</text>
  </g>
</svg>`;

// Q12 (Page 13): Right triangle أ ب ج (angle ب = 90), د midpoint of أ ج, د هـ perpendicular to ب ج
const Q12_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="290" viewBox="0 0 460 290">
  <rect width="460" height="290" fill="#ffffff"/>
  <polygon points="365,65 365,215 110,215" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="237.5" y1="140" x2="237.5" y2="215" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Right angle boxes -->
  <rect x="347" y="197" width="18" height="18" fill="#F59E0B" fill-opacity="0.45" stroke="#0F172A" stroke-width="1.8"/>
  <rect x="219.5" y="197" width="18" height="18" fill="#F59E0B" fill-opacity="0.45" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Equal halves ticks on hypotenuse -->
  <line x1="296" y1="95" x2="306" y2="111" stroke="#0F172A" stroke-width="2"/>
  <line x1="302" y1="91" x2="312" y2="107" stroke="#0F172A" stroke-width="2"/>
  <line x1="168" y1="170" x2="178" y2="186" stroke="#0F172A" stroke-width="2"/>
  <line x1="174" y1="166" x2="184" y2="182" stroke="#0F172A" stroke-width="2"/>
  <!-- Dimension bars -->
  <line x1="95" y1="190" x2="352" y2="40" stroke="#0F172A" stroke-width="1.8"/>
  <line x1="91" y1="183" x2="99" y2="197" stroke="#0F172A" stroke-width="1.8"/>
  <line x1="348" y1="33" x2="356" y2="47" stroke="#0F172A" stroke-width="1.8"/>
  <line x1="110" y1="242" x2="365" y2="242" stroke="#0F172A" stroke-width="1.8"/>
  <line x1="110" y1="234" x2="110" y2="250" stroke="#0F172A" stroke-width="1.8"/>
  <line x1="365" y1="234" x2="365" y2="250" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Labels -->
  <text x="382" y="72" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">أ</text>
  <text x="382" y="222" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">ب</text>
  <text x="86" y="222" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">ج</text>
  <text x="237" y="128" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">د</text>
  <text x="237" y="236" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">هـ</text>
  <text x="206" y="102" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">٥ سم</text>
  <text x="237" y="270" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">٤ سم</text>
</svg>`;

// Q13 (Page 14): Intersecting triangles with angles 25°, 60°, 65°, and unknown س
const Q13_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="290" viewBox="0 0 400 290">
  <rect width="400" height="290" fill="#ffffff"/>
  <polygon points="325,35 325,255 65,255" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
  <polygon points="95,48 325,160 325,255" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="303" y="88" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٦٠°</text>
  <text x="268" y="122" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٦٥°</text>
  <text x="148" y="92" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٢٥°</text>
  <text x="304" y="230" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q18 (Page 19): Right triangle (30°, 90°, ص) with extended base on left showing exterior angle س
const Q18_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240" viewBox="0 0 420 240">
  <rect width="420" height="240" fill="#ffffff"/>
  <polygon points="340,45 340,185 180,185" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="65" y1="185" x2="180" y2="185" stroke="#0F172A" stroke-width="2.6"/>
  <rect x="322" y="167" width="18" height="18" fill="none" stroke="#0F172A" stroke-width="1.8"/>
  <text x="318" y="92" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">٣٠°</text>
  <text x="306" y="175" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">٩٠°</text>
  <text x="210" y="176" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
  <text x="150" y="176" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q21 (Page 22): Grouped vertical bar chart comparing 4 cars at 5 timestamps
const Q21_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="330" viewBox="0 0 560 330">
  <rect width="560" height="330" fill="#ffffff"/>
  <rect x="10" y="10" width="540" height="310" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="95" y="34" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A">المسافة</text>
  <!-- Horizontal grid lines y=40 (100) to y=260 (0), step 22px per 10 -->
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="58" y1="40" x2="430" y2="40"/>
    <line x1="58" y1="62" x2="430" y2="62"/>
    <line x1="58" y1="84" x2="430" y2="84"/>
    <line x1="58" y1="106" x2="430" y2="106"/>
    <line x1="58" y1="128" x2="430" y2="128"/>
    <line x1="58" y1="150" x2="430" y2="150"/>
    <line x1="58" y1="172" x2="430" y2="172"/>
    <line x1="58" y1="194" x2="430" y2="194"/>
    <line x1="58" y1="216" x2="430" y2="216"/>
    <line x1="58" y1="238" x2="430" y2="238"/>
    <line x1="58" y1="260" x2="430" y2="260" stroke="#64748B" stroke-width="1.5"/>
  </g>
  <g font-family="Arial" font-size="12" fill="#334155" text-anchor="end">
    <text x="50" y="44">100</text>
    <text x="50" y="66">90</text>
    <text x="50" y="88">80</text>
    <text x="50" y="110">70</text>
    <text x="50" y="132">60</text>
    <text x="50" y="154">50</text>
    <text x="50" y="176">40</text>
    <text x="50" y="198">30</text>
    <text x="50" y="220">20</text>
    <text x="50" y="242">10</text>
    <text x="50" y="264">0</text>
  </g>
  <!-- 08:00 (60,70,70,60) -->
  <rect x="74" y="128" width="9" height="132" fill="#2563EB"/>
  <rect x="85" y="106" width="9" height="154" fill="#F97316"/>
  <rect x="96" y="106" width="9" height="154" fill="#94A3B8"/>
  <rect x="107" y="128" width="9" height="132" fill="#FACC15"/>
  <!-- 09:00 (50,90,50,50) -->
  <rect x="148" y="150" width="9" height="110" fill="#2563EB"/>
  <rect x="159" y="62" width="9" height="198" fill="#F97316"/>
  <rect x="170" y="150" width="9" height="110" fill="#94A3B8"/>
  <rect x="181" y="150" width="9" height="110" fill="#FACC15"/>
  <!-- 10:00 (70,50,70,70) -->
  <rect x="222" y="106" width="9" height="154" fill="#2563EB"/>
  <rect x="233" y="150" width="9" height="110" fill="#F97316"/>
  <rect x="244" y="106" width="9" height="154" fill="#94A3B8"/>
  <rect x="255" y="106" width="9" height="154" fill="#FACC15"/>
  <!-- 11:00 (40,60,30,30) -->
  <rect x="296" y="172" width="9" height="88" fill="#2563EB"/>
  <rect x="307" y="128" width="9" height="132" fill="#F97316"/>
  <rect x="318" y="194" width="9" height="66" fill="#94A3B8"/>
  <rect x="329" y="194" width="9" height="66" fill="#FACC15"/>
  <!-- 12:00 (60,70,80,60) -->
  <rect x="370" y="128" width="9" height="132" fill="#2563EB"/>
  <rect x="381" y="106" width="9" height="154" fill="#F97316"/>
  <rect x="392" y="84" width="9" height="176" fill="#94A3B8"/>
  <rect x="403" y="128" width="9" height="132" fill="#FACC15"/>
  <!-- X-Axis labels -->
  <g font-family="Arial" font-size="12" fill="#334155" text-anchor="middle">
    <text x="95" y="280">08:00</text>
    <text x="169" y="280">09:00</text>
    <text x="243" y="280">10:00</text>
    <text x="317" y="280">11:00</text>
    <text x="391" y="280">12:00</text>
  </g>
  <text x="390" y="305" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">الزمن</text>
  <!-- Legend -->
  <g font-family="Cairo, Arial" font-size="13" fill="#0F172A">
    <rect x="444" y="86" width="12" height="12" fill="#2563EB"/>
    <text x="462" y="97">السيارة الأولى</text>
    <rect x="444" y="120" width="12" height="12" fill="#F97316"/>
    <text x="462" y="131">السيارة الثانية</text>
    <rect x="444" y="154" width="12" height="12" fill="#94A3B8"/>
    <text x="462" y="165">السيارة الثالثة</text>
    <rect x="444" y="188" width="12" height="12" fill="#FACC15"/>
    <text x="462" y="199">السيارة الرابعة</text>
  </g>
</svg>`;

// Q22 (Page 23): Table of sports counts (Total = 100)
const Q22_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="250" viewBox="0 0 420 250">
  <rect width="420" height="250" fill="#ffffff"/>
  <rect x="20" y="18" width="380" height="214" fill="#FFFFFF" stroke="#0F172A" stroke-width="2"/>
  <line x1="175" y1="18" x2="175" y2="232" stroke="#0F172A" stroke-width="2"/>
  <line x1="20" y1="60" x2="400" y2="60" stroke="#0F172A" stroke-width="1.6"/>
  <line x1="20" y1="103" x2="400" y2="103" stroke="#0F172A" stroke-width="1.6"/>
  <line x1="20" y1="146" x2="400" y2="146" stroke="#0F172A" stroke-width="1.6"/>
  <line x1="20" y1="189" x2="400" y2="189" stroke="#0F172A" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="288" y="47">كرة الطائرة</text><text x="98" y="47">٢٠</text>
    <text x="288" y="90">كرة قدم</text><text x="98" y="90">٣٠</text>
    <text x="288" y="133">كرة يد</text><text x="98" y="133">٢٠</text>
    <text x="288" y="176">كرة سلة</text><text x="98" y="176">٢٠</text>
    <text x="288" y="219">كرة ماء</text><text x="98" y="219">١٠</text>
  </g>
</svg>`;

// Q26 (Page 27): Triangle with 55°, 75°, س
const Q26_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="260" viewBox="0 0 360 260">
  <rect width="360" height="260" fill="#ffffff"/>
  <polygon points="180,36 55,226 305,226" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="180" y="92" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٥٥°</text>
  <text x="255" y="213" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٧٥°</text>
  <text x="98" y="213" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q44 (Page 45): Square pyramid
const Q44_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="280" viewBox="0 0 320 280">
  <rect width="320" height="280" fill="#ffffff"/>
  <line x1="150" y1="30" x2="112" y2="188" stroke="#0F172A" stroke-width="2" stroke-dasharray="6,5"/>
  <line x1="65" y1="205" x2="112" y2="188" stroke="#0F172A" stroke-width="2" stroke-dasharray="6,5"/>
  <line x1="112" y1="188" x2="262" y2="215" stroke="#0F172A" stroke-width="2" stroke-dasharray="6,5"/>
  <line x1="150" y1="30" x2="65" y2="205" stroke="#0F172A" stroke-width="2.5"/>
  <line x1="150" y1="30" x2="215" y2="245" stroke="#0F172A" stroke-width="2.5"/>
  <line x1="150" y1="30" x2="262" y2="215" stroke="#0F172A" stroke-width="2.5"/>
  <polyline points="65,205 215,245 262,215" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
</svg>`;

// Q47 (Page 48): Polygon perimeter diagram (2.4, 1.5, 1.5, 2.1, 1.25, 1.25, 1.5)
const Q47_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="270" viewBox="0 0 460 270">
  <rect width="460" height="270" fill="#ffffff"/>
  <polygon points="122,90 315,62 390,130 315,190 155,190 112,232 52,162" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="215" y="60" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">٢,٤</text>
  <text x="368" y="92" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">١,٥</text>
  <text x="368" y="182" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">١,٥</text>
  <text x="235" y="218" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">٢,١</text>
  <text x="155" y="232" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">١,٢٥</text>
  <text x="58" y="215" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">١,٢٥</text>
  <text x="72" y="114" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">١,٥</text>
</svg>`;

export async function buildGroup23QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    q8Fig,
    q10Fig,
    q11Fig,
    q12Fig,
    q13Fig,
    q18Fig,
    q21Fig,
    q22Fig,
    q26Fig,
    q44Fig,
    q47Fig,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q8_SVG, 380, 320),
    svgStringToPngDataUrl(Q10_SVG, 320, 300),
    svgStringToPngDataUrl(Q11_SVG, 540, 250),
    svgStringToPngDataUrl(Q12_SVG, 460, 290),
    svgStringToPngDataUrl(Q13_SVG, 400, 290),
    svgStringToPngDataUrl(Q18_SVG, 420, 240),
    svgStringToPngDataUrl(Q21_SVG, 560, 330),
    svgStringToPngDataUrl(Q22_SVG, 420, 250),
    svgStringToPngDataUrl(Q26_SVG, 360, 260),
    svgStringToPngDataUrl(Q44_SVG, 320, 280),
    svgStringToPngDataUrl(Q47_SVG, 460, 270),
  ]);

  return [
    {
      id: 'g23-q1',
      pageNumber: 2,
      questionNumber: '١',
      questionText: '(كسر{٧}{٩})^{-٣} ÷ (كسر{٩}{٧})^{٣} = ...............',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{٤٩}{٨١}', 'كسر{٨١}{٤٩}', '١', '٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'عند تغيير إشارة الأس السالب نقلب الكسر:\n(كسر{٧}{٩})^{-٣} = (كسر{٩}{٧})^{٣}.\nفتصبح المسألة: (كسر{٩}{٧})^{٣} ÷ (كسر{٩}{٧})^{٣} = (كسر{٩}{٧})^{٣ - ٣} = (كسر{٩}{٧})^{٠} = ١.',
      points: 1,
    },
    {
      id: 'g23-q2',
      pageNumber: 3,
      questionNumber: '٢',
      questionText: 'إذا اشترت هند ٧ فساتين وحذاء بمبلغ ٥٠٠ ريال واشترت نوره ٧ فساتين وحقيبة بمبلغ ٧٠٠ ريال، قارن بين: القيمة الأولى: سعر الحقيبة | القيمة الثانية: سعر الحذاء',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: '٧ فساتين + الحذاء = ٥٠٠ ريال، و ٧ فساتين + الحقيبة = ٧٠٠ ريال.\nبما أن سعر الفساتين السبعة ثابت في الحالتين والمبلغ الإجمالي للحقيبة مع الفساتين (٧٠٠) أكبر من مبلغ الحذاء مع الفساتين (٥٠٠)، فإن سعر الحقيبة أكبر من سعر الحذاء.\nلذلك القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g23-q3',
      pageNumber: 4,
      questionNumber: '٣',
      questionText: 'إذا كان درجات أحمد أكبر من درجات محمد بـ ٥ درجات، ونسبة درجات أحمد = ٦٠٪ مجموع درجاتهم، كم درجات أحمد ومحمد على الترتيب؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠ ، ٥', '١٥ ، ١٠', '٢٠ ، ١٥', '٢٥ ، ٢٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بتجريب الخيارات: إذا كانت درجات أحمد ١٥ ودرجات محمد ١٠:\nالفرق بينهما = ١٥ - ١٠ = ٥ درجات (مطابق).\nالمجموع = ١٥ + ١٠ = ٢٥ درجة.\nنسبة درجات أحمد = كسر{١٥}{٢٥} × ١٠٠٪ = ٦٠٪ (مطابق).',
      points: 1,
    },
    {
      id: 'g23-q4',
      pageNumber: 5,
      questionNumber: '٤',
      questionText: 'تُوزع فاطمة ٦٥ زر على ٥ صناديق، وضعت في الصندوق الأول ٥ أزرار وفي الصندوق الثاني ٧ أزرار وفي الصندوق الثالث ١١ زر وفي الصندوق الرابع ١٧ زر، كم زر في الصندوق الخامس؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '٢١', '٢٣', '٢٥'],
      correctChoiceIndex: 3,
      detailedExplanation: 'مجموع الأزرار في الصناديق الأربعة الأولى = ٥ + ٧ + ١١ + ١٧ = ٤٠ زراً.\nعدد الأزرار في الصندوق الخامس = ٦٥ - ٤٠ = ٢٥ زراً.',
      points: 1,
    },
    {
      id: 'g23-q5',
      pageNumber: 6,
      questionNumber: '٥',
      questionText: 'إجازة شخص من العمل يومين أسبوعياً، فإذا عمل ١٠٠ ساعة في الشهر، ما عدد الساعات التي يعملها يومياً تقريباً؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٥', '٦', '٧'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الشهر = ٤ أسابيع تقريباً.\nعدد أيام العمل في الأسبوع = ٧ - ٢ = ٥ أيام.\nعدد أيام العمل في الشهر = ٥ × ٤ = ٢٠ يوماً.\nعدد الساعات اليومية = كسر{١٠٠}{٢٠} = ٥ ساعات.',
      points: 1,
    },
    {
      id: 'g23-q6',
      pageNumber: 7,
      questionNumber: '٦',
      questionText: 'قارن بين: القيمة الأولى: كسر{جذر{١٦ + ٩}}{جذر{١٦} - جذر{٩}} | القيمة الثانية: ١',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'نحسب البسط: جذر{١٦ + ٩} = جذر{٢٥} = ٥.\nنحسب المقام: جذر{١٦} - جذر{٩} = ٤ - ٣ = ١.\nفتكون القيمة الأولى = كسر{٥}{١} = ٥.\nبما أن ٥ > ١، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g23-q7',
      pageNumber: 8,
      questionNumber: '٧',
      questionText: 'إذا كان وزن علبة الشاي ٠,٢٥٠ كيلو جرام، ما عدد عبوات الشاي في ١ كيلوجرام؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٤', '٦', '٨'],
      correctChoiceIndex: 1,
      detailedExplanation: 'وزن العلبة = ٠,٢٥٠ كجم = كسر{١}{٤} كجم.\nعدد العبوات في ١ كجم = كسر{١}{٠,٢٥} = ٤ عبوات.',
      points: 1,
    },
    {
      id: 'g23-q8',
      pageNumber: 9,
      questionNumber: '٨',
      questionText: 'الشكل المجاور معين أوجد قيمة س + ص؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q8Fig,
      choices: ['٦٠', '٨٠', '١٠٠', '١٢٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مجموع زوايا المثلث العلوي في المعين = ١٨٠°.\nوبما أن زاوية الرأس تساوي ١٠٠°، فإن:\nس + ص = ١٨٠° - ١٠٠° = ٨٠°.',
      points: 1,
    },
    {
      id: 'g23-q9',
      pageNumber: 10,
      questionNumber: '٩',
      questionText: 'وعد أب أبناءه من يحصل على المركز الأول في الاختبار يحصل على ٣٠٠٠ ريال والمركز الثاني ٢٠٠٠ ريال والمركز الثالث ١٠٠٠ ريال، فإذا حصل اثنان من أبنائه على المركز الثالث وحصل ابن على المركز الأول وحصل ابن على المركز الرابع، ما إجمالي المبلغ الذي سيدفعه؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٠٠٠', '٤٠٠٠', '٥٠٠٠', '٦٠٠٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مكافأة ابنين في المركز الثالث = ٢ × ١٠٠٠ = ٢٠٠٠ ريال.\nمكافأة ابن في المركز الأول = ١ × ٣٠٠٠ = ٣٠٠٠ ريال.\nالمركز الرابع ليس له مكافأة (٠ ريال).\nإجمالي المبلغ = ٢٠٠٠ + ٣٠٠٠ = ٥٠٠٠ ريال.',
      points: 1,
    },
    {
      id: 'g23-q10',
      pageNumber: 11,
      questionNumber: '١٠',
      questionText: 'الشكل المجاور مربع، طول ضلعه ٢ سم، أوجد مساحة الجزء المظلل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q10Fig,
      choices: ['١', '٢', '٣', '٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مساحة المربع = ٢ × ٢ = ٤ سم^{٢}.\nمساحة المثلث غير المظلل الأيمن = كسر{١}{٢} × ١ × ٢ = ١ سم^{٢}.\nمساحة المثلث غير المظلل السفلي = كسر{١}{٢} × ٢ × ١ = ١ سم^{٢}.\nمساحة الجزء المظلل = ٤ - (١ + ١) = ٢ سم^{٢}.',
      points: 1,
    },
    {
      id: 'g23-q11',
      pageNumber: 12,
      questionNumber: '١١',
      questionText: 'قارن بين: القيمة الأولى: حجم المكعب | القيمة الثانية: حجم متوازي المستطيلات',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q11Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'حجم المكعب = ٤ × ٤ × ٤ = ٦٤ سم^{٣}.\nحجم متوازي المستطيلات = ٨ × ٢ × ٤ = ٦٤ سم^{٣}.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g23-q12',
      pageNumber: 13,
      questionNumber: '١٢',
      questionText: 'أوجد طول د هـ ؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q12Fig,
      choices: ['١,٥', '٢', '٢,٥', '٣'],
      correctChoiceIndex: 0,
      detailedExplanation: 'المثلث أ ب ج قائم الزاوية في ب، والوتر أ ج = ٥ سم والقاعدة ب ج = ٤ سم، ومن ثلاثية فيثاغورس الشهيرة فإن أ ب = ٣ سم.\nبما أن د منتصف الوتر أ ج والقطعة د هـ عمودية على ب ج، فهي توازي أ ب وتساوي نصفه:\nد هـ = كسر{١}{٢} × أ ب = كسر{١}{٢} × ٣ = ١,٥ سم.',
      points: 1,
    },
    {
      id: 'g23-q13',
      pageNumber: 14,
      questionNumber: '١٣',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q13Fig,
      choices: ['٢٥', '٣٠', '٥٠', '٦٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'في المثلث العلوي الأيمن، الزاوية الثالثة = ١٨٠° - (٦٠° + ٦٥°) = ٥٥°.\nوهذه الزاوية (٥٥°) تُعد زاوية خارجية للمثلث الذي يحتوي على الزاويتين ٢٥° و س:\n٥٥° = ٢٥° + س ← س = ٥٥° - ٢٥° = ٣٠°.',
      points: 1,
    },
    {
      id: 'g23-q14',
      pageNumber: 15,
      questionNumber: '١٤',
      questionText: 'ما القيمة المنزلية للرقم ٦ في العدد ٥٤٦٣؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦', '٦٠', '٦٠٠', '٦٠٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الرقم ٦ يقع في منزلة العشرات في العدد ٥٤٦٣، لذلك قيمته المنزلية تساوي ٦٠.',
      points: 1,
    },
    {
      id: 'g23-q15',
      pageNumber: 16,
      questionNumber: '١٥',
      questionText: 'قارن بين: القيمة الأولى: ١٢٥٠ هللة | القيمة الثانية: ٢٥ ريال',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نحول الريال إلى هللات بالضرب في ١٠٠:\n٢٥ ريال = ٢٥ × ١٠٠ = ٢٥٠٠ هللة.\nبما أن ٢٥٠٠ هللة > ١٢٥٠ هللة، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g23-q16',
      pageNumber: 17,
      questionNumber: '١٦',
      questionText: 'كسر{٦}{١} - كسر{١}{٦} = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠', '١', 'كسر{٣٥}{٦}', 'كسر{٦}{٣٥}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بتوحيد المقامات على ٦:\nكسر{٦}{١} = كسر{٣٦}{٦}.\nفيكون الناتج: كسر{٣٦}{٦} - كسر{١}{٦} = كسر{٣٥}{٦}.',
      points: 1,
    },
    {
      id: 'g23-q17',
      pageNumber: 18,
      questionNumber: '١٧',
      questionText: 'كسر{٠,١ × ٠,١ + ٠,٠٢ × ٠,٠٢}{٠,٢ × ٠,٢ + ٠,٠٤ × ٠,٠٤} = .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{١}{٤}', 'كسر{١}{٢}', '٢', '٤'],
      correctChoiceIndex: 0,
      detailedExplanation: 'البسط = ٠,٠١ + ٠,٠٠٠٤ = ٠,٠١٠٤.\nالمقام = ٠,٠٤ + ٠,٠٠١٦ = ٠,٠٤١٦.\nبقسمة البسط على المقام: كسر{٠,٠١٠٤}{٠,٠٤١٦} = كسر{١٠٤}{٤١٦} = كسر{١}{٤}.',
      points: 1,
    },
    {
      id: 'g23-q18',
      pageNumber: 19,
      questionNumber: '١٨',
      questionText: 'قارن بين: القيمة الأولى: كسر{١}{٢} س | القيمة الثانية: ص',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q18Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'في المثلث القائم الزاوية:\nص = ١٨٠° - (٩٠° + ٣٠°) = ٦٠°.\nوالزاوية الخارجية س = مجموع الزاويتين الداخليتين البعيدتين = ٩٠° + ٣٠° = ١٢٠°.\nالقيمة الأولى = كسر{١}{٢} س = كسر{١}{٢} × ١٢٠ = ٦٠°.\nوالقيمة الثانية ص = ٦٠°، إذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g23-q19',
      pageNumber: 20,
      questionNumber: '١٩',
      questionText: 'قارن بين: القيمة الأولى: (جذر{٩})^{٢} | القيمة الثانية: ٣',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'التربيع يلغي الجذر التربيعي: (جذر{٩})^{٢} = ٩.\nبما أن ٩ > ٣، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g23-q20',
      pageNumber: 21,
      questionNumber: '٢٠',
      questionText: '١٣ قلم تم توزيعهم على ٤ طلاب بحيث يأخذ كل طالب عدد أقلام مختلف عن بقية الطلاب، ما أكبر عدد من الأقلام يمكن أن يأخذه طالب؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٥', '٧', '١٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'لكي يأخذ طالب واحد أكبر عدد ممكن من الأقلام، نعطي الطلاب الثلاثة الآخرين أقل أعداد صحيحة موجبة ومختلفة وهي: ١، ٢، ٣ أقلام (مجموعها ٦ أقلام).\nفيكون نصيب الطالب الرابع = ١٣ - ٦ = ٧ أقلام.',
      points: 1,
    },
    {
      id: 'g23-q21',
      pageNumber: 22,
      questionNumber: '٢١',
      questionText: 'قارن بين: القيمة الأولى: متوسط سرعة السيارة الأولى | القيمة الثانية: متوسط سرعة السيارة الرابعة',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q21Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'متوسط السرعة = مجموع المسافات ÷ مجموع الأزمنة (٥ فترات):\nمتوسط سرعة السيارة الأولى = كسر{٦٠ + ٥٠ + ٧٠ + ٤٠ + ٦٠}{٥} = كسر{٢٨٠}{٥} = ٥٦.\nمتوسط سرعة السيارة الرابعة = كسر{٦٠ + ٥٠ + ٧٠ + ٣٠ + ٦٠}{٥} = كسر{٢٧٠}{٥} = ٥٤.\nلذلك القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g23-q22',
      pageNumber: 23,
      questionNumber: '٢٢',
      questionText: 'عند تمثيل بيانات الجدول بالقطاعات الدائرية، أوجد قياس زاوية كرة القدم؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q22Fig,
      choices: ['١٥°', '٢٠°', '١٢°', '١٠٨°'],
      correctChoiceIndex: 3,
      detailedExplanation: 'مجموع الأعداد في الجدول = ٢٠ + ٣٠ + ٢٠ + ٢٠ + ١٠ = ١٠٠.\nقياس زاوية كرة القدم = كسر{٣٠}{١٠٠} × ٣٦٠° = ٣ × ٣٦ = ١٠٨°.',
      points: 1,
    },
    {
      id: 'g23-q23',
      pageNumber: 24,
      questionNumber: '٢٣',
      questionText: 'إذا كان جذر{٠,٣٦} × س = ٠,٣٦ ، ما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦', '٠,٠٣٦', '٠,٣٦', '٠,٦'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نعلم أن جذر{٠,٣٦} = ٠,٦.\nإذاً ٠,٦ × س = ٠,٣٦ ← س = كسر{٠,٣٦}{٠,٦} = ٠,٦.',
      points: 1,
    },
    {
      id: 'g23-q24',
      pageNumber: 25,
      questionNumber: '٢٤',
      questionText: 'إذا كانت المسافة بين الدمام والخبر ٢٠ كم والمسافة بينها على الخريطة ١ سم، ما مقياس الرسم في الخريطة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١ : ٢٠٠٠٠٠٠', '١ : ٤٠٠٠٠٠٠', '١ : ٢٠', '١ : ١٠٠٠٠٠٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'مقياس الرسم = كسر{الطول في الرسم}{الطول الحقيقي} بنفس الوحدة.\nنحول ٢٠ كم إلى سنتيمترات: ٢٠ × ١٠٠٠ × ١٠٠ = ٢٠٠٠٠٠٠ سم.\nإذاً مقياس الرسم = ١ : ٢٠٠٠٠٠٠.',
      points: 1,
    },
    {
      id: 'g23-q25',
      pageNumber: 26,
      questionNumber: '٢٥',
      questionText: 'إذا كان س ع = ١٠ ، قارن بين: القيمة الأولى: س | القيمة الثانية: ٠,٠٠١',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 3,
      detailedExplanation: 'يمكن أن تكون س موجبة مثل س = ٢ (عند ع = ٥) فتكون أكبر من ٠,٠٠١، ويمكن أن تكون سالبة مثل س = -٢ (عند ع = -٥) فتكون أصغر من ٠,٠٠١.\nلذلك المعطيات غير كافية.',
      points: 1,
    },
    {
      id: 'g23-q26',
      pageNumber: 27,
      questionNumber: '٢٦',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q26Fig,
      choices: ['٣٠', '٤٠', '٥٠', '٦٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مجموع زوايا المثلث الداخلية يساوي ١٨٠°:\nس = ١٨٠° - (٥٥° + ٧٥°) = ١٨٠° - ١٣٠° = ٥٠°.',
      points: 1,
    },
    {
      id: 'g23-q27',
      pageNumber: 28,
      questionNumber: '٢٧',
      questionText: 'كسر{٤ جذر{١٨} - جذر{٨}}{٥ جذر{٢}} = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['١', '٢', 'جذر{٢}', '٢ جذر{٢}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نبسط الجذور في البسط:\n٤ جذر{١٨} = ٤ × جذر{٩ × ٢} = ٤ × ٣ جذر{٢} = ١٢ جذر{٢}.\nجذر{٨} = جذر{٤ × ٢} = ٢ جذر{٢}.\nفيكون الناتج = كسر{١٢ جذر{٢} - ٢ جذر{٢}}{٥ جذر{٢}} = كسر{١٠ جذر{٢}}{٥ جذر{٢}} = ٢.',
      points: 1,
    },
    {
      id: 'g23-q28',
      pageNumber: 29,
      questionNumber: '٢٨',
      questionText: 'إذا أعطت هند لأختها نصف ما معها، ثم أخذت ٨ ريال، فأصبح ما معها = ٥٠ ريال، كم كان معها؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤٢', '٨٤', '١٠٠', '١٢٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بالحل العكسي: نطرح الـ ٨ ريال التي أخذتها ← ٥٠ - ٨ = ٤٢ ريال (يمثل النصف المتبقي معها).\nالمبلغ الأصلي = ٤٢ × ٢ = ٨٤ ريال.',
      points: 1,
    },
    {
      id: 'g23-q29',
      pageNumber: 30,
      questionNumber: '٢٩',
      questionText: 'إذا كان ٥ ص = ١٣٠ ، فكم تساوي ٨ ص؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠٢', '٢٠٤', '٢٠٨', '٢١٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'ص = كسر{١٣٠}{٥} = ٢٦.\nإذاً ٨ ص = ٨ × ٢٦ = ٢٠٨.',
      points: 1,
    },
    {
      id: 'g23-q30',
      pageNumber: 31,
      questionNumber: '٣٠',
      questionText: 'إذا كان سرعة شخص ٨٠ كم/س وسار لمدة ساعتين وتبقى له ٤٠ كم، كم المسافة الكلية؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٠', '١٦٠', '١٨٠', '٢٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'المسافة التي قطعها في ساعتين = السرعة × الزمن = ٨٠ × ٢ = ١٦٠ كم.\nالمسافة الكلية = ١٦٠ + ٤٠ = ٢٠٠ كم.',
      points: 1,
    },
    {
      id: 'g23-q31',
      pageNumber: 32,
      questionNumber: '٣١',
      questionText: 'إذا كان ثمن قلم وكتاب = ٧٢ ريال وسعر الكتاب ٣ أمثال سعر القلم، كم سعر القلم؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٨', '٣٦', '٥٤', '٦٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بما أن الكتاب = ٣ أقلام، فإن:\nقلم + ٣ أقلام = ٧٢ ← ٤ أقلام = ٧٢.\nسعر القلم = كسر{٧٢}{٤} = ١٨ ريال.',
      points: 1,
    },
    {
      id: 'g23-q32',
      pageNumber: 33,
      questionNumber: '٣٢',
      questionText: 'إذا تبرع شخص بـ سدس الراتب ثم أنفق ثلث الراتب وتبقى معه ٣٠٠٠ ريال، كم راتبه؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤٠٠٠', '٦٠٠٠', '٧٠٠٠', '٨٠٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مجموع ما تبرع به وأنفقه = كسر{١}{٦} + كسر{١}{٣} = كسر{١}{٦} + كسر{٢}{٦} = كسر{٣}{٦} = كسر{١}{٢} الراتب.\nالمتبقي يمثل النصف الآخر = ٣٠٠٠ ريال.\nإذاً الراتب الكلي = ٣٠٠٠ × ٢ = ٦٠٠٠ ريال.',
      points: 1,
    },
    {
      id: 'g23-q33',
      pageNumber: 34,
      questionNumber: '٣٣',
      questionText: 'خمسة أضعاف عدد زائد ٤ يساوي ٢٤، ما هو هذا العدد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٤', '٥', '٦'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نكون المعادلة: ٥ س + ٤ = ٢٤.\n٥ س = ٢٤ - ٤ = ٢٠.\nس = كسر{٢٠}{٥} = ٤.',
      points: 1,
    },
    {
      id: 'g23-q34',
      pageNumber: 35,
      questionNumber: '٣٤',
      questionText: 'إذا قسم الوقت بالدقائق من الساعة ٦:٠٠ مساءً إلى الساعة ٣:٣٠ صباحاً على خمس أشخاص، ما نصيب الشخص الواحد بالدقائق؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١١٢', '١١٤', '١١٦', '١١٨'],
      correctChoiceIndex: 1,
      detailedExplanation: 'المدة من ٦:٠٠ مساءً إلى ٣:٣٠ صباحاً تساوي ٩ ساعات و ٣٠ دقيقة.\nبالدقائق = (٩ × ٦٠) + ٣٠ = ٥٤٠ + ٣٠ = ٥٧٠ دقيقة.\nنصيب الشخص الواحد = كسر{٥٧٠}{٥} = ١١٤ دقيقة.',
      points: 1,
    },
    {
      id: 'g23-q35',
      pageNumber: 36,
      questionNumber: '٣٥',
      questionText: 'بدأت إحدى المحاضرات الساعة ٨ صباحاً وكان بين كل محاضرة والأخرى ٤ دقائق استراحة، فإذا كانت الساعة بعد المحاضرة الرابعة ١١:٣٢ صباحاً، فكم مدة المحاضرة الواحدة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥٠', '٣٠', '٢٠', '٤٥'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الزمن الكلي من ٨:٠٠ صباحاً إلى ١١:٣٢ صباحاً = ٣ ساعات و ٣٢ دقيقة = (٣ × ٦٠) + ٣٢ = ٢١٢ دقيقة.\nعدد الاستراحات بين ٤ محاضرات = ٣ استراحات × ٤ دقائق = ١٢ دقيقة.\nالزمن الصافي للمحاضرات الأربع = ٢١٢ - ١٢ = ٢٠٠ دقيقة.\nمدة المحاضرة الواحدة = كسر{٢٠٠}{٤} = ٥٠ دقيقة.',
      points: 1,
    },
    {
      id: 'g23-q36',
      pageNumber: 37,
      questionNumber: '٣٦',
      questionText: 'قطع شخص مسافة ٦٠ كم وتبقى له ٣٠٠ كم ليقطع المسافة كاملة، ما نسبة ما قطعه؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٦,٧٪', '٢٠٪', '٢٥٪', '٣٣٪'],
      correctChoiceIndex: 0,
      detailedExplanation: 'المسافة الكلية = ٦٠ + ٣٠٠ = ٣٦٠ كم.\nنسبة ما قطعه = كسر{٦٠}{٣٦٠} × ١٠٠٪ = كسر{١}{٦} × ١٠٠٪ ≈ ١٦,٧٪.',
      points: 1,
    },
    {
      id: 'g23-q37',
      pageNumber: 38,
      questionNumber: '٣٧',
      questionText: 'إذا قُسم الوقت من ٨ مساءً الى ٢:٣٠ صباحاً على ٦ أشخاص بالتساوي، ما نصيب الشخص الواحد بالدقائق؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦٠', '٦٥', '٧٠', '٧٥'],
      correctChoiceIndex: 1,
      detailedExplanation: 'المدة من ٨:٠٠ مساءً إلى ٢:٣٠ صباحاً تساوي ٦ ساعات و ٣٠ دقيقة = (٦ × ٦٠) + ٣٠ = ٣٩٠ دقيقة.\nنصيب الشخص الواحد = كسر{٣٩٠}{٦} = ٦٥ دقيقة.',
      points: 1,
    },
    {
      id: 'g23-q38',
      pageNumber: 39,
      questionNumber: '٣٨',
      questionText: 'العدد ٣٤١٥٣ س ٤ يقبل القسمة على ٤ إذا كان س = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['١', '٥', '٢', '٧'],
      correctChoiceIndex: 2,
      detailedExplanation: 'يقبل العدد القسمة على ٤ إذا كان العدد المكون من الآحاد والعشرات (س ٤) يقبل القسمة على ٤.\nبتجريب الخيارات: ١٤ لا يقبل، ٥٤ لا يقبل، ٢٤ يقبل القسمة على ٤ (كسر{٢٤}{٤} = ٦)، و ٧٤ لا يقبل.\nإذاً س = ٢.',
      points: 1,
    },
    {
      id: 'g23-q39',
      pageNumber: 40,
      questionNumber: '٣٩',
      questionText: 'إذا كان متوسط ٨ أعداد = ١١٢ ، ومتوسط أول ٤ أعداد منهم = ١٢ ، فما متوسط آخر ٤ أعداد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠٠', '٢١٢', '٤٣٠', '٥٧٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مجموع الأعداد الثمانية = ٨ × ١١٢ = ٨٩٦.\nمجموع أول ٤ أعداد = ٤ × ١٢ = ٤٨.\nمجموع آخر ٤ أعداد = ٨٩٦ - ٤٨ = ٨٤٨.\nمتوسط آخر ٤ أعداد = كسر{٨٤٨}{٤} = ٢١٢.',
      points: 1,
    },
    {
      id: 'g23-q40',
      pageNumber: 41,
      questionNumber: '٤٠',
      questionText: 'ما النسبة المئوية للعدد كسر{١}{٣} ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٣٪', '٣٣ كسر{١}{٣}٪', 'كسر{١}{٣}٪', '٣٣,٣٪'],
      correctChoiceIndex: 1,
      detailedExplanation: 'للتحويل إلى نسبة مئوية نضرب في ١٠٠٪:\nكسر{١}{٣} × ١٠٠٪ = كسر{١٠٠}{٣}٪ = ٣٣ كسر{١}{٣}٪.',
      points: 1,
    },
    {
      id: 'g23-q41',
      pageNumber: 42,
      questionNumber: '٤١',
      questionText: 'قارن بين: القيمة الأولى: طول شخص ١٧٠ سم | القيمة الثانية: طول شخص ١,٧ متر',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نحول المتر إلى سنتيمتر بالضرب في ١٠٠:\n١,٧ متر × ١٠٠ = ١٧٠ سم.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g23-q42',
      pageNumber: 43,
      questionNumber: '٤٢',
      questionText: 'كم طول باب في غرفة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣ م', '٣ سم', '٣ ملم', '٣ كلم'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الوحدة المناسبة والواقعية لقياس طول (ارتفاع) باب الغرفة هي المتر، فيكون الجواب الأنسب ٣ م.',
      points: 1,
    },
    {
      id: 'g23-q43',
      pageNumber: 44,
      questionNumber: '٤٣',
      questionText: 'مصعد يحمل ٢٠ رجلاً أو ٢٤ طفلاً، إذا كان المصعد يحمل ١٥ رجلاً، فكم طفلاً يجب أن نضيف إليه؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٧', '٣٠', '٣٣', '٦'],
      correctChoiceIndex: 3,
      detailedExplanation: 'المتبقي من سعة الرجال = ٢٠ - ١٥ = ٥ رجال.\nنسبة ٥ رجال من السعة الكلية = كسر{٥}{٢٠} = كسر{١}{٤} السعة.\nعدد الأطفال المكافئ لربع السعة = كسر{١}{٤} × ٢٤ = ٦ أطفال.',
      points: 1,
    },
    {
      id: 'g23-q44',
      pageNumber: 45,
      questionNumber: '٤٤',
      questionText: 'كم عدد الرؤوس في الهرم الرباعي؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q44Fig,
      choices: ['٣', '٤', '٥', '٦'],
      correctChoiceIndex: 2,
      detailedExplanation: 'يتكون الهرم الرباعي من قاعدة مربعة لها ٤ رؤوس، بالإضافة إلى رأس واحد في القمة، فيكون المجموع = ٤ + ١ = ٥ رؤوس.',
      points: 1,
    },
    {
      id: 'g23-q45',
      pageNumber: 46,
      questionNumber: '٤٥',
      questionText: 'أمل لديها أختين، الأولى أكبر منها بـ ٨ سنوات والثانية أصغر منها بـ ٣ سنوات، ومجموع اعمارهم جميعاً = ٥٦ عام، ما عمر أمل؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٧', '١٧', '١٨', '٢١'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نفرض عمر أمل = س.\nعمر الكبرى = س + ٨، وعمر الصغرى = س - ٣.\nالمجموع: س + (س + ٨) + (س - ٣) = ٥٦ ← ٣ س + ٥ = ٥٦.\n٣ س = ٥١ ← س = كسر{٥١}{٣} = ١٧ عاماً.',
      points: 1,
    },
    {
      id: 'g23-q46',
      pageNumber: 47,
      questionNumber: '٤٦',
      questionText: 'إذا علمت أن س = ٩٩٩٩ ، أوجد قيمة كسر{س}{٢ س × ١}',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{٩}{١١}', 'كسر{١}{٢}', '٢', '١'],
      correctChoiceIndex: 1,
      detailedExplanation: 'باختصار س من البسط مع س من المقام (حيث س ≠ ٠):\nكسر{س}{٢ × س × ١} = كسر{١}{٢}.',
      points: 1,
    },
    {
      id: 'g23-q47',
      pageNumber: 48,
      questionNumber: '٤٧',
      questionText: 'أوجد محيط الشكل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q47Fig,
      choices: ['١١,٥', '١١,٧٥', '٧,٥', '١٠,٥'],
      correctChoiceIndex: 0,
      detailedExplanation: 'محيط الشكل = مجموع أطوال أضلاعه الخارجية:\n(١,٥ + ١,٥ + ١,٥) + (١,٢٥ + ١,٢٥) + ٢,٤ + ٢,١ = ٤,٥ + ٢,٥ + ٤,٥ = ١١,٥.',
      points: 1,
    },
    {
      id: 'g23-q48',
      pageNumber: 49,
      questionNumber: '٤٨',
      questionText: 'متتابعة حسابية فيها س = ١٣ ، وكل حد يزيد عن الذي قبله بمقدار ٣، ما مجموع س والثلاثة حدود السابقة لها؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣١', '٣٢', '٣٣', '٣٤'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بما أن كل حد يزيد بمقدار ٣، فإن الحدود السابقة للعدد ١٣ نطرح منها ٣ في كل خطوة:\nالحدود الأربعة هي: ٤ ، ٧ ، ١٠ ، ١٣.\nالمجموع = ٤ + ٧ + ١٠ + ١٣ = ٣٤.',
      points: 1,
    },
  ];
}
