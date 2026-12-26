import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q4 (Page 5): Circle with inscribed square (side = 2 cm)
const Q4_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
  <rect width="300" height="300" fill="#ffffff"/>
  <circle cx="150" cy="150" r="110" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <rect x="72.22" y="72.22" width="155.56" height="155.56" fill="none" stroke="#0F172A" stroke-width="2.4"/>
</svg>`;

// Q5 (Page 6): Right triangle أ ب ج with أ ب = ٥ سم, ب ج = ١٢ سم
const Q5_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <polygon points="290,46 290,192 70,192" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Right angle marker at ب -->
  <rect x="270" y="172" width="20" height="20" fill="#FDBA74" stroke="#0F172A" stroke-width="1.8"/>
  <text x="290" y="34" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">أ</text>
  <text x="304" y="212" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="start">ب</text>
  <text x="52" y="206" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">ج</text>
  <text x="308" y="126" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="start">٥ سم</text>
  <text x="180" y="228" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">١٢ سم</text>
</svg>`;

// Q9 (Page 10): Bar chart with 5 bars (٦٠, ٣٠, ٣٠, ٢٠, ١٠)
const Q9_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="290" viewBox="0 0 520 290">
  <rect width="520" height="290" fill="#ffffff"/>
  <rect x="14" y="14" width="492" height="262" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="36" y1="42" x2="484" y2="42"/>
    <line x1="36" y1="73" x2="484" y2="73"/>
    <line x1="36" y1="104" x2="484" y2="104"/>
    <line x1="36" y1="135" x2="484" y2="135"/>
    <line x1="36" y1="166" x2="484" y2="166"/>
    <line x1="36" y1="197" x2="484" y2="197"/>
    <line x1="36" y1="228" x2="484" y2="228"/>
  </g>
  <line x1="36" y1="259" x2="484" y2="259" stroke="#CBD5E1" stroke-width="1.6"/>
  <!-- Scale: 0 at y=259, 70 at y=42 -> 3.1 px per unit -->
  <rect x="66" y="73" width="32" height="186" fill="#3B72C4"/>
  <rect x="155" y="166" width="32" height="93" fill="#3B72C4"/>
  <rect x="244" y="166" width="32" height="93" fill="#3B72C4"/>
  <rect x="333" y="197" width="32" height="62" fill="#3B72C4"/>
  <rect x="422" y="228" width="32" height="31" fill="#3B72C4"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="82" y="63">٦٠</text>
    <text x="171" y="156">٣٠</text>
    <text x="260" y="156">٣٠</text>
    <text x="349" y="187">٢٠</text>
    <text x="438" y="218">١٠</text>
  </g>
</svg>`;

// Q15 (Page 16): Upright cylinder
const Q15_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="270" viewBox="0 0 260 270">
  <rect width="260" height="270" fill="#ffffff"/>
  <ellipse cx="130" cy="64" rx="58" ry="22" fill="#ffffff" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="72" y1="64" x2="72" y2="204" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="188" y1="64" x2="188" y2="204" stroke="#0F172A" stroke-width="2.6"/>
  <ellipse cx="130" cy="204" rx="58" ry="22" fill="none" stroke="#0F172A" stroke-width="2.6"/>
</svg>`;

// Q16 (Page 17): Grouped bar chart المبيعات بالآلاف
const Q16_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="330" viewBox="0 0 560 330">
  <rect width="560" height="330" fill="#ffffff"/>
  <rect x="12" y="12" width="536" height="306" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <text x="135" y="48" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#334155" text-anchor="middle">المبيعات بالآلاف</text>
  <!-- Gridlines y=0 at 268, y=90 at 88 -> 2 px per unit -->
  <g stroke="#E2E8F0" stroke-width="1.1">
    <line x1="56" y1="88" x2="444" y2="88"/>
    <line x1="56" y1="108" x2="444" y2="108"/>
    <line x1="56" y1="128" x2="444" y2="128"/>
    <line x1="56" y1="148" x2="444" y2="148"/>
    <line x1="56" y1="168" x2="444" y2="168"/>
    <line x1="56" y1="188" x2="444" y2="188"/>
    <line x1="56" y1="208" x2="444" y2="208"/>
    <line x1="56" y1="228" x2="444" y2="228"/>
    <line x1="56" y1="248" x2="444" y2="248"/>
  </g>
  <line x1="56" y1="268" x2="444" y2="268" stroke="#CBD5E1" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="48" y="93">٩٠</text>
    <text x="48" y="113">٨٠</text>
    <text x="48" y="133">٧٠</text>
    <text x="48" y="153">٦٠</text>
    <text x="48" y="173">٥٠</text>
    <text x="48" y="193">٤٠</text>
    <text x="48" y="213">٣٠</text>
    <text x="48" y="233">٢٠</text>
    <text x="48" y="253">١٠</text>
    <text x="48" y="273">٠</text>
  </g>
  <!-- محرم: 50, 70, 60, 30 -->
  <rect x="74" y="168" width="14" height="100" fill="#2563EB"/>
  <rect x="91" y="128" width="14" height="140" fill="#F97316"/>
  <rect x="108" y="148" width="14" height="120" fill="#94A3B8"/>
  <rect x="125" y="208" width="14" height="60" fill="#FACC15"/>
  <!-- صفر: 40, 60, 80, 30 -->
  <rect x="169" y="188" width="14" height="80" fill="#2563EB"/>
  <rect x="186" y="148" width="14" height="120" fill="#F97316"/>
  <rect x="203" y="108" width="14" height="160" fill="#94A3B8"/>
  <rect x="220" y="208" width="14" height="60" fill="#FACC15"/>
  <!-- ربيع ١: 50, 60, 70, 50 -->
  <rect x="264" y="168" width="14" height="100" fill="#2563EB"/>
  <rect x="281" y="148" width="14" height="120" fill="#F97316"/>
  <rect x="298" y="128" width="14" height="140" fill="#94A3B8"/>
  <rect x="315" y="168" width="14" height="100" fill="#FACC15"/>
  <!-- ربيع ٢: 70, 80, 30, 40 -->
  <rect x="359" y="128" width="14" height="140" fill="#2563EB"/>
  <rect x="376" y="108" width="14" height="160" fill="#F97316"/>
  <rect x="393" y="208" width="14" height="60" fill="#94A3B8"/>
  <rect x="410" y="188" width="14" height="80" fill="#FACC15"/>
  <!-- X-axis labels -->
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="106" y="294">محرم</text>
    <text x="201" y="294">صفر</text>
    <text x="296" y="294">ربيع ١</text>
    <text x="391" y="294">ربيع ٢</text>
  </g>
  <!-- Legend on right -->
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#334155">
    <rect x="514" y="126" width="12" height="12" fill="#2563EB"/><text x="506" y="137" text-anchor="end">حلويات</text>
    <rect x="514" y="156" width="12" height="12" fill="#F97316"/><text x="506" y="167" text-anchor="end">فطائر</text>
    <rect x="514" y="186" width="12" height="12" fill="#94A3B8"/><text x="506" y="197" text-anchor="end">خبز</text>
    <rect x="514" y="216" width="12" height="12" fill="#FACC15"/><text x="506" y="227" text-anchor="end">معجنات</text>
  </g>
