import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q4 (Page 5): Line chart of institute budget over 7 years (١٤٢٨ - ١٤٣٤ هـ) in Eastern Arabic numerals
const Q4_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="250" viewBox="0 0 440 250">
  <rect width="440" height="250" fill="#ffffff"/>
  <rect x="64" y="18" width="356" height="190" fill="none" stroke="#CBD5E1" stroke-width="1.2"/>
  <g stroke="#CBD5E1" stroke-width="1">
    <line x1="64" y1="208" x2="420" y2="208"/>
    <line x1="64" y1="189" x2="420" y2="189"/>
    <line x1="64" y1="170" x2="420" y2="170"/>
    <line x1="64" y1="151" x2="420" y2="151"/>
    <line x1="64" y1="132" x2="420" y2="132"/>
    <line x1="64" y1="113" x2="420" y2="113"/>
    <line x1="64" y1="94" x2="420" y2="94"/>
    <line x1="64" y1="75" x2="420" y2="75"/>
    <line x1="64" y1="56" x2="420" y2="56"/>
    <line x1="64" y1="37" x2="420" y2="37"/>
    <line x1="64" y1="18" x2="420" y2="18"/>
  </g>
  <g font-family="Cairo, Arial" font-size="11" fill="#334155" text-anchor="end">
    <text x="56" y="212">٠</text>
    <text x="56" y="193">٠,١</text>
    <text x="56" y="174">٠,٢</text>
    <text x="56" y="155">٠,٣</text>
    <text x="56" y="136">٠,٤</text>
    <text x="56" y="117">٠,٥</text>
    <text x="56" y="98">٠,٦</text>
    <text x="56" y="79">٠,٧</text>
    <text x="56" y="60">٠,٨</text>
    <text x="56" y="41">٠,٩</text>
    <text x="56" y="22">١</text>
  </g>
  <polyline points="92,132 142,94 192,113 242,94 292,75 342,94 392,37" fill="none" stroke="#3B82F6" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#1D4ED8">
    <circle cx="92" cy="132" r="3.8"/>
    <circle cx="142" cy="94" r="3.8"/>
    <circle cx="192" cy="113" r="3.8"/>
    <circle cx="242" cy="94" r="3.8"/>
    <circle cx="292" cy="75" r="3.8"/>
    <circle cx="342" cy="94" r="3.8"/>
    <circle cx="392" cy="37" r="3.8"/>
  </g>
  <g font-family="Cairo, Arial" font-size="12" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="92" y="232">١٤٢٨</text>
    <text x="142" y="232">١٤٢٩</text>
    <text x="192" y="232">١٤٣٠</text>
    <text x="242" y="232">١٤٣١</text>
    <text x="292" y="232">١٤٣٢</text>
    <text x="342" y="232">١٤٣٣</text>
    <text x="392" y="232">١٤٣٤</text>
  </g>
</svg>`;

// Q7 (Page 8): Right triangle د أ ب at أ, point ج on أ ب, point هـ on د ب, هـ ج ⟂ أ ب, segment أ هـ
const Q7_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="230" viewBox="0 0 320 230">
  <rect width="320" height="230" fill="#ffffff"/>
  <!-- Main right triangle د(70,38) - أ(236,38) - ب(236,204) -->
  <polygon points="70,38 236,38 236,204" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Right angle at أ (top-right) -->
  <rect x="220" y="38" width="16" height="16" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Right angle at ج (on أ ب above هـ ج, matching PDF page 8) -->
  <rect x="220" y="98" width="16" height="16" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Point هـ on hypotenuse د ب at (146, 114), point ج at (236, 114) -->
  <line x1="146" y1="114" x2="236" y2="114" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Segment أ هـ -->
  <line x1="236" y1="38" x2="146" y2="114" stroke="#0F172A" stroke-width="2.2"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A">
    <text x="240" y="29" text-anchor="middle">أ</text>
    <text x="58" y="42" text-anchor="middle">د</text>
    <text x="240" y="224" text-anchor="middle">ب</text>
    <text x="250" y="120" text-anchor="start">ج</text>
    <text x="136" y="132" text-anchor="end">هـ</text>
  </g>
</svg>`;

// Q14 (Page 15): Triangle with inscribed rectangle sharing base; (١) top, (٢) right, (٣) left; double ticks
const Q14_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="225" viewBox="0 0 320 225">
  <rect width="320" height="225" fill="#ffffff"/>
  <!-- Outer triangle -->
  <polygon points="160,24 58,176 262,176" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linejoin="round"/>
  <!-- Inscribed rectangle -->
  <rect x="108" y="98" width="104" height="78" fill="none" stroke="#0F172A" stroke-width="2.1"/>
  <!-- Double tick marks on upper slanted sides and outer base segments -->
  <g stroke="#0F172A" stroke-width="1.8">
    <!-- Left upper slanted side ticks -->
    <line x1="127" y1="56" x2="138" y2="63"/>
    <line x1="131" y1="50" x2="142" y2="57"/>
    <!-- Right upper slanted side ticks -->
    <line x1="182" y1="63" x2="193" y2="56"/>
    <line x1="178" y1="57" x2="189" y2="50"/>
    <!-- Bottom-left base double ticks -->
    <line x1="80" y1="169" x2="80" y2="183"/>
    <line x1="86" y1="169" x2="86" y2="183"/>
    <!-- Bottom-right base double ticks -->
    <line x1="234" y1="169" x2="234" y2="183"/>
    <line x1="240" y1="169" x2="240" y2="183"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="160" y="80">(١)</text>
    <text x="228" y="160">(٢)</text>
    <text x="92" y="160">(٣)</text>
    <text x="160" y="210" font-size="13" fill="#334155">الرسم ليس على القياس</text>
  </g>
</svg>`;

// Q16 (Page 17): Triangle with top angle ١٠٠° and base angles س، س
const Q16_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="190" viewBox="0 0 320 190">
  <rect width="320" height="190" fill="#ffffff"/>
  <polygon points="160,28 52,158 268,158" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <g font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="160" y="72">١٠٠°</text>
    <text x="90" y="148">س</text>
    <text x="230" y="148">س</text>
  </g>
</svg>`;

// Q17 (Page 18): Grouped bar chart سعوديين vs غير سعوديين (values 75, 50, 25 in Eastern Arabic)
const Q17_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="240" viewBox="0 0 460 240">
  <rect width="460" height="240" fill="#ffffff"/>
  <g stroke="#CBD5E1" stroke-width="1">
    <line x1="60" y1="210" x2="328" y2="210"/>
    <line x1="60" y1="183" x2="328" y2="183"/>
    <line x1="60" y1="156" x2="328" y2="156"/>
    <line x1="60" y1="129" x2="328" y2="129"/>
    <line x1="60" y1="102" x2="328" y2="102"/>
    <line x1="60" y1="75" x2="328" y2="75"/>
    <line x1="60" y1="48" x2="328" y2="48"/>
    <line x1="60" y1="21" x2="328" y2="21"/>
  </g>
  <g font-family="Cairo, Arial" font-size="12" fill="#334155" text-anchor="end">
    <text x="52" y="214">٠</text>
    <text x="52" y="187">٢٠</text>
    <text x="52" y="160">٤٠</text>
    <text x="52" y="133">٦٠</text>
    <text x="52" y="106">٨٠</text>
    <text x="52" y="79">١٠٠</text>
    <text x="52" y="52">١٢٠</text>
    <text x="52" y="25">١٤٠</text>
  </g>
  <!-- Group 1: 100 (y=75), 75 (y=108.75) -->
  <rect x="88" y="75" width="20" height="135" fill="#3B82F6"/>
  <rect x="112" y="109" width="20" height="101" fill="#F59E0B"/>
  <!-- Group 2: 125 (y=41.25), 50 (y=142.5) -->
  <rect x="174" y="41" width="20" height="169" fill="#3B82F6"/>
  <rect x="198" y="143" width="20" height="67" fill="#F59E0B"/>
  <!-- Group 3: 100 (y=75), 25 (y=176.25) -->
  <rect x="260" y="75" width="20" height="135" fill="#3B82F6"/>
  <rect x="284" y="176" width="20" height="34" fill="#F59E0B"/>
  <!-- Labels above orange bars -->
  <g font-family="Cairo, Arial" font-size="12" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="122" y="102">٧٥</text>
    <text x="208" y="136">٥٠</text>
    <text x="294" y="169">٢٥</text>
  </g>
  <!-- Legend on right -->
  <rect x="428" y="88" width="12" height="12" fill="#3B82F6"/>
  <rect x="428" y="118" width="12" height="12" fill="#F59E0B"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="end">
    <text x="420" y="99">سعوديين</text>
    <text x="420" y="129">غير سعوديين</text>
  </g>
</svg>`;

// Helper for yellow smiley face used in Q20 pictograph
function smileyFace(cx: number, cy: number): string {
  return `<g transform="translate(${cx},${cy})">
    <circle cx="0" cy="0" r="13" fill="#FDE047" stroke="#D97706" stroke-width="1.4"/>
    <ellipse cx="-4.5" cy="-3" rx="1.6" ry="2.8" fill="#0F172A"/>
    <ellipse cx="4.5" cy="-3" rx="1.6" ry="2.8" fill="#0F172A"/>
    <path d="M -6 3 Q 0 9 6 3" fill="none" stroke="#0F172A" stroke-width="1.6" stroke-linecap="round"/>
  </g>`;
}

// Q20 (Page 21): Pictograph table of student name letter counts (كل شكل = ٥ طلاب)
const Q20_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="180" viewBox="0 0 380 180">
  <rect width="380" height="180" fill="#ffffff"/>
  <rect x="20" y="16" width="340" height="148" fill="none" stroke="#0F172A" stroke-width="1.8"/>
  <line x1="20" y1="54" x2="360" y2="54" stroke="#0F172A" stroke-width="1.6"/>
  <line x1="20" y1="90" x2="360" y2="90" stroke="#0F172A" stroke-width="1.4"/>
  <line x1="20" y1="127" x2="360" y2="127" stroke="#0F172A" stroke-width="1.4"/>
  <line x1="250" y1="54" x2="250" y2="164" stroke="#0F172A" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="190" y="41">كل شكل = ٥ طلاب</text>
    <text x="305" y="78">٣ حروف</text>
    <text x="305" y="114">٤ حروف</text>
    <text x="305" y="151">٥ حروف</text>
  </g>
  ${smileyFace(66, 72)}
  ${smileyFace(110, 72)}
  ${smileyFace(154, 72)}
  ${smileyFace(198, 72)}
  ${smileyFace(110, 108)}
  ${smileyFace(154, 108)}
  ${smileyFace(132, 145)}
</svg>`;

// Q22 (Page 23): Pie chart with 5 sectors: جاسم (90° right-angle square), أحمد, نايف, نواف, علي
const Q22_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="240" viewBox="0 0 280 240">
  <rect width="280" height="240" fill="#ffffff"/>
  <circle cx="140" cy="120" r="90" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Right angle square for جاسم (top-right quadrant) -->
  <rect x="140" y="106" width="14" height="14" fill="#F59E0B" stroke="#0F172A" stroke-width="1.6"/>
  <!-- Radii -->
  <g stroke="#0F172A" stroke-width="2">
    <!-- Top (270°) -->
    <line x1="140" y1="120" x2="140" y2="30"/>
    <!-- Right (0°) -->
    <line x1="140" y1="120" x2="230" y2="120"/>
    <!-- Bottom-right (~65°) -->
    <line x1="140" y1="120" x2="178" y2="202"/>
    <!-- Bottom-left (~138°) -->
    <line x1="140" y1="120" x2="73" y2="180"/>
    <!-- Upper-left (~198°) -->
    <line x1="140" y1="120" x2="54" y2="92"/>
  </g>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="178" y="88">جاسم</text>
    <text x="182" y="152">أحمد</text>
    <text x="128" y="182">نايف</text>
    <text x="86" y="138">نواف</text>
    <text x="108" y="82">علي</text>
  </g>
</svg>`;

// Q24 & Q25 (Pages 25 & 26): Vegetable sales pie chart (طماطم, بطاطس, خيار, جزر)
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="240" viewBox="0 0 280 240">
  <rect width="280" height="240" fill="#ffffff"/>
  <circle cx="140" cy="120" r="90" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Radii separating sectors: 190° (upper-left), 12° (right), 80° (bottom), 152° (lower-left) -->
  <g stroke="#0F172A" stroke-width="2">
    <line x1="140" y1="120" x2="51" y2="104"/>
    <line x1="140" y1="120" x2="228" y2="139"/>
    <line x1="140" y1="120" x2="156" y2="209"/>
    <line x1="140" y1="120" x2="61" y2="162"/>
  </g>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="142" y="82">طماطم</text>
    <text x="188" y="160">بطاطس</text>
    <text x="118" y="176">خيار</text>
    <text x="88" y="134" font-size="14">جزر</text>
  </g>
</svg>`;