</svg>`;

// Q18 (Page 19): Bar chart for years ١٤٣٠ - ١٤٣٤ (١٣٥, ٨٥, ٦٢, ٢١, ٥٥)
const Q18_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="290" viewBox="0 0 540 290">
  <rect width="540" height="290" fill="#ffffff"/>
  <rect x="14" y="14" width="512" height="262" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="36" y1="42" x2="504" y2="42"/>
    <line x1="36" y1="69" x2="504" y2="69"/>
    <line x1="36" y1="96" x2="504" y2="96"/>
    <line x1="36" y1="123" x2="504" y2="123"/>
    <line x1="36" y1="150" x2="504" y2="150"/>
    <line x1="36" y1="177" x2="504" y2="177"/>
    <line x1="36" y1="204" x2="504" y2="204"/>
  </g>
  <line x1="36" y1="231" x2="504" y2="231" stroke="#CBD5E1" stroke-width="1.6"/>
  <!-- Scale: max 160 -> 1.18 px/unit; base y=231 -->
  <rect x="66" y="72" width="32" height="159" fill="#3B72C4"/>
  <rect x="160" y="131" width="32" height="100" fill="#3B72C4"/>
  <rect x="254" y="158" width="32" height="73" fill="#3B72C4"/>
  <rect x="348" y="206" width="32" height="25" fill="#3B72C4"/>
  <rect x="442" y="166" width="32" height="65" fill="#3B72C4"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="82" y="62">١٣٥</text>
    <text x="176" y="121">٨٥</text>
    <text x="270" y="148">٦٢</text>
    <text x="364" y="196">٢١</text>
    <text x="458" y="156">٥٥</text>
    <text x="82" y="256">١٤٣٠</text>
    <text x="176" y="256">١٤٣١</text>
    <text x="270" y="256">١٤٣٢</text>
    <text x="364" y="256">١٤٣٣</text>
    <text x="458" y="256">١٤٣٤</text>
  </g>
</svg>`;

// Q21 (Page 22): Two triangles meeting at central vertex with ٦٠° and equal leg ticks, س سم on left, ٦ سم on right
const Q21_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220" viewBox="0 0 400 220">
  <rect width="400" height="220" fill="#ffffff"/>
  <polygon points="108,42 108,178 292,42 292,178" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Equal tick marks on all 4 slanted half-segments from center (200,110) -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="147" y1="84" x2="159" y2="68"/>
    <line x1="159" y1="152" x2="147" y2="136"/>
    <line x1="241" y1="68" x2="253" y2="84"/>
    <line x1="253" y1="136" x2="241" y2="152"/>
  </g>
  <text x="166" y="117" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٦٠°</text>
  <text x="234" y="117" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٦٠°</text>
  <text x="58" y="118" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">س سم</text>
  <text x="342" y="118" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">٦ سم</text>
</svg>`;

// Q22 & Q23 (Pages 23-24): Runners race finish times table
const Q22_23_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="250" viewBox="0 0 440 250">
  <rect width="440" height="250" fill="#ffffff"/>
  <rect x="20" y="16" width="400" height="38" fill="#3B82C4"/>
  <rect x="20" y="54" width="400" height="36" fill="#C7DCF0"/>
  <rect x="20" y="90" width="400" height="36" fill="#E9F2FA"/>
  <rect x="20" y="126" width="400" height="36" fill="#C7DCF0"/>
  <rect x="20" y="162" width="400" height="36" fill="#E9F2FA"/>
  <rect x="20" y="198" width="400" height="36" fill="#C7DCF0"/>
  <rect x="20" y="16" width="400" height="218" fill="none" stroke="#94A3B8" stroke-width="1.4"/>
  <line x1="220" y1="16" x2="220" y2="234" stroke="#FFFFFF" stroke-width="1.6"/>
  <g stroke="#FFFFFF" stroke-width="1.2">
    <line x1="20" y1="54" x2="420" y2="54"/>
    <line x1="20" y1="90" x2="420" y2="90"/>
    <line x1="20" y1="126" x2="420" y2="126"/>
    <line x1="20" y1="162" x2="420" y2="162"/>
    <line x1="20" y1="198" x2="420" y2="198"/>
  </g>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    <text x="320" y="42">المتسابق</text>
    <text x="120" y="42">زمن انهاء السباق</text>
  </g>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="320" y="78">سعد</text><text x="120" y="78">١:٥٥</text>
    <text x="320" y="114">محمد</text><text x="120" y="114">١:٤٩</text>
    <text x="320" y="150">حسن</text><text x="120" y="150">١:٤٢</text>
    <text x="320" y="186">أحمد</text><text x="120" y="186">١:٣٩</text>
    <text x="320" y="222">يوسف</text><text x="120" y="222">١:٥٣</text>
  </g>
</svg>`;