// Q30 (Page 31): Car sales RTL table
const Q30_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="410" height="252" viewBox="0 0 410 252">
  <rect width="410" height="252" fill="#ffffff"/>
  <rect x="20" y="14" width="370" height="224" fill="none" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Horizontal dividers (header + 5 rows = 6 rows) -->
  <g stroke="#0F172A" stroke-width="1.3">
    <line x1="20" y1="48" x2="390" y2="48"/>
    <line x1="20" y1="88" x2="390" y2="88"/>
    <line x1="20" y1="128" x2="390" y2="128"/>
    <line x1="20" y1="168" x2="390" y2="168"/>
    <line x1="20" y1="208" x2="390" y2="208"/>
    <!-- Vertical dividers (4 columns: right label col 110px, then 90, 90, 80) -->
    <line x1="280" y1="14" x2="280" y2="238"/>
    <line x1="190" y1="14" x2="190" y2="238"/>
    <line x1="100" y1="14" x2="100" y2="238"/>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <!-- Headers -->
    <text x="235" y="36">سيران</text>
    <text x="145" y="36">دفع رباعي</text>
    <text x="60" y="36">المجموع</text>
    <!-- Row 1: اليابانية -->
    <text x="335" y="65">السيارات</text>
    <text x="335" y="81">اليابانية</text>
    <text x="235" y="73">٣</text>
    <text x="145" y="73">٤</text>
    <text x="60" y="73">٧</text>
    <!-- Row 2: الأمريكية -->
    <text x="335" y="105">السيارات</text>
    <text x="335" y="121">الأمريكية</text>
    <text x="235" y="113">١٢</text>
    <text x="145" y="113">١٠</text>
    <text x="60" y="113">٢٢</text>
    <!-- Row 3: الألمانية -->
    <text x="335" y="145">السيارات</text>
    <text x="335" y="161">الألمانية</text>
    <text x="235" y="153">٧</text>
    <text x="145" y="153">١</text>
    <text x="60" y="153">٨</text>
    <!-- Row 4: الكورية -->
    <text x="335" y="185">السيارات</text>
    <text x="335" y="201">الكورية</text>
    <text x="235" y="193">٢</text>
    <text x="145" y="193">١</text>
    <text x="60" y="193">٣</text>
    <!-- Row 5: المجموع -->
    <text x="335" y="228">المجموع</text>
    <text x="235" y="228">٢٤</text>
    <text x="145" y="228">١٦</text>
    <text x="60" y="228">٤٠</text>
  </g>
</svg>`;

// Q35 (Page 36): Visitor count bar chart across days of the week (السبت..الجمعة)
const Q35_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="250" viewBox="0 0 440 250">
  <rect width="440" height="250" fill="#ffffff"/>
  <rect x="52" y="20" width="368" height="174" fill="none" stroke="#CBD5E1" stroke-width="1.2"/>
  <g stroke="#CBD5E1" stroke-width="1">
    <line x1="52" y1="194" x2="420" y2="194"/>
    <line x1="52" y1="165" x2="420" y2="165"/>
    <line x1="52" y1="136" x2="420" y2="136"/>
    <line x1="52" y1="107" x2="420" y2="107"/>
    <line x1="52" y1="78" x2="420" y2="78"/>
    <line x1="52" y1="49" x2="420" y2="49"/>
    <line x1="52" y1="20" x2="420" y2="20"/>
  </g>
  <g font-family="Cairo, Arial" font-size="12" fill="#334155" text-anchor="end">
    <text x="44" y="198">٠</text>
    <text x="44" y="169">١٠</text>
    <text x="44" y="140">٢٠</text>
    <text x="44" y="111">٣٠</text>
    <text x="44" y="82">٤٠</text>
    <text x="44" y="53">٥٠</text>
    <text x="44" y="24">٦٠</text>
  </g>
  <!-- Bars: السبت 30, الأحد 20, الاثنين 25, الثلاثاء 40, الأربعاء 50, الخميس 55, الجمعة 45 -->
  <g fill="#3B82F6">
    <rect x="74" y="107" width="18" height="87"/>
    <rect x="125" y="136" width="18" height="58"/>
    <rect x="176" y="121.5" width="18" height="72.5"/>
    <rect x="227" y="78" width="18" height="116"/>
    <rect x="278" y="49" width="18" height="145"/>
    <rect x="329" y="34.5" width="18" height="159.5"/>
    <rect x="380" y="63.5" width="18" height="130.5"/>
  </g>
  <g font-family="Cairo, Arial" font-size="12" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="83" y="220">السبت</text>
    <text x="134" y="220">الأحد</text>
    <text x="185" y="220">الاثنين</text>
    <text x="236" y="220">الثلاثاء</text>
    <text x="287" y="220">الأربعاء</text>
    <text x="338" y="220">الخميس</text>
    <text x="389" y="220">الجمعة</text>
  </g>
</svg>`;

// Q42 (Page 43): 4 congruent mutually tangent circles with shaded amber inner star-diamond region
const Q42_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="230" viewBox="0 0 280 230">
  <rect width="280" height="230" fill="#ffffff"/>
  <!-- Shaded inner region enclosed by 4 congruent tangent circles (centers at 100,75; 180,75; 100,155; 180,155; r=40) -->
  <path d="M 140 75 A 40 40 0 0 0 180 115 A 40 40 0 0 0 140 155 A 40 40 0 0 0 100 115 A 40 40 0 0 0 140 75 Z" fill="#F59E0B"/>
  <g fill="none" stroke="#0F172A" stroke-width="2.2">
    <circle cx="100" cy="75" r="40"/>
    <circle cx="180" cy="75" r="40"/>
    <circle cx="100" cy="155" r="40"/>
    <circle cx="180" cy="155" r="40"/>
  </g>
</svg>`;

// Q44 (Page 45): Directed graph from أ to هـ via ب، ج، د
const Q44_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="220" viewBox="0 0 380 220">
  <rect width="380" height="220" fill="#ffffff"/>
  <defs>
    <marker id="g33-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0F172A"/>
    </marker>
  </defs>
  <!-- Directed edges -->
  <g stroke="#0F172A" stroke-width="1.9" marker-end="url(#g33-arr)">
    <!-- أ (64,110) -> ب (190,40): 3 parallel arrows -->
    <line x1="76" y1="88" x2="167" y2="38"/>
    <line x1="83" y1="99" x2="170" y2="51"/>
    <line x1="90" y1="110" x2="175" y2="62"/>
    <!-- أ -> ج (190,110): 1 arrow -->
    <line x1="88" y1="110" x2="163" y2="110"/>
    <!-- أ -> د (190,180): 1 arrow -->
    <line x1="84" y1="122" x2="167" y2="168"/>
    <!-- ب -> هـ (316,110): 1 arrow -->
    <line x1="210" y1="51" x2="294" y2="98"/>
    <!-- ج -> هـ: 1 arrow -->
    <line x1="214" y1="110" x2="289" y2="110"/>
    <!-- د -> هـ: 2 parallel arrows -->
    <line x1="208" y1="166" x2="293" y2="118"/>
    <line x1="214" y1="178" x2="299" y2="128"/>
  </g>
  <!-- Nodes -->
  <g fill="#ffffff" stroke="#0F172A" stroke-width="2.1">
    <circle cx="64" cy="110" r="21"/>
    <circle cx="190" cy="40" r="21"/>
    <circle cx="190" cy="110" r="21"/>
    <circle cx="190" cy="180" r="21"/>
    <circle cx="316" cy="110" r="21"/>
  </g>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="64" y="116">أ</text>
    <text x="190" y="46">ب</text>
    <text x="190" y="116">ج</text>
    <text x="190" y="186">د</text>
    <text x="316" y="116">هـ</text>
  </g>
</svg>`;

// Q45 (Page 46): Rectangle of height ٢ with two inward white semicircles (radius ١) and amber middle of chord ٤
const Q45_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="175" viewBox="0 0 340 175">
  <rect width="340" height="175" fill="#ffffff"/>
  <!-- Shaded amber central area between inward semicircles (rect x=50..290, y=42..132, r=45) -->
  <path d="M 50 42 L 290 42 A 45 45 0 0 0 290 132 L 50 132 A 45 45 0 0 0 50 42 Z" fill="#F59E0B"/>
  <!-- Outer rectangle & semicircle arcs -->
  <rect x="50" y="42" width="240" height="90" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <path d="M 50 42 A 45 45 0 0 1 50 132" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <path d="M 290 42 A 45 45 0 0 0 290 132" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Inner horizontal line connecting semicircle peaks -->
  <line x1="95" y1="87" x2="245" y2="87" stroke="#0F172A" stroke-width="2"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="36" y="93">٢</text>
    <text x="170" y="80">٤</text>
  </g>
</svg>`;

// Q48 (Page 49): Right triangle with vertical leg √١٠, hypotenuse ٢√١٥, horizontal leg س
const Q48_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="215" viewBox="0 0 340 215">
  <rect width="340" height="215" fill="#ffffff"/>
  <polygon points="78,162 248,162 248,36" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Right angle square at bottom-right -->
  <rect x="228" y="142" width="20" height="20" fill="#F59E0B" stroke="#0F172A" stroke-width="2"/>
  <!-- RTL radical over ١٥ (with ٢ on right) on hypotenuse -->
  <path d="M 74 52 L 130 52 L 137 78 L 143 66" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- RTL radical over ١٠ on right vertical leg -->
  <path d="M 262 84 L 306 84 L 313 110 L 319 98" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <g font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="104" y="75">١٥</text>
    <text x="152" y="75">٢</text>
    <text x="284" y="106">١٠</text>
    <text x="163" y="188">س</text>
  </g>
</svg>`;