// Q24 (Page 25): Rectangular prism ٥ سم × ٣ سم × ٣ سم
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <!-- Front face (x:70..235, y:74..196) -->
  <rect x="70" y="74" width="165" height="122" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Back face (x:120..285, y:34..156) -->
  <rect x="120" y="34" width="165" height="122" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Connecting edges -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="70" y1="74" x2="120" y2="34"/>
    <line x1="235" y1="74" x2="285" y2="34"/>
    <line x1="70" y1="196" x2="120" y2="156"/>
    <line x1="235" y1="196" x2="285" y2="156"/>
  </g>
  <text x="152" y="228" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٥ سم</text>
  <text x="275" y="196" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="start">٣ سم</text>
  <text x="302" y="102" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="start">٣ سم</text>
</svg>`;

// Q26 (Page 27): 7 equal squares figure (3 top row: cols 1,2,3; middle row: cols 0,1,3; bottom row: col 1)
const Q26_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="270" viewBox="0 0 360 270">
  <rect width="360" height="270" fill="#ffffff"/>
  <g fill="#FFFFFF" stroke="#0F172A" stroke-width="2.4">
    <!-- Row 0: cols 1, 2, 3 -->
    <rect x="112" y="36" width="58" height="58"/>
    <rect x="170" y="36" width="58" height="58"/>
    <rect x="228" y="36" width="58" height="58"/>
    <!-- Row 1: cols 0, 1, 3 -->
    <rect x="54" y="94" width="58" height="58"/>
    <rect x="112" y="94" width="58" height="58"/>
    <rect x="228" y="94" width="58" height="58"/>
    <!-- Row 2: col 1 -->
    <rect x="112" y="152" width="58" height="58"/>
  </g>
</svg>`;

// Q38 (Page 39): Circle with inscribed square (side = 5 cm)
const Q38_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
  <rect width="300" height="300" fill="#ffffff"/>
  <circle cx="150" cy="150" r="110" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <rect x="72.22" y="72.22" width="155.56" height="155.56" fill="none" stroke="#0F172A" stroke-width="2.4"/>
</svg>`;

// Q46 (Page 47): Coordinate axes with inverted semicircle tangent to x-axis at (٣, ٠) and top horizontal chord passing through أ
const Q46_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="390" height="280" viewBox="0 0 390 280">
  <rect width="390" height="280" fill="#ffffff"/>
  <defs>
    <marker id="arrow46" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F172A"/>
    </marker>
  </defs>
  <!-- Y-axis (ص) -->
  <line x1="86" y1="242" x2="86" y2="34" stroke="#0F172A" stroke-width="2.2" marker-end="url(#arrow46)"/>
  <!-- X-axis (س) -->
  <line x1="34" y1="192" x2="342" y2="192" stroke="#0F172A" stroke-width="2.2" marker-end="url(#arrow46)"/>
  <text x="86" y="22" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
  <text x="362" y="198" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <!-- Semicircle: x=1 at 128, x=5 at 256 -> center x=192, radius=64; top chord at y=128, tangent bottom at y=192 -->
  <path d="M 128 128 L 256 128 A 64 64 0 0 1 128 128 Z" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <circle cx="128" cy="192" r="4" fill="#0F172A"/>
  <circle cx="256" cy="192" r="4" fill="#0F172A"/>
  <circle cx="192" cy="128" r="3.5" fill="#0F172A"/>
  <text x="192" y="114" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">أ</text>
  <text x="128" y="220" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">(١، ٠)</text>
  <text x="256" y="220" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">(٥، ٠)</text>
</svg>`;