export async function buildGroup33QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    fig4,
    fig7,
    fig14,
    fig16,
    fig17,
    fig20,
    fig22,
    fig24,
    fig30,
    fig35,
    fig42,
    fig44,
    fig45,
    fig48,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q4_SVG, 2),
    svgStringToPngDataUrl(Q7_SVG, 2),
    svgStringToPngDataUrl(Q14_SVG, 2),
    svgStringToPngDataUrl(Q16_SVG, 2),
    svgStringToPngDataUrl(Q17_SVG, 2),
    svgStringToPngDataUrl(Q20_SVG, 2),
    svgStringToPngDataUrl(Q22_SVG, 2),
    svgStringToPngDataUrl(Q24_SVG, 2),
    svgStringToPngDataUrl(Q30_SVG, 2),
    svgStringToPngDataUrl(Q35_SVG, 2),
    svgStringToPngDataUrl(Q42_SVG, 2),
    svgStringToPngDataUrl(Q44_SVG, 2),
    svgStringToPngDataUrl(Q45_SVG, 2),
    svgStringToPngDataUrl(Q48_SVG, 2),
  ]);

  const compareChoices = [
    'القيمة الأولى أكبر',
    'القيمة الثانية أكبر',
    'القيمتان متساويتان',
    'المعطيات غير كافية',
  ];

  const raw: Array<{
    num: string;
    page: number;
    text: string;
    fig?: string;
    figType?: 'geometry' | 'graph' | 'table' | 'none';
    choices: string[];
    ans: number;
    exp: string;
  }> = [
    {
      num: '١',
      page: 2,
      text: 'طابور به ٢٥١ شخص وترتيب محمد من الخلف ١٢٦ وترتيب خالد من الأمام ٢٥، كم شخص يقف بين محمد وخالد؟',
      choices: ['٩٩', '١٠٠', '١٠١', '١٠٢'],
      ans: 1,
      exp: 'عدد الأشخاص بين محمد وخالد = العدد الكلي - (ترتيب محمد من الخلف + ترتيب خالد من الأمام)\n= ٢٥١ - (١٢٦ + ٢٥) = ٢٥١ - ١٥١ = ١٠٠ شخص.',
    },
    {
      num: '٢',
      page: 3,
      text: '٣ رجال وامرأة لهم أسهم متساوية، فإذا أعطى رجل نصف أسهمه للمرأة، كم تصبح نسبة المرأة إلى إجمالي الأسهم؟',
      choices: ['كسر{١}{٤}', 'كسر{٣}{٨}', 'كسر{٥}{٨}', 'كسر{٧}{٨}'],
      ans: 1,
      exp: 'نفرض أن سهم كل شخص = ١، فيكون إجمالي الأسهم = ٤.\nعندما يعطي أحد الرجال نصف سهمه (كسر{١}{٢}) للمرأة يصبح نصيبها:\n١ + كسر{١}{٢} = كسر{٣}{٢}.\nنسبة المرأة إلى الإجمالي = كسر{كسر{٣}{٢}}{٤} = كسر{٣}{٨}.',
    },
    {
      num: '٣',
      page: 4,
      text: 'أوجد قيمة كسر{١٠٠^{١٥} - ١٠٠^{١٤}}{٩٩} ؟',
      choices: ['٩٩^{١٤}', '٩٩^{١٥}', '١٠٠^{١٤}', '١٠٠^{١٥}'],
      ans: 2,
      exp: 'نأخذ ١٠٠^{١٤} عاملاً مشتركاً من البسط:\nكسر{١٠٠^{١٤}(١٠٠ - ١)}{٩٩} = كسر{١٠٠^{١٤} × ٩٩}{٩٩} = ١٠٠^{١٤}.',
    },
    {
      num: '٤',
      page: 5,
      text: 'الشكل التالي يمثل ميزانية معهد تدريب خلال سبع سنوات بملايين الريالات، ما نسبة زيادة ميزانية المعهد من عام ١٤٢٨ إلى عام ١٤٢٩هـ؟',
      fig: fig4,
      figType: 'graph',
      choices: ['٧٥٪', '٥٠٪', '٣٣٪', '٢٠٪'],
      ans: 1,
      exp: 'من الرسم:\n• ميزانية عام ١٤٢٨ = ٠,٤.\n• ميزانية عام ١٤٢٩ = ٠,٦.\n• الزيادة = ٠,٦ - ٠,٤ = ٠,٢.\nنسبة الزيادة = كسر{٠,٢}{٠,٤} × ١٠٠٪ = ٥٠٪.',
    },
    {
      num: '٥',
      page: 6,
      text: 'سفينة تحمل ٢٠ صندوق كبير أو ٢٤ صندوق صغير، إذا حملت ١٥ صندوق كبير، كم صندوق صغير يمكن أن تحمل؟',
      choices: ['٤', '٦', '٨', '١٠'],
      ans: 1,
      exp: 'نسبة الصناديق الكبيرة إلى الصغيرة = ٢٠ : ٢٤، وبالقسمة على ٤ تصبح ٥ : ٦.\nإذا حملت السفينة ١٥ صندوقاً كبيراً يتبقى مكان لـ ٥ صناديق كبيرة، وهي تعادل ٦ صناديق صغيرة.',
    },
    {
      num: '٦',
      page: 7,
      text: 'يراد تكوين محلول من محلولين الأول ٦٠ مل بتركيز ٤٠٪ من المادة أ، والثاني ٤٠ مل بتركيز ٦٠٪ من المادة ب، ما تركيز المحلول الناتج؟',
      choices: ['٤٥٪', '٤٨٪', '٥٠٪', '٥٢٪'],
      ans: 1,
      exp: '• كمية المادة في الأول = ٦٠ × كسر{٤٠}{١٠٠} = ٢٤ مل.\n• كمية المادة في الثاني = ٤٠ × كسر{٦٠}{١٠٠} = ٢٤ مل.\n• المجموع = ٢٤ + ٢٤ = ٤٨ مل من إجمالي ٦٠ + ٤٠ = ١٠٠ مل، إذن التركيز = ٤٨٪.',
    },
    {
      num: '٧',
      page: 8,
      text: 'إذا كان مساحة ∆ أ ب هـ = كسر{١}{٣} مساحة ∆ أ هـ د، أ ب = ١٠ سم، ج هـ = ٢ سم، أوجد طول أ د؟',
      fig: fig7,
      figType: 'geometry',
      choices: ['١٠', '٩', '٨', '٦'],
      ans: 2,
      exp: '• مساحة ∆ أ ب هـ = كسر{١}{٢} × القاعدة (أ ب) × الارتفاع (ج هـ) = كسر{١}{٢} × ١٠ × ٢ = ١٠ سم^{٢}.\n• إذن مساحة ∆ أ هـ د = ٣ × ١٠ = ٣٠ سم^{٢}.\n• فتكون مساحة ∆ أ ب د الكلي = ١٠ + ٣٠ = ٤٠ سم^{٢}.\n• وبما أن مساحة ∆ أ ب د = كسر{١}{٢} × ١٠ × أ د = ٤٠، فإن ٥ × أ د = ٤٠ ومنه أ د = ٨ سم.',
    },
    {
      num: '٨',
      page: 9,
      text: 'إذا كان م عدد كلي، ما باقي قسمة (٥م - ٣) على ٥؟',
      choices: ['٠', '١', '٢', '٣'],
      ans: 2,
      exp: 'بالتعويض عن م بأي عدد كلي أكبر من الصفر (مثل م = ١):\n٥(١) - ٣ = ٢، وباقي قسمة ٢ على ٥ هو ٢.\n(وكذلك م = ٢ تعطي ٧، وباقي قسمة ٧ على ٥ هو ٢).',
    },
    {
      num: '٩',
      page: 10,
      text: 'إذا كان وزن حقيبة بالميزان يقل عن وزنها الحقيقي بمقدار ١٠٪، إذا كان وزن الحقيبة بالميزان ٦٠ كجم، كم وزنها الحقيقي تقريبًا؟',
      choices: ['٦٥', '٦٦', '٦٧', '٦٨'],
      ans: 2,
      exp: 'وزن الميزان يمثل ١٠٠٪ - ١٠٪ = ٩٠٪ من الوزن الحقيقي:\nالوزن الحقيقي = كسر{٦٠ × ١٠٠}{٩٠} = كسر{٢٠٠}{٣} ≈ ٦٦,٦٧ ≈ ٦٧ كجم.',
    },
    {
      num: '١٠',
      page: 11,
      text: 'ما المضلع المنتظم الذي قياس زاويته الداخلية = ١٣٥°؟',
      choices: ['خماسي', 'سداسي', 'سباعي', 'ثماني'],
      ans: 3,
      exp: 'قياس الزاوية الخارجية = ١٨٠° - ١٣٥° = ٤٥°.\nعدد أضلاع المضلع المنتظم = كسر{٣٦٠°}{٤٥°} = ٨ أضلاع (ثماني).',
    },
    {
      num: '١١',
      page: 12,
      text: 'قارن بين:\nالقيمة الأولى: ٢^{٦٠٢}\nالقيمة الثانية: ٣^{٣٠٣}',
      choices: compareChoices,
      ans: 0,
      exp: 'بقسمة الأسس على ٣٠٠ للمقارنة التقريبية:\n• القيمة الأولى تصبح ٢^{٢} = ٤.\n• القيمة الثانية تصبح ٣^{١} = ٣.\n(كما أن ٢^{٦٠٢} = ٤ × ٤^{٣٠٠} وهي أكبر بكثير من ٣^{٣٠٣} = ٢٧ × ٣^{٣٠٠})، إذن القيمة الأولى أكبر.',
    },
    {
      num: '١٢',
      page: 13,
      text: 'أوجد قيمة: ٧٧ - ٧ × ٧٧ (١١ ÷ ٧٧)؟',
      choices: ['٠', '٧', '١١', '٧٧'],
      ans: 0,
      exp: '٧٧ - ٧ × ٧٧ × كسر{١١}{٧٧} = ٧٧ - (٧ × ١١) = ٧٧ - ٧٧ = ٠.',
    },
    {
      num: '١٣',
      page: 14,
      text: 'إذا كانت قيمة فاتورة الكهرباء في اليوم الواحد تساوي ٧,٥ ريال، فقارن بين:\nالقيمة الأولى: ١٨٠\nالقيمة الثانية: الفاتورة خلال ٢٢ يوم',
      choices: compareChoices,
      ans: 0,
      exp: '• القيمة الأولى = ١٨٠.\n• القيمة الثانية = ٢٢ × ٧,٥ = ١٦٥.\nوبما أن ١٨٠ > ١٦٥، فإن القيمة الأولى أكبر.',
    },
    {
      num: '١٤',
      page: 15,
      text: 'قارن بين:\nالقيمة الأولى: مساحة المثلث (١)\nالقيمة الثانية: مساحة المثلث (٢) + مساحة المثلث (٣)',
      fig: fig14,
      figType: 'geometry',
      choices: compareChoices,
      ans: 3,
      exp: 'الرسم ليس على القياس ولا تتوفر أطوال أضلاع أو علاقات كافية بين ارتفاع المثلث (١) وارتفاع المستطيل لتحديد المساحات، إذن المعطيات غير كافية.',
    },
    {
      num: '١٥',
      page: 16,
      text: 'محمد وأحمد وسعد الفرق بين أعمارهم ٢ سنة على الترتيب، إذا كان عُمر أحمد = ١٠ سنوات، ما مجموع أعمارهم؟',
      choices: ['١٨', '٢٠', '٢٨', '٣٠'],
      ans: 3,
      exp: 'بما أن الفرق سنتان على الترتيب وعمر أحمد = ١٠ سنوات:\nيكون عمر محمد = ٨ سنوات، وعمر سعد = ١٢ سنة.\nمجموع أعمارهم = ٨ + ١٠ + ١٢ = ٣٠ سنة.',
    },
    {
      num: '١٦',
      page: 17,
      text: 'أوجد قيمة س؟',
      fig: fig16,
      figType: 'geometry',
      choices: ['٢٠', '٣٠', '٤٠', '٥٠'],
      ans: 2,
      exp: 'مجموع زوايا المثلث = ١٨٠°:\nس + س + ١٠٠ = ١٨٠ => ٢س = ٨٠ => س = ٤٠°.',
    },
    {
      num: '١٧',
      page: 18,
      text: 'احسب متوسط غير السعوديين؟',
      fig: fig17,
      figType: 'graph',
      choices: ['٣٥', '٥٠', '٧٠', '٧٥'],
      ans: 1,
      exp: 'قيم غير السعوديين (الأعمدة البرتقالية) هي ٧٥، ٥٠، ٢٥:\nالمتوسط = كسر{٧٥ + ٥٠ + ٢٥}{٣} = كسر{١٥٠}{٣} = ٥٠.',
    },
    {
      num: '١٨',
      page: 19,
      text: 'أوجد قيمة كسر{٩٩٩^{٢}}{٣^{٤}}',
      choices: ['١١١', '(١١١)^{٢}', '(١١١)^{٣}', '(١١١)^{٤}'],
      ans: 1,
      exp: 'بما أن ٣^{٤} = ٩ × ٩:\nكسر{٩٩٩ × ٩٩٩}{٩ × ٩} = ١١١ × ١١١ = (١١١)^{٢}.',
    },
    {
      num: '١٩',
      page: 20,
      text: 'هناك ٥ رجال و ٤ أطفال يشترون تذاكر وسعر تذكرة الرجل ضعف سعر تذكرة الطفل وإجمالي ما دفعوه ٥٠٠ ريال، قارن بين:\nالقيمة الأولى: سعر تذكرة الطفل\nالقيمة الثانية: ٦٠ ريال',
      choices: compareChoices,
      ans: 1,
      exp: 'نفرض سعر تذكرة الطفل = س، فيكون سعر تذكرة الرجل = ٢س.\n٥(٢س) + ٤س = ٥٠٠ => ١٤س = ٥٠٠ => س = كسر{٥٠٠}{١٤} ≈ ٣٥,٧ ريال.\nبما أن ٣٥,٧ < ٦٠، فإن القيمة الثانية أكبر.',
    },
    {
      num: '٢٠',
      page: 21,
      text: 'يمثل الشكل المقابل عدد الطلاب بحسب حروف أسمائهم، وكل شكل = ٥ طلاب فما عدد الطلاب الكلي؟',
      fig: fig20,
      figType: 'table',
      choices: ['٧', '١٤', '٣٥', '٥٠'],
      ans: 2,
      exp: 'عدد الأشكال في الجدول = ٤ + ٢ + ١ = ٧ أشكال.\nعدد الطلاب الكلي = ٧ × ٥ = ٣٥ طالباً.',
    },
    {
      num: '٢١',
      page: 22,
      text: '١٢ □ ١٠٠ = ١٢٠٠',
      choices: ['+', '-', '×', '÷'],
      ans: 2,
      exp: 'العملية الصحيحة هي الضرب: ١٢ × ١٠٠ = ١٢٠٠.',
    },
    {
      num: '٢٢',
      page: 23,
      text: 'من الطالب الذي يمثل ربع الدائرة؟',
      fig: fig22,
      figType: 'graph',
      choices: ['جاسم', 'علي', 'أحمد', 'نواف'],
      ans: 0,
      exp: 'زاوية قطاع جاسم تساوي ٩٠° (زاوية قائمة)، وهو ما يمثل ربع الدائرة.',
    },
    {
      num: '٢٣',
      page: 24,
      text: 'إذا كان متوسط الأعداد (١١، ٧، ٥، س) يساوي ٦، أوجد قيمة س؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 0,
      exp: 'مجموع الأعداد = المتوسط × عددهم = ٦ × ٤ = ٢٤.\n١١ + ٧ + ٥ + س = ٢٤ => ٢٣ + س = ٢٤ => س = ١.',
    },
    {
      num: '٢٤',
      page: 25,
      text: 'ما أعلى الخضروات مبيعًا؟',
      fig: fig24,
      figType: 'graph',
      choices: ['طماطم', 'جزر', 'بطاطس', 'خيار'],
      ans: 0,
      exp: 'من القطاعات الدائرية، أكبر قطاع في الدائرة يخص الطماطم.',
    },
    {
      num: '٢٥',
      page: 26,
      text: 'ما أقل الخضروات مبيعًا؟',
      fig: fig24,
      figType: 'graph',
      choices: ['طماطم', 'جزر', 'بطاطس', 'خيار'],
      ans: 1,
      exp: 'من القطاعات الدائرية، أصغر قطاع في الدائرة يخص الجزر.',
    },
    {
      num: '٢٦',
      page: 27,
      text: 'إذا كان س = ١٠، أوجد قيمة ٦س؟',
      choices: ['٦', '١٦', '٦٠', '١٠٦'],
      ans: 2,
      exp: '٦س = ٦ × ١٠ = ٦٠.',
    },
    {
      num: '٢٧',
      page: 28,
      text: 'اشترى أحمد ثلاجة ومكيف بمبلغ ١٠٠٠ ريال، واشترى خالد ثلاجة وغسالة بمبلغ ٩٥٠ ريال، قارن بين:\nالقيمة الأولى: ثمن المكيف\nالقيمة الثانية: ثمن الغسالة',
      choices: compareChoices,
      ans: 0,
      exp: 'بطرح المعادلتين:\n(ثلاجة + مكيف) - (ثلاجة + غسالة) = ١٠٠٠ - ٩٥٠ = ٥٠.\nإذن ثمن المكيف يزيد عن ثمن الغسالة بمقدار ٥٠ ريالاً، فالقيمة الأولى أكبر.',
    },
    {
      num: '٢٨',
      page: 29,
      text: 'اشترى كلًا من أحمد وماجد جوالين من نفس النوع خصم لأحمد ٣٠٪ لكل جوال من الجوالين وخصم لماجد ٦٠٪ على أحد الجوالين، والثاني بسعره الأصلي، قارن بين:\nالقيمة الأولى: ما دفعه أحمد\nالقيمة الثانية: ما دفعه ماجد',
      choices: compareChoices,
      ans: 2,
      exp: 'نفرض أن سعر الجوال الأصلي = ١٠٠ ريال:\n• دفع أحمد = ٧٠ + ٧٠ = ١٤٠ ريالاً.\n• دفع ماجد = ٤٠ + ١٠٠ = ١٤٠ ريالاً.\nإذن القيمتان متساويتان.',
    },
    {
      num: '٢٩',
      page: 30,
      text: 'أوجد قيمة (٥ × ٣ + ٥ + ٢) + ٢',
      choices: ['٢٢', '٢٣', '٢٤', '٢٥'],
      ans: 2,
      exp: 'نحسب الضرب أولاً داخل القوس:\n(١٥ + ٥ + ٢) + ٢ = ٢٢ + ٢ = ٢٤.',
    },
    {
      num: '٣٠',
      page: 31,
      text: 'الجدول المجاور يبين مبيعات السيارات في أحد المعارض، ما نسبة السيارات الأمريكية للكل؟',
      fig: fig30,
      figType: 'table',
      choices: ['٧ : ٤٠', '١١ : ٢٠', '٨ : ٤٠', '٣ : ٤٠'],
      ans: 1,
      exp: 'من الجدول:\n• مجموع السيارات الأمريكية = ٢٢.\n• المجموع الكلي للسيارات = ٤٠.\nالنسبة = ٢٢ : ٤٠ = ١١ : ٢٠ (بالقسمة على ٢).',
    },
    {
      num: '٣١',
      page: 32,
      text: 'كسر{١٠^{٢} × ٠,٠١}{١ + كسر{١}{٣}}',
      choices: ['كسر{٣}{٤}', 'كسر{٤}{٣}', 'كسر{٤٠}{٣}', 'كسر{٣}{٤٠}'],
      ans: 0,
      exp: '• البسط = ١٠٠ × ٠,٠١ = ١.\n• المقام = ١ + كسر{١}{٣} = كسر{٤}{٣}.\nالناتج = كسر{١}{كسر{٤}{٣}} = كسر{٣}{٤}.',
    },
    {
      num: '٣٢',
      page: 33,
      text: 'رجل لديه ٦٠٠٠ ريال، ونسبة الزكاة ٢,٥٪، ما مقدار الزكاة التي سيدفعها؟',
      choices: ['١٠٠', '١٥٠', '٣٠٠', '٦٠٠'],
      ans: 1,
      exp: 'مقدار الزكاة = ٦٠٠٠ × كسر{٢,٥}{١٠٠} = ٦٠ × ٢,٥ = ١٥٠ ريالاً.\n(أو بقسمة المبلغ على ٤٠: ٦٠٠٠ ÷ ٤٠ = ١٥٠).',
    },
    {
      num: '٣٣',
      page: 34,
      text: 'إذا كان س = (٥ + ٦) × ٤، ص = ٥ (٧ + ٨)، قارن بين:\nالقيمة الأولى: س\nالقيمة الثانية: ص',
      choices: compareChoices,
      ans: 1,
      exp: '• س = ١١ × ٤ = ٤٤.\n• ص = ٥ × ١٥ = ٧٥.\nبما أن ٧٥ > ٤٤، فإن القيمة الثانية أكبر.',
    },
    {
      num: '٣٤',
      page: 35,
      text: 'إذا كان وزن قطعة الفضة = ١ جرام، وزن قطعة الذهب = ٤ جرام تم عمل سبيكة من قطع الذهب والفضة وزنها = ٤٠ جرام، كم عدد قطع الفضة بالسبيكة؟',
      choices: ['١٠', '١١', '١٢', '١٣'],
      ans: 2,
      exp: 'بالتجريب في الخيارات (يجب أن يكون المتبقي للذهب يقبل القسمة على ٤):\nعند ١٢ قطعة فضة (١٢ جم) يتبقى ٤٠ - ١٢ = ٢٨ جم للذهب، و٢٨ ÷ ٤ = ٧ قطع ذهب (عدد صحيح)، فيكون عدد قطع الفضة = ١٢.',
    },
    {
      num: '٣٥',
      page: 36,
      text: 'ما اليوم الذي فيه عدد الزائرين = ٤٠؟',
      fig: fig35,
      figType: 'graph',
      choices: ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء'],
      ans: 3,
      exp: 'من الرسم البياني، العمود الذي يرتفع إلى القيمة ٤٠ يقابل يوم الثلاثاء.',
    },
    {
      num: '٣٦',
      page: 37,
      text: 'قارن بين:\nالقيمة الأولى: ٣ × ٤ + ٢\nالقيمة الثانية: ٣ + ٤ × ٢',
      choices: compareChoices,
      ans: 0,
      exp: 'نُجري الضرب قبل الجمع:\n• القيمة الأولى = ١٢ + ٢ = ١٤.\n• القيمة الثانية = ٣ + ٨ = ١١.\nإذن القيمة الأولى أكبر.',
    },
    {
      num: '٣٧',
      page: 38,
      text: 'قارن بين:\nالقيمة الأولى: قياس الزاوية القائمة\nالقيمة الثانية: رُبع مجموع زوايا الرباعي الداخلية',
      choices: compareChoices,
      ans: 2,
      exp: '• قياس الزاوية القائمة = ٩٠°.\n• مجموع زوايا الشكل الرباعي الداخلية = ٣٦٠°، وربعه = كسر{٣٦٠°}{٤} = ٩٠°.\nإذن القيمتان متساويتان.',
    },
    {
      num: '٣٨',
      page: 39,
      text: 'ما العدد الذي ثلثه يساوي كسر{٢}{٣} ؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 1,
      exp: 'نفرض العدد س:\nكسر{١}{٣} س = كسر{٢}{٣} => س = كسر{٢}{٣} × ٣ = ٢.',
    },
    {
      num: '٣٩',
      page: 40,
      text: 'إذا كان ص^{-٢} = (-ص)^{٣}، ما قيمة ص؟',
      choices: ['-١', '١', '-٢', '-٣'],
      ans: 0,
      exp: 'كسر{١}{ص^{٢}} = -ص^{٣} => بالضرب التبادلي: ص^{٥} = -١ => ص = -١.',
    },
    {
      num: '٤٠',
      page: 41,
      text: 'حديقة مزروعة خضروات ثلثها طماطم وربعها قرع والباقي ٢٠ م^{٢}، أوجد مساحة الحديقة؟',
      choices: ['٤٠', '٤٨', '٦٠', '٦٤'],
      ans: 1,
      exp: '• مجموع المزروع طماطم وقرع = كسر{١}{٣} + كسر{١}{٤} = كسر{٤ + ٣}{١٢} = كسر{٧}{١٢}.\n• الباقي = ١ - كسر{٧}{١٢} = كسر{٥}{١٢} من الحديقة ويعادل ٢٠ م^{٢}.\n• المساحة الكلية = ٢٠ × كسر{١٢}{٥} = ٤ × ١٢ = ٤٨ م^{٢}.',
    },
    {
      num: '٤١',
      page: 42,
      text: 'أي مما يلي يساوي ٢١٢١؟',
      choices: [
        '٢ + ١٠ + ١٠٠ + ٢٠٠٠',
        '١ + ٢٠ + ١٠٠ + ٢٠٠٠',
        '١ + ٢٠٠ + ١٠٠٠ + ٢٠٠٠٠',
        '١ + ٢ + ١٠٠ + ٢٠٠٠',
      ],
      ans: 1,
      exp: 'بتحليل العدد ٢١٢١ إلى منازله:\n١ (آحاد) + ٢٠ (عشرات) + ١٠٠ (مئات) + ٢٠٠٠ (ألوف) = ٢١٢١.',
    },
    {
      num: '٤٢',
      page: 43,
      text: 'الدوائر متطابقة ومحيط الدائرة الواحدة = ٣٦ ط، أوجد محيط الجزء المظلل؟',
      fig: fig42,
      figType: 'geometry',
      choices: ['٦ ط', '١٢ ط', '٩ ط', '٣٦ ط'],
      ans: 3,
      exp: 'يتكون محيط الجزء المظلل من ٤ أقواس متطابقة، كل قوس يمثل ربع محيط دائرة (زاويته المركزية ٩٠°)، فيكون مجموع الأقواس الأربعة يساوي محيط دائرة واحدة كاملة = ٣٦ ط.',
    },
    {
      num: '٤٣',
      page: 44,
      text: 'أوجد قيمة [ جذر{٢}^{جذر{٢}} ]^{جذر{٢}}',
      choices: ['١', '٢', '٣', '٤'],
      ans: 1,
      exp: 'نضرب الأسين الداخلي والخارجي:\nجذر{٢} × جذر{٢} = ٢، فيصبح المقدار: (جذر{٢})^{٢} = ٢.',
    },
    {
      num: '٤٤',
      page: 45,
      text: 'بكم طريقة يمكن الذهاب من أ إلى هـ؟',
      fig: fig44,
      figType: 'graph',
      choices: ['٢٧', '٩', '٦', '٣'],
      ans: 2,
      exp: '• من أ إلى ب (٣ طرق) ثم من ب إلى هـ (طريقة واحدة) = ٣ × ١ = ٣ طرق.\n• من أ إلى ج (طريقة) ثم من ج إلى هـ (طريقة) = ١ × ١ = ١ طريقة.\n• من أ إلى د (طريقة) ثم من د إلى هـ (طريقتان) = ١ × ٢ = ٢ طريقة.\nالمجموع = ٣ + ١ + ٢ = ٦ طرق.',
    },
    {
      num: '٤٥',
      page: 46,
      text: 'أوجد مساحة الجزء المظلل؟',
      fig: fig45,
      figType: 'geometry',
      choices: ['٨ - ٢ ط', '٨ - ط', '١٢ - ط', '١٢ - ٢ ط'],
      ans: 2,
      exp: '• عرض المستطيل = ٢، وهو قطر نصفي الدائرتين، فيكون نصف القطر نق = ١.\n• طول المستطيل = ١ + ٤ + ١ = ٦.\n• مساحة المظلل = مساحة المستطيل - مساحة دائرة كاملة = (٦ × ٢) - ط × (١)^{٢} = ١٢ - ط.',
    },
    {
      num: '٤٦',
      page: 47,
      text: 'مشي أحمد ٤ كم إلى الشمال، ثم ٣ كم إلى الغرب، ثم ٨ كم إلى الجنوب، ما أقصر مسافة بين نقطة البداية ونقطة النهاية؟',
      choices: ['٥', '٦', '٨', '١٠'],
      ans: 0,
      exp: 'المحصلة الرأسية = ٨ كم جنوباً - ٤ كم شمالاً = ٤ كم جنوباً، والمحصلة الأفقية = ٣ كم غرباً.\nمن مثلث فيثاغورس المشهور (٣، ٤، ٥)، أقصر مسافة = جذر{٣^{٢} + ٤^{٢}} = ٥ كم.',
    },
    {
      num: '٤٧',
      page: 48,
      text: 'إذا كان س < ص، قارن بين:\nالقيمة الأولى: (-١)^{س}\nالقيمة الثانية: (-١)^{ص}',
      choices: compareChoices,
      ans: 3,
      exp: 'لم يُحدد ما إذا كان س و ص عددين زوجيين أم فرديين:\n• إذا كان س = ٢ و ص = ٣ فإن (-١)^{٢} = ١ > (-١)^{٣} = -١.\n• إذا كان س = ٣ و ص = ٤ فإن (-١)^{٣} = -١ < (-١)^{٤} = ١.\nإذن المعطيات غير كافية.',
    },
    {
      num: '٤٨',
      page: 49,
      text: 'طول الضلع س يقع بين .....، .....',
      fig: fig48,
      figType: 'geometry',
      choices: ['٥، ٦', '٦، ٧', '٧، ٨', '٨، ٩'],
      ans: 2,
      exp: 'بتطبيق نظرية فيثاغورس:\nس = جذر{(٢ جذر{١٥})^{٢} - (جذر{١٠})^{٢}} = جذر{٤ × ١٥ - ١٠} = جذر{٦٠ - ١٠} = جذر{٥٠}.\nوبما أن جذر{٤٩} < جذر{٥٠} < جذر{٦٤}، فإن س يقع بين ٧ و ٨.',
    },
  ];

  return raw.map((item, idx) => ({
    id: `g33-q${idx + 1}`,
    pageNumber: item.page,
    questionNumber: item.num,
    questionText: item.text,
    hasFigure: Boolean(item.fig),
    figureType: item.figType ?? 'none',
    figureDataUrl: item.fig,
    choices: item.choices,
    correctChoiceIndex: item.ans,
    points: 1,
    detailedExplanation: item.exp,
    verificationStatus: 'verified',
    verificationNotes: 'تم التحقق والمطابقة مع ملف المجموعة (٣٣) - من (١٥٣٧ – ١٥٨٤)',
  }));
}