export async function buildGroup26QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    q4Fig,
    q5Fig,
    q9Fig,
    q15Fig,
    q16Fig,
    q18Fig,
    q21Fig,
    q22_23Fig,
    q24Fig,
    q26Fig,
    q38Fig,
    q46Fig,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q4_SVG, 300, 300),
    svgStringToPngDataUrl(Q5_SVG, 380, 250),
    svgStringToPngDataUrl(Q9_SVG, 520, 290),
    svgStringToPngDataUrl(Q15_SVG, 260, 270),
    svgStringToPngDataUrl(Q16_SVG, 560, 330),
    svgStringToPngDataUrl(Q18_SVG, 540, 290),
    svgStringToPngDataUrl(Q21_SVG, 400, 220),
    svgStringToPngDataUrl(Q22_23_SVG, 440, 250),
    svgStringToPngDataUrl(Q24_SVG, 380, 250),
    svgStringToPngDataUrl(Q26_SVG, 360, 270),
    svgStringToPngDataUrl(Q38_SVG, 300, 300),
    svgStringToPngDataUrl(Q46_SVG, 390, 280),
  ]);

  return [
    {
      id: 'g26-q1',
      pageNumber: 2,
      questionNumber: '١',
      questionText: 'سعر جهاز ٢٠٠٠ ريال بعد زيادة سعره ١٠٪ قارن بين: القيمة الأولى: سعر الجهاز قبل الزيادة | القيمة الثانية: نصف سعر الجهاز بعد الزيادة مضافاً إليه ١٥٪',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'نفرض سعر الجهاز قبل الزيادة = ١٠٠٪، فيكون سعره بعد الزيادة ١٠٪ = ١١٠٪.\nنصف السعر بعد الزيادة مضافاً إليه ١٥٪ = كسر{١}{٢} × ١١٠٪ + ١٥٪ = ٥٥٪ + ١٥٪ = ٧٠٪.\nبما أن ١٠٠٪ > ٧٠٪، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g26-q2',
      pageNumber: 3,
      questionNumber: '٢',
      questionText: 'ما حجم أصغر مكعب بالمتر المربع يمكن أن يمتلئ بمكعبات حجمها ١ م^{٣}، ٨ م^{٣}، ٢٧ م^{٣}؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٥', '٦٤', '٢١٦', '٣٤٣'],
      correctChoiceIndex: 2,
      detailedExplanation: 'أطوال أحرف المكعبات الصغيرة هي ١ م، ٢ م، ٣ م.\nالمضاعف المشترك الأصغر لطول الحرف = ٦ م، أو المضاعف المشترك الأصغر للأحجام (١، ٨، ٢٧) = ١ × ٨ × ٢٧ = ٢١٦.\nحجم أصغر مكعب = ٦^{٣} = ٢١٦ م^{٣}.',
      points: 1,
    },
    {
      id: 'g26-q3',
      pageNumber: 4,
      questionNumber: '٣',
      questionText: 'إذا كان س^{٣} = ٣٤٣، ما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥', '٦', '٧', '٨'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بأخذ الجذر التكعيبي للطرفين:\nس = جذر[٣]{٣٤٣} = ٧، لأن ٧ × ٧ × ٧ = ٣٤٣.',
      points: 1,
    },
    {
      id: 'g26-q4',
      pageNumber: 5,
      questionNumber: '٤',
      questionText: 'إذا كان طول ضلع المربع = ٢ سم أوجد طول نصف قطر الدائرة؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q4Fig,
      choices: ['٢', 'جذر{٢}', '٢ جذر{٢}', '٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'قطر المربع المرسوم داخل الدائرة يساوي قطر الدائرة.\nطول قطر المربع = طول الضلع × جذر{٢} = ٢ جذر{٢} سم.\nطول نصف قطر الدائرة = كسر{٢ جذر{٢}}{٢} = جذر{٢} سم.',
      points: 1,
    },
    {
      id: 'g26-q5',
      pageNumber: 6,
      questionNumber: '٥',
      questionText: 'أوجد طول أ ج',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q5Fig,
      choices: ['٥', '١٢', '١٣', '١٥'],
      correctChoiceIndex: 2,
      detailedExplanation: 'من نظرية فيثاغورس في المثلث القائم أ ب ج:\nأ ج = جذر{٥^{٢} + ١٢^{٢}} = جذر{٢٥ + ١٤٤} = جذر{١٦٩} = ١٣ سم.',
      points: 1,
    },
    {
      id: 'g26-q6',
      pageNumber: 7,
      questionNumber: '٦',
      questionText: 'اشترى حسن ٣ أثواب وشماغين ودفع ٤٨٠ ريال، ما المعادلة الدالة على ذلك؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣ س - ٢ ص = ٤٨٠', '٣ س + ٢ ص = ٤٨٠', '٢ س - ٣ ص = ٤٨٠', 'س + ص = ٤٨٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نفرض سعر الثوب الواحد = س، وسعر الشماغ الواحد = ص.\nثمن ٣ أثواب + ثمن شماغين = ٤٨٠ ← ٣ س + ٢ ص = ٤٨٠.',
      points: 1,
    },
    {
      id: 'g26-q7',
      pageNumber: 8,
      questionNumber: '٧',
      questionText: 'إذا اشترك شخص في باقة جوال بـ ٤٣ ريال شهريا ويحاسب الدقيقة الزائدة او جزء منها بعد انتهاء الباقة بـ ٣٠ هللة ووصلت فاتورته الشهرية الى ١٧٨ ريال، فكم عدد الدقائق الزائدة في هذا الشهر؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤٤٥', '٤٥٠', '٤٦٠', '٤٩٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'تكلفة الدقائق الزائدة بالريال = ١٧٨ - ٤٣ = ١٣٥ ريالاً = ١٣٥٠٠ هللة.\nعدد الدقائق الزائدة = كسر{١٣٥٠٠}{٣٠} = ٤٥٠ دقيقة.',
      points: 1,
    },
    {
      id: 'g26-q8',
      pageNumber: 9,
      questionNumber: '٨',
      questionText: 'إذا كان جذر{س} = ٩، ما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٩', '٢٧', '٨١'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بتربيع الطرفين: س = ٩^{٢} = ٨١.',
      points: 1,
    },
    {
      id: 'g26-q9',
      pageNumber: 10,
      questionNumber: '٩',
      questionText: 'أوجد متوسط القيمة بالشكل؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q9Fig,
      choices: ['٢٠', '٢٥', '٣٠', '٣٥'],
      correctChoiceIndex: 2,
      detailedExplanation: 'المتوسط الحسابي = كسر{مجموع القيم}{عددها} = كسر{٦٠ + ٣٠ + ٣٠ + ٢٠ + ١٠}{٥} = كسر{١٥٠}{٥} = ٣٠.',
      points: 1,
    },
    {
      id: 'g26-q10',
      pageNumber: 11,
      questionNumber: '١٠',
      questionText: 'قارن بين: القيمة الأولى: كسر{١}{٢} | القيمة الثانية: كسر{٣}{٤}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بالضرب التبادلي للمقارنة بين الكسرين:\nالطرف الأول: ١ × ٤ = ٤.\nالطرف الثاني: ٣ × ٢ = ٦.\nبما أن ٦ > ٤، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g26-q11',
      pageNumber: 12,
      questionNumber: '١١',
      questionText: 'ينتقل ٨٣ طالب في عدد من الحافلات، كل حافلة تتسع لـ ٢٤ راكباً، فما أقل عدد من الحافلات لنقل الطلاب؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٤', '٥', '٦'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بقسمة ٨٣ ÷ ٢٤ = ٣ والباقي ١١ طالباً.\nتتسع ٣ حافلات لـ ٧٢ طالباً، ونحتاج إلى حافلة رابعة لنقل الـ ١١ طالباً المتبقين، إذاً أقل عدد = ٤ حافلات.',
      points: 1,
    },
    {
      id: 'g26-q12',
      pageNumber: 13,
      questionNumber: '١٢',
      questionText: '١ - ٠,٠٠٠٠٩ = ..............',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠,٩٩٩١', '٠,٩٩٩٩١', '٠,٠٠٠٠١', '٠,٩٩٩٩٩'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بطرح الكسور العشرية مع توحيد المنازل:\n١,٠٠٠٠٠ - ٠,٠٠٠٠٩ = ٠,٩٩٩٩١.',
      points: 1,
    },
    {
      id: 'g26-q13',
      pageNumber: 14,
      questionNumber: '١٣',
      questionText: 'بكم طريقة يمكن تكوين عدد أكبر من ١٠٠٠ وأرقامه مختلفة من الأرقام {١، ٢، ٣، ٥}؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٤', '٣٠', '٣٢', '٣٦'],
      correctChoiceIndex: 0,
      detailedExplanation: 'أي عدد مكوّن من ٤ خانات من الأرقام المعطاة يكون أكبر من ١٠٠٠.\nعدد الطرق باختيار الأرقام دون تكرار = ٤ × ٣ × ٢ × ١ = ٢٤ طريقة.',
      points: 1,
    },
    {
      id: 'g26-q14',
      pageNumber: 15,
      questionNumber: '١٤',
      questionText: 'كم عدد الزوايا الحادة في المثلث المتطابق الأضلاع؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠', '١', '٢', '٣'],
      correctChoiceIndex: 3,
      detailedExplanation: 'قياس كل زاوية في المثلث المتطابق الأضلاع يساوي ٦٠° وهي زاوية حادة (< ٩٠°)، إذاً عدد الزوايا الحادة = ٣.',
      points: 1,
    },
    {
      id: 'g26-q15',
      pageNumber: 16,
      questionNumber: '١٥',
      questionText: 'الشكل المجاور أسطوانة، ما شكل قاعدتها؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q15Fig,
      choices: ['دائرة', 'مثلث', 'مستطيل', 'مربع'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الأسطوانة لها قاعدتان متطابقتان ومتوازيتان كل منهما على شكل دائرة.',
      points: 1,
    },
    {
      id: 'g26-q16',
      pageNumber: 17,
      questionNumber: '١٦',
      questionText: 'إذا كان ٦ أكياس من الخبز سعرها ٤ ريال، ما عدد الأكياس المباعة في شهر صفر؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q16Fig,
      choices: ['٣٠٠٠٠', '٥٠٠٠٠', '٧٠٠٠٠', '١٢٠٠٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'من الرسم البياني، مبيعات الخبز في شهر صفر = ٨٠ ألف ريال = ٨٠٠٠٠ ريال.\nعدد الأكياس المباعة = كسر{٦ × ٨٠٠٠٠}{٤} = ١٢٠٠٠٠ كيس.',
      points: 1,
    },
    {
      id: 'g26-q17',
      pageNumber: 18,
      questionNumber: '١٧',
      questionText: 'سلمى لديها أختان، الأولى أكبر منها بـ ٨ سنوات والأخرى أصغر منها بـ ٣ سنوات، فإذا كان حاصل ضرب عمري الأختين = ٤٢، ما عمر سلمى؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥', '٦', '٧', '٨'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نفرض عمر سلمى = س، فيكون عمر الأخت الكبرى = س + ٨، والأخت الصغرى = س - ٣.\nبتجربة الخيار (٦): الكبرى = ٦ + ٨ = ١٤، والصغرى = ٦ - ٣ = ٣.\nحاصل ضرب عمريهما = ١٤ × ٣ = ٤٢، إذاً عمر سلمى = ٦ سنوات.',
      points: 1,
    },
    {
      id: 'g26-q18',
      pageNumber: 19,
      questionNumber: '١٨',
      questionText: 'ما الفرق بين عامي ١٤٣٠، ١٤٣٣؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q18Fig,
      choices: ['١٢١', '١١٤', '١٥٠', '١٦٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'من الرسم البياني: قيمة عام ١٤٣٠ = ١٣٥، وقيمة عام ١٤٣٣ = ٢١.\nالفرق = ١٣٥ - ٢١ = ١١٤.',
      points: 1,
    },
    {
      id: 'g26-q19',
      pageNumber: 20,
      questionNumber: '١٩',
      questionText: 'جميع ما يأتي يعبر عن ربع العدد س ماعدا .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠,٢٥ س', 'كسر{١}{٤} س', '٢٥٪ س', '٢٥ س'],
      correctChoiceIndex: 3,
      detailedExplanation: 'ربع العدد س يساوي كسر{١}{٤} س = ٠,٢٥ س = ٢٥٪ س.\nأما ٢٥ س فتساوي ٢٥ ضعف العدد س، فهي العبارة الوحيدة التي لا تعبر عن ربعه.',
      points: 1,
    },
    {
      id: 'g26-q20',
      pageNumber: 21,
      questionNumber: '٢٠',
      questionText: 'مستطيل رسم قطريه، كم عدد المثلثات الناتجة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٣', '٨', '٥'],
      correctChoiceIndex: 2,
      detailedExplanation: 'رسم قطري المستطيل يقسمه إلى ٤ مثلثات صغيرة، وكل مثلثين صغيرين متجاورين يشكّلان مثلثاً كبيراً (٤ مثلثات كبيرة)، فيكون المجموع الكلي = ٤ + ٤ = ٨ مثلثات.',
      points: 1,
    },
    {
      id: 'g26-q21',
      pageNumber: 22,
      questionNumber: '٢١',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q21Fig,
      choices: ['٤', '٥', '٦', '٧'],
      correctChoiceIndex: 2,
      detailedExplanation: 'كل من المثلثين متطابق الضلعين وزاوية الرأس فيه ٦٠°، لذا كل منهما مثلث متطابق الأضلاع.\nالضلع في المثلث الأيمن = ٦ سم ← جميع أضلاعه = ٦ سم، وبالمثل في المثلث الأيسر المطابق له يكون س = ٦.',
      points: 1,
    },
    {
      id: 'g26-q22',
      pageNumber: 23,
      questionNumber: '٢٢',
      questionText: 'من هو المتسابق الحاصل على المركز الأول؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q22_23Fig,
      choices: ['محمد', 'أحمد', 'حسن', 'يوسف'],
      correctChoiceIndex: 1,
      detailedExplanation: 'صاحب المركز الأول هو الأسرع (الأقل زمناً في إنهاء السباق).\nأقل زمن في الجدول هو ١:٣٩ للمتسابق أحمد.',
      points: 1,
    },
    {
      id: 'g26-q23',
      pageNumber: 24,
      questionNumber: '٢٣',
      questionText: 'من هو المتسابق الحاصل على المركز الثالث؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q22_23Fig,
      choices: ['محمد', 'أحمد', 'حسن', 'يوسف'],
      correctChoiceIndex: 0,
      detailedExplanation: 'ترتيب المتسابقين من الأقل زمناً:\nالأول: أحمد (١:٣٩)\nالثاني: حسن (١:٤٢)\nالثالث: محمد (١:٤٩)\nإذاً الحاصل على المركز الثالث هو محمد.',
      points: 1,
    },
    {
      id: 'g26-q24',
      pageNumber: 25,
      questionNumber: '٢٤',
      questionText: 'ما حجم متوازي المستطيلات؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q24Fig,
      choices: ['٤٥', '١١', '٩٠', '٣٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'حجم متوازي المستطيلات = الطول × العرض × الارتفاع = ٥ × ٣ × ٣ = ٤٥ سم^{٣}.',
      points: 1,
    },
    {
      id: 'g26-q25',
      pageNumber: 26,
      questionNumber: '٢٥',
      questionText: 'قارن بين: القيمة الأولى: كسر{٣٦٠}{٠,٤} | القيمة الثانية: (١٦ - ٧) (١٦ - ٦) (٢٦ - ١٦)',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'القيمة الأولى = كسر{٣٦٠}{٠,٤} = كسر{٣٦٠٠}{٤} = ٩٠٠.\nالقيمة الثانية = ٩ × ١٠ × ١٠ = ٩٠٠.\nالقيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g26-q26',
      pageNumber: 27,
      questionNumber: '٢٦',
      questionText: 'الشكل المجاور: ٧ مربعات ومساحة المربع الواحد = ١٦ سم^{٢}، أوجد محيط الشكل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q26Fig,
      choices: ['١٦', '٣٢', '٦٤', '١١٢'],
      correctChoiceIndex: 2,
      detailedExplanation: 'طول ضلع المربع الواحد = جذر{١٦} = ٤ سم.\nعدد الأضلاع الخارجية المحيطة بالشكل = ١٦ ضلعاً.\nمحيط الشكل = ١٦ × ٤ = ٦٤ سم.',
      points: 1,
    },
    {
      id: 'g26-q27',
      pageNumber: 28,
      questionNumber: '٢٧',
      questionText: 'ما قيمة: كسر{٣}{٨}٪ من ٨٠٠؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٣٠', '٨', '٨٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'كسر{٣}{٨}٪ × ٨٠٠ = كسر{٣}{٨ × ١٠٠} × ٨٠٠ = كسر{٣}{٨٠٠} × ٨٠٠ = ٣.',
      points: 1,
    },
    {
      id: 'g26-q28',
      pageNumber: 29,
      questionNumber: '٢٨',
      questionText: 'إذا كان عمود سدسه في الماء والجزء الظاهر منه يساوي ١ متر، كم طول العمود بالسنتيمتر؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٥', '١٢٠', '١٥٠', '١٣٥'],
      correctChoiceIndex: 1,
      detailedExplanation: 'السدس في الماء، إذاً الجزء الظاهر يمثل كسر{٥}{٦} العمود = ١ متر = ١٠٠ سم.\nالجزء الواحد (السدس) = كسر{١٠٠}{٥} = ٢٠ سم.\nطول العمود كاملاً = ٦ × ٢٠ = ١٢٠ سم.',
      points: 1,
    },
    {
      id: 'g26-q29',
      pageNumber: 30,
      questionNumber: '٢٩',
      questionText: 'دراجة تسير بسرعة ٣٠ كم/س، فكم تقطع في ساعتين و ٤٠ دقيقة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦٠', '٦٢', '٦٤', '٨٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'الزمن بالساعات = ٢ + كسر{٤٠}{٦٠} = ٢ + كسر{٢}{٣} = كسر{٨}{٣} ساعة.\nالمسافة = السرعة × الزمن = ٣٠ × كسر{٨}{٣} = ٨٠ كم.',
      points: 1,
    },
    {
      id: 'g26-q30',
      pageNumber: 31,
      questionNumber: '٣٠',
      questionText: 'بنى رجل عمارتين الأولى ارتفاعها ٢٥٠ م والثانية ارتفاعها ٢٠٠ م، ما الفرق بين ارتفاعيهما بالمتر؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥٠', '٦٠', '٦٥', '٧٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الفرق بين ارتفاع العمارتين = ٢٥٠ - ٢٠٠ = ٥٠ متراً.',
      points: 1,
    },
    {
      id: 'g26-q31',
      pageNumber: 32,
      questionNumber: '٣١',
      questionText: 'إذا حصل محمد على ٩٠٪ في اختبار القدرات وحصل هاني على ٨٠٪، قارن بين: القيمة الأولى: ثلث درجة محمد | القيمة الثانية: نصف درجة هاني',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'ثلث درجة محمد = كسر{١}{٣} × ٩٠٪ = ٣٠٪.\nنصف درجة هاني = كسر{١}{٢} × ٨٠٪ = ٤٠٪.\nبما أن ٤٠٪ > ٣٠٪، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g26-q32',
      pageNumber: 33,
      questionNumber: '٣٢',
      questionText: 'إذا كانت نسبة استهلاك الماء للكهرباء = كسر{١}{٢٠} وكان استهلاك الماء = (٢٠)، فكم استهلاك الكهرباء؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '٤٠', '٢٠٠', '٤٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'كسر{استهلاك الماء}{استهلاك الكهرباء} = كسر{١}{٢٠} ← كسر{٢٠}{الكهرباء} = كسر{١}{٢٠}.\nبالضرب التبادلي: استهلاك الكهرباء = ٢٠ × ٢٠ = ٤٠٠.',
      points: 1,
    },
    {
      id: 'g26-q33',
      pageNumber: 34,
      questionNumber: '٣٣',
      questionText: 'إذا كان ١٠ × ١٠ × س = ٥ × ٥ × ٥ × ٥ × ص. قارن بين: القيمة الأولى: س | القيمة الثانية: ص',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 3,
      detailedExplanation: '١٠٠ س = ٦٢٥ ص ← كسر{س}{ص} = كسر{٦٢٥}{١٠٠}.\nلعدم تحديد إشارة كل من س و ص (قد تكونا موجبتين أو سالبتين أو كسوراً سالبة وموجبة)، تتغير نتيجة المقارنة، لذا المعطيات غير كافية.',
      points: 1,
    },
    {
      id: 'g26-q34',
      pageNumber: 35,
      questionNumber: '٣٤',
      questionText: 'مع خالد ومحمد ٨٥٠ كتاب وكتب خالد تزيد عن كتب محمد بـ ١٥٠ كتاب، كم عدد كتب محمد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٥٠', '٣٠٠', '٣٥٠', '٤٥٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'خالد + محمد = ٨٥٠، وخالد = محمد + ١٥٠.\nبالتعويض: ٢ × محمد + ١٥٠ = ٨٥٠ ← ٢ × محمد = ٧٠٠ ← عدد كتب محمد = ٣٥٠ كتاباً.',
      points: 1,
    },
    {
      id: 'g26-q35',
      pageNumber: 36,
      questionNumber: '٣٥',
      questionText: '٢^{٥٠} ÷ كسر{١}{٢} = .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢^{٤٩}', '٢^{٥١}', '٢^{٥٢}', '٢^{٥٤}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'القسمة على كسر{١}{٢} تتحول إلى الضرب في ٢:\n٢^{٥٠} × ٢^{١} = ٢^{٥٠ + ١} = ٢^{٥١}.',
      points: 1,
    },
    {
      id: 'g26-q36',
      pageNumber: 37,
      questionNumber: '٣٦',
      questionText: 'اشترى محمد وجبة بـ ٢٥ ريال وعصير بـ ١٥ ريال، كم اجمالي ما دفعه؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٥', '٤٠', '٤٥', '٥٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'إجمالي ما دفعه محمد = ٢٥ + ١٥ = ٤٠ ريالاً.',
      points: 1,
    },
    {
      id: 'g26-q37',
      pageNumber: 38,
      questionNumber: '٣٧',
      questionText: '٤ مولدات تعمل بكفاءة متساوية تنتج ٦٠٠٠ واط، إذا تعطل أحد المولدات فكم يكون الإنتاج؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤٨٠٠ واط', '٤٥٠٠ واط', '٥٠٠٠ واط', '٤٠٠٠ واط'],
      correctChoiceIndex: 1,
      detailedExplanation: 'إنتاج المولد الواحد = كسر{٦٠٠٠}{٤} = ١٥٠٠ واط.\nبعد تعطل أحد المولدات تعمل ٣ مولدات ← الإنتاج = ٣ × ١٥٠٠ = ٤٥٠٠ واط.',
      points: 1,
    },
    {
      id: 'g26-q38',
      pageNumber: 39,
      questionNumber: '٣٨',
      questionText: 'إذا كان طول ضلع المربع = ٥ سم أوجد طول نصف قطر الدائرة؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q38Fig,
      choices: ['٢', '٢ جذر{٥}', 'كسر{٥ جذر{٢}}{٢}', 'كسر{٢ جذر{٢}}{٢}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'قطر المربع يساوي قطر الدائرة = ٥ جذر{٢} سم.\nنصف قطر الدائرة = كسر{٥ جذر{٢}}{٢} سم.',
      points: 1,
    },
    {
      id: 'g26-q39',
      pageNumber: 40,
      questionNumber: '٣٩',
      questionText: 'سار محمد مسافة ٤٥,٣ م في ساعة، ثم سار مسافة ٤٥,٦ م في ساعة، ما مقدار المسافة التي قطعها في الساعتين؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٩٠,٠٩', '٩٠,٣', '٩٠,٩', '٩١'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مجموع المسافة في الساعتين = ٤٥,٣ + ٤٥,٦ = ٩٠,٩ متراً.',
      points: 1,
    },
    {
      id: 'g26-q40',
      pageNumber: 41,
      questionNumber: '٤٠',
      questionText: 'إذا كان صالح يصل لعمله في ٣ ساعات إذا كانت سرعته ٦٠ كم/س، كم تكون سرعته إذا أراد الوصول إلى عمله في ساعتين؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٧٠', '٨٠', '٩٠', '١٢٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'التناسب عكسي بين السرعة والزمن:\nالسرعة المطلوبة = كسر{٦٠ × ٣}{٢} = ٩٠ كم/س.',
      points: 1,
    },
    {
      id: 'g26-q41',
      pageNumber: 42,
      questionNumber: '٤١',
      questionText: 'أقامت مدرسة حفلة بدأت الساعة ٧:١٥ وانتهت الساعة ٩:٤٥، ما مدة الحفلة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['ساعة ونصف', 'ساعتين', 'ساعتين ونصف', '٣ ساعات'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مدة الحفلة = ٩:٤٥ - ٧:١٥ = ساعتان و ٣٠ دقيقة = ساعتين ونصف.',
      points: 1,
    },
    {
      id: 'g26-q42',
      pageNumber: 43,
      questionNumber: '٤٢',
      questionText: 'إذا كان ٤ س = ١٦ فإن ٢ س = ....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٦', '٨', '١٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بقسمة الطرفين على ٢ مباشرة: كسر{٤ س}{٢} = كسر{١٦}{٢} ← ٢ س = ٨.',
      points: 1,
    },
    {
      id: 'g26-q43',
      pageNumber: 44,
      questionNumber: '٤٣',
      questionText: 'إذا وزعت ١٤٧٠ ريال على ١٠ أشخاص بالتساوي، ما نصيب الفرد الواحد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٤٩', '١٤٧', '١٤,٧', '١٤٨'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نصيب الفرد الواحد = كسر{١٤٧٠}{١٠} = ١٤٧ ريالاً.',
      points: 1,
    },
    {
      id: 'g26-q44',
      pageNumber: 45,
      questionNumber: '٤٤',
      questionText: 'إذا كان محيط الدائرة = محيط المستطيل، قارن بين: القيمة الأولى: مساحة الدائرة | القيمة الثانية: مساحة المستطيل',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'عند تساوي المحيط، تكون الدائرة هي الشكل الهندسي صاحب أكبر مساحة مقارنة بالمربع والمستطيل، لذا مساحة الدائرة أكبر.',
      points: 1,
    },
    {
      id: 'g26-q45',
      pageNumber: 46,
      questionNumber: '٤٥',
      questionText: '(م، ن، ج، ل، ف) نقاط في المستوى الإحداثي، إذا كانت ل تقع شرق م وغرب ن، و ج تقع جنوب شرق ن، و م تقع جنوب شرق ف، فأي الآتي يقع في أقصى الشرق؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['ف', 'ج', 'ن', 'ل'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بترتيب النقاط من الغرب إلى الشرق:\nم شرق ف، و ل شرق م وغرب ن، و ج شرق ن.\nالترتيب نحو الشرق: ف ← م ← ل ← ن ← ج.\nإذاً النقطة ج تقع في أقصى الشرق.',
      points: 1,
    },
    {
      id: 'g26-q46',
      pageNumber: 47,
      questionNumber: '٤٦',
      questionText: 'ما إحداثيات النقطة أ؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q46Fig,
      choices: ['(٣، ٢)', '(١، ٢)', '(٢، ٢)', '(٢، ٣)'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الإحداثي السيني للنقطة أ يقع في المنتصف بين ١ و ٥: س = كسر{١ + ٥}{٢} = ٣.\nطول قطر نصف الدائرة = ٥ - ١ = ٤، فنصف القطر = ٢، وهو ارتفاع النقطة أ عن محور السينات.\nإذاً إحداثيات أ = (٣، ٢).',
      points: 1,
    },
    {
      id: 'g26-q47',
      pageNumber: 48,
      questionNumber: '٤٧',
      questionText: 'إذا كان كسر{س + ٣}{ص + ٣} = كسر{١}{٢} ، قارن بين: القيمة الأولى: س - ص | القيمة الثانية: س + ٣',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بالضرب التبادلي: ٢ س + ٦ = ص + ٣ ← ص = ٢ س + ٣.\nإذاً القيمة الأولى = س - ص = -س - ٣، والقيمة الثانية = س + ٣.\nبتغير قيمة وإشارة س (موجبة أو سالبة) تتغير المقارنة، لذا المعطيات غير كافية.',
      points: 1,
    },
    {
      id: 'g26-q48',
      pageNumber: 49,
      questionNumber: '٤٨',
      questionText: 'إذا كان الشهر الحالي رجب، ما الشهر بعد ٢٧ شهر؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['رجب', 'شعبان', 'رمضان', 'شوال'],
      correctChoiceIndex: 3,
      detailedExplanation: 'السنة ١٢ شهراً، وبقسمة ٢٧ ÷ ١٢ = ٢ والباقي ٣ أشهر.\nنعد ٣ أشهر بعد رجب: شعبان (١)، رمضان (٢)، شوال (٣).\nإذاً الشهر المطلوب هو شوال.',
      points: 1,
    },
  ];
}
