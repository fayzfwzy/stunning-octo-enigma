import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q1 (Page 2): Two congruent circles passing through each other's center, shaded orange lens with horizontal center chord
const Q1_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="235" viewBox="0 0 320 235">
  <rect width="320" height="235" fill="#ffffff"/>
  <defs>
    <clipPath id="g31-q1-left">
      <circle cx="126" cy="106" r="68"/>
    </clipPath>
  </defs>
  <!-- Shaded orange lens (intersection of two congruent circles with d = r = 68) -->
  <circle cx="194" cy="106" r="68" fill="#F59E0B" clip-path="url(#g31-q1-left)"/>
  <!-- Circle outlines -->
  <circle cx="126" cy="106" r="68" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <circle cx="194" cy="106" r="68" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Horizontal line segment connecting the two centers (which lie on opposite circumferences) -->
  <line x1="126" y1="106" x2="194" y2="106" stroke="#0F172A" stroke-width="2"/>
  <circle cx="126" cy="106" r="3.2" fill="#0F172A"/>
  <circle cx="194" cy="106" r="3.2" fill="#0F172A"/>
  <text x="160" y="210" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">الرسم ليس على القياس</text>
</svg>`;

// Q2 (Page 3): Two congruent intersecting circles with arbitrary centers outside the shaded lens
const Q2_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="235" viewBox="0 0 320 235">
  <rect width="320" height="235" fill="#ffffff"/>
  <defs>
    <clipPath id="g31-q2-left">
      <circle cx="114" cy="106" r="68"/>
    </clipPath>
  </defs>
  <circle cx="206" cy="106" r="68" fill="#F59E0B" clip-path="url(#g31-q2-left)"/>
  <circle cx="114" cy="106" r="68" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <circle cx="206" cy="106" r="68" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <circle cx="114" cy="106" r="3.2" fill="#0F172A"/>
  <circle cx="206" cy="106" r="3.2" fill="#0F172A"/>
  <text x="160" y="210" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">الرسم ليس على القياس</text>
</svg>`;

// Q3 (Page 4): 3 side-by-side squares with diagonals + left wing + right wing + top triangle
const Q3_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="190" viewBox="0 0 400 190">
  <rect width="400" height="190" fill="#ffffff"/>
  <g stroke="#0F172A" stroke-width="2.2" fill="none" stroke-linejoin="round" stroke-linecap="round">
    <!-- Main horizontal base and top line -->
    <line x1="40" y1="150" x2="360" y2="150"/>
    <line x1="104" y1="86" x2="296" y2="86"/>
    <!-- Vertical dividers of 3 squares (64x64 each) -->
    <line x1="104" y1="86" x2="104" y2="150"/>
    <line x1="168" y1="86" x2="168" y2="150"/>
    <line x1="232" y1="86" x2="232" y2="150"/>
    <line x1="296" y1="86" x2="296" y2="150"/>
    <!-- X-diagonals in the 3 squares -->
    <line x1="104" y1="86" x2="168" y2="150"/>
    <line x1="168" y1="86" x2="104" y2="150"/>
    <line x1="168" y1="86" x2="232" y2="150"/>
    <line x1="232" y1="86" x2="168" y2="150"/>
    <line x1="232" y1="86" x2="296" y2="150"/>
    <line x1="296" y1="86" x2="232" y2="150"/>
    <!-- Left and right wing triangles -->
    <line x1="40" y1="150" x2="104" y2="86"/>
    <line x1="296" y1="86" x2="360" y2="150"/>
    <!-- Top triangle above middle square (collinear with inner diagonals) -->
    <line x1="168" y1="86" x2="200" y2="54"/>
    <line x1="232" y1="86" x2="200" y2="54"/>
  </g>
</svg>`;

// Q5 (Page 6): Rectangle with inscribed triangle and exterior angles س، ص، ع، ل
const Q5_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="210" viewBox="0 0 320 210">
  <rect width="320" height="210" fill="#ffffff"/>
  <rect x="40" y="42" width="240" height="126" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Triangle apex on top edge (160, 42), base on bottom edge (98, 168) to (222, 168) -->
  <line x1="160" y1="42" x2="98" y2="168" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="160" y1="42" x2="222" y2="168" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Angle arcs -->
  <path d="M 134 42 A 26 26 0 0 0 148 65" fill="none" stroke="#0F172A" stroke-width="1.5"/>
  <path d="M 186 42 A 26 26 0 0 1 172 65" fill="none" stroke="#0F172A" stroke-width="1.5"/>
  <path d="M 72 168 A 26 26 0 0 1 86 145" fill="none" stroke="#0F172A" stroke-width="1.5"/>
  <path d="M 248 168 A 26 26 0 0 0 234 145" fill="none" stroke="#0F172A" stroke-width="1.5"/>
  <!-- Labels -->
  <g font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="128" y="68">ل</text>
    <text x="192" y="68">س</text>
    <text x="72" y="156">ص</text>
    <text x="246" y="156">ع</text>
  </g>
</svg>`;

// Q6 (Page 7): Vertical bar chart (الأول: ١٠٠، الثاني: ١٢٥، الثالث: ٧٥، الرابع: ١٢٥، الخامس: ١٥٠)
const Q6_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <rect x="12" y="12" width="356" height="226" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Gridlines: y=44 (200), 82 (150), 120 (100), 158 (50), 196 (0) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="60" y1="44" x2="348" y2="44"/>
    <line x1="60" y1="82" x2="348" y2="82"/>
    <line x1="60" y1="120" x2="348" y2="120"/>
    <line x1="60" y1="158" x2="348" y2="158"/>
  </g>
  <line x1="60" y1="196" x2="348" y2="196" stroke="#94A3B8" stroke-width="1.5"/>
  <!-- Y-axis ticks -->
  <g font-family="Cairo, Arial" font-size="13" fill="#334155" text-anchor="end">
    <text x="50" y="48">٢٠٠</text>
    <text x="50" y="86">١٥٠</text>
    <text x="50" y="124">١٠٠</text>
    <text x="50" y="162">٥٠</text>
    <text x="50" y="200">٠</text>
  </g>
  <!-- 5 Bars (scale: 152px / 200 = 0.76 px per unit) -->
  <g fill="#3B72C4">
    <!-- الأول: 100 -> h=76, y=120 -->
    <rect x="78" y="120" width="22" height="76"/>
    <!-- الثاني: 125 -> h=95, y=101 -->
    <rect x="136" y="101" width="22" height="95"/>
    <!-- الثالث: 75 -> h=57, y=139 -->
    <rect x="194" y="139" width="22" height="57"/>
    <!-- الرابع: 125 -> h=95, y=101 -->
    <rect x="252" y="101" width="22" height="95"/>
    <!-- الخامس: 150 -> h=114, y=82 -->
    <rect x="310" y="82" width="22" height="114"/>
  </g>
  <!-- X-axis labels -->
  <g font-family="Cairo, Arial" font-size="13" fill="#334155" text-anchor="middle">
    <text x="89" y="220">الأول</text>
    <text x="147" y="220">الثاني</text>
    <text x="205" y="220">الثالث</text>
    <text x="263" y="220">الرابع</text>
    <text x="321" y="220">الخامس</text>
  </g>
</svg>`;

// Q8 (Page 9): Rectangle 10x12 with missing 4x4 top-right corner, orange region above diagonal
const Q8_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="260" viewBox="0 0 300 260">
  <rect width="300" height="260" fill="#ffffff"/>
  <!-- Rectangle 10x12 at scale 14px/unit: x=85..225 (w=140), y=44..212 (h=168) -->
  <!-- Cutout 4x4 at top-right: x=169..225 (w=56), y=44..100 (h=56) -->
  <!-- Shaded upper-right polygon -->
  <polygon points="85,44 169,44 169,100 225,100 225,212" fill="#F59E0B" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Unshaded lower-left triangle -->
  <polygon points="85,44 85,212 225,212" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Equal tick marks on cutout inner edges -->
  <line x1="162" y1="72" x2="176" y2="72" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="197" y1="93" x2="197" y2="107" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Dimension labels -->
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A">
    <text x="127" y="32" text-anchor="middle">٦</text>
    <text x="68" y="134" text-anchor="end">١٢</text>
    <text x="155" y="238" text-anchor="middle">١٠</text>
  </g>
</svg>`;

// Q12 (Page 13): Straight line with central 90° orange square, right angle ٤ س, left angle ٥ ص
const Q12_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="175" viewBox="0 0 320 175">
  <rect width="320" height="175" fill="#ffffff"/>
  <line x1="40" y1="142" x2="280" y2="142" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="160" y1="142" x2="78" y2="60" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="160" y1="142" x2="242" y2="60" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Central orange right-angle square rotated 45 deg -->
  <polygon points="160,142 175,127 160,112 145,127" fill="#F59E0B" stroke="#0F172A" stroke-width="2"/>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A">
    <text x="208" y="132" text-anchor="middle">٤ س</text>
    <text x="112" y="132" text-anchor="middle">٥ ص</text>
  </g>
</svg>`;

// Q13 (Page 14): Table of graduates (العام، رجال، نساء) from ٢٠٠٠ to ٢٠٠٣
const Q13_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="185" viewBox="0 0 360 185">
  <rect width="360" height="185" fill="#ffffff"/>
  <!-- Header -->
  <rect x="20" y="12" width="320" height="34" fill="#3B6EA8"/>
  <!-- Rows -->
  <rect x="20" y="46" width="320" height="32" fill="#DCE6F2"/>
  <rect x="20" y="78" width="320" height="32" fill="#FFFFFF"/>
  <rect x="20" y="110" width="320" height="32" fill="#DCE6F2"/>
  <rect x="20" y="142" width="320" height="32" fill="#FFFFFF"/>
  <!-- Borders -->
  <g stroke="#CBD5E1" stroke-width="1.2" fill="none">
    <rect x="20" y="12" width="320" height="162"/>
    <line x1="126" y1="12" x2="126" y2="174"/>
    <line x1="234" y1="12" x2="234" y2="174"/>
    <line x1="20" y1="46" x2="340" y2="46"/>
    <line x1="20" y1="78" x2="340" y2="78"/>
    <line x1="20" y1="110" x2="340" y2="110"/>
    <line x1="20" y1="142" x2="340" y2="142"/>
  </g>
  <!-- Header text -->
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#ffffff" text-anchor="middle">
    <text x="287" y="34">العام</text>
    <text x="180" y="34">رجال</text>
    <text x="73" y="34">نساء</text>
  </g>
  <!-- Data text -->
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="287" y="67">٢٠٠٠</text><text x="180" y="67">٢٤</text><text x="73" y="67">٢٢</text>
    <text x="287" y="99">٢٠٠١</text><text x="180" y="99">٢١</text><text x="73" y="99">٢٠</text>
    <text x="287" y="131">٢٠٠٢</text><text x="180" y="131">٢٣</text><text x="73" y="131">٢٢</text>
    <text x="287" y="163">٢٠٠٣</text><text x="180" y="163">٢٢</text><text x="73" y="163">٢٥</text>
  </g>
</svg>`;

// Q14 (Page 15): Parallelogram with white center rectangle (height 5, bottom 8) & 2 orange triangles (top span 10)
const Q14_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="215" viewBox="0 0 360 215">
  <rect width="360" height="215" fill="#ffffff"/>
  <!-- Left orange triangle: (64,148), (124,68), (124,148) -->
  <polygon points="64,148 124,68 124,148" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- White middle rectangle: x=124..228, y=68..148 -->
  <rect x="124" y="68" width="104" height="80" fill="#ffffff" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Right orange triangle: (228,68), (288,68), (228,148) -->
  <polygon points="228,68 288,68 228,148" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- Right angle squares -->
  <rect x="110" y="134" width="14" height="14" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <rect x="214" y="68" width="14" height="14" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Parallel arrows -->
  <polygon points="168,62 155,68 168,74" fill="#0F172A"/>
  <polygon points="168,142 155,148 168,154" fill="#0F172A"/>
  <polygon points="90,104 100,100 97,112" fill="#0F172A"/>
  <polygon points="256,104 266,100 263,112" fill="#0F172A"/>
  <!-- Top dimension bar (124..288 = ١٠ سم) -->
  <g stroke="#0F172A" stroke-width="1.6">
    <line x1="124" y1="42" x2="288" y2="42"/>
    <line x1="124" y1="35" x2="124" y2="49"/>
    <line x1="288" y1="35" x2="288" y2="49"/>
    <!-- Bottom dimension bar (124..228 = ٨ سم) -->
    <line x1="124" y1="172" x2="228" y2="172"/>
    <line x1="124" y1="165" x2="124" y2="179"/>
    <line x1="228" y1="165" x2="228" y2="179"/>
  </g>
  <rect x="180" y="28" width="52" height="24" fill="#ffffff"/>
  <rect x="150" y="160" width="52" height="24" fill="#ffffff"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="206" y="47">١٠ سم</text>
    <text x="176" y="177">٨ سم</text>
    <text x="204" y="114">٥ سم</text>
  </g>
</svg>`;

// Q18 (Page 19): Two parallel horizontal lines with inscribed right triangle, ٤٥° exterior top-right, س exterior bottom-left
const Q18_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="190" viewBox="0 0 340 190">
  <rect width="340" height="190" fill="#ffffff"/>
  <!-- Parallel horizontal lines -->
  <line x1="42" y1="52" x2="298" y2="52" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="42" y1="146" x2="298" y2="146" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Parallel arrows pointing right -->
  <polygon points="82,46 95,52 82,58" fill="#0F172A"/>
  <polygon points="185,140 198,146 185,152" fill="#0F172A"/>
  <!-- Triangle legs from (172, 52) to (92, 146) and (252, 146) -->
  <line x1="172" y1="52" x2="92" y2="146" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="172" y1="52" x2="252" y2="146" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Orange right-angle square inside top apex -->
  <polygon points="172,52 184,66 172,80 160,66" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Labels -->
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="206" y="74">٤٥</text>
    <text x="80" y="138">س</text>
  </g>
</svg>`;

// Q19 (Page 20): Pie chart (٢٥٪ top-left, مانجو top-right, برتقال bottom half)
const Q19_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="230" viewBox="0 0 260 230">
  <rect width="260" height="230" fill="#ffffff"/>
  <circle cx="130" cy="115" r="82" fill="#ffffff" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="48" y1="115" x2="212" y2="115" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="130" y1="33" x2="130" y2="115" stroke="#0F172A" stroke-width="2.2"/>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="98" y="88">٢٥٪</text>
    <text x="165" y="88">مانجو</text>
    <text x="130" y="160">برتقال</text>
  </g>
</svg>`;

// Q24 (Page 25): Circle with central obtuse angle subtending arc م ن
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="225" viewBox="0 0 260 225">
  <rect width="260" height="225" fill="#ffffff"/>
  <circle cx="136" cy="118" r="68" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Two rays from center (136, 118): one up-right (~58 deg), one slightly up-left (~174 deg) -->
  <line x1="136" y1="118" x2="188" y2="28" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="136" y1="118" x2="34" y2="108" stroke="#0F172A" stroke-width="2.4"/>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="192" y="54">م</text>
    <text x="50" y="128">ن</text>
  </g>
</svg>`;

// Q30 (Page 31): Pie chart with 10% sector labeled مشاهدة التلفاز
const Q30_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="230" viewBox="0 0 260 230">
  <rect width="260" height="230" fill="#ffffff"/>
  <circle cx="130" cy="115" r="82" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- 36 deg sector in upper right: from -68 deg to -32 deg -->
  <line x1="130" y1="115" x2="160.7" y2="39.0" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="130" y1="115" x2="199.5" y2="71.5" stroke="#0F172A" stroke-width="2.2"/>
  <text x="177" y="71" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠٪</text>
  <text x="155" y="75" font-family="Cairo, Arial" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle" transform="rotate(-62 155 75)">مشاهدة التلفاز</text>
</svg>`;

// Q31 (Page 32): Bar chart for 4 companies (شركة ١: ٢، شركة ٢: ٣، شركة ٣: ٥، شركة ٤: ٩)
const Q31_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="250" viewBox="0 0 360 250">
  <rect width="360" height="250" fill="#ffffff"/>
  <rect x="12" y="12" width="336" height="226" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Gridlines: y=44 (10), 74 (8), 104 (6), 134 (4), 164 (2), 194 (0) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="50" y1="44" x2="328" y2="44"/>
    <line x1="50" y1="74" x2="328" y2="74"/>
    <line x1="50" y1="104" x2="328" y2="104"/>
    <line x1="50" y1="134" x2="328" y2="134"/>
    <line x1="50" y1="164" x2="328" y2="164"/>
  </g>
  <line x1="50" y1="194" x2="328" y2="194" stroke="#94A3B8" stroke-width="1.5"/>
  <!-- Y-axis labels -->
  <g font-family="Cairo, Arial" font-size="13" fill="#334155" text-anchor="end">
    <text x="42" y="48">١٠</text>
    <text x="42" y="78">٨</text>
    <text x="42" y="108">٦</text>
    <text x="42" y="138">٤</text>
    <text x="42" y="168">٢</text>
    <text x="42" y="198">٠</text>
  </g>
  <!-- 4 Bars (scale: 15px per unit) -->
  <g fill="#3B72C4">
    <!-- شركة ١: 2 -> h=30, y=164 -->
    <rect x="74" y="164" width="24" height="30"/>
    <!-- شركة ٢: 3 -> h=45, y=149 -->
    <rect x="142" y="149" width="24" height="45"/>
    <!-- شركة ٣: 5 -> h=75, y=119 -->
    <rect x="210" y="119" width="24" height="75"/>
    <!-- شركة ٤: 9 -> h=135, y=59 -->
    <rect x="278" y="59" width="24" height="135"/>
  </g>
  <!-- Data labels above bars -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="86" y="157">٢</text>
    <text x="154" y="142">٣</text>
    <text x="222" y="112">٥</text>
    <text x="290" y="52">٩</text>
  </g>
  <!-- X-axis labels -->
  <g font-family="Cairo, Arial" font-size="13" fill="#334155" text-anchor="middle">
    <text x="86" y="218">شركة ١</text>
    <text x="154" y="218">شركة ٢</text>
    <text x="222" y="218">شركة ٣</text>
    <text x="290" y="218">شركة ٤</text>
  </g>
</svg>`;

// Q45 (Page 46): Circle with vertical diameter & unshaded right triangle, remaining parts shaded orange
const Q45_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="230" viewBox="0 0 260 230">
  <rect width="260" height="230" fill="#ffffff"/>
  <!-- Full orange circle -->
  <circle cx="130" cy="115" r="84" fill="#F59E0B" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Unshaded triangle in right semicircle: (130,31), (214,115), (130,199) -->
  <polygon points="130,31 214,115 130,199" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Horizontal radius & orange right-angle square at center -->
  <line x1="130" y1="115" x2="214" y2="115" stroke="#0F172A" stroke-width="1.4" stroke-dasharray="4 3"/>
  <rect x="130" y="115" width="14" height="14" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <circle cx="130" cy="115" r="3" fill="#0F172A"/>
</svg>`;

// Q46 & Q47 (Page 47 & 48): Positive & negative vertical bar chart for employee changes (١٤٣٤..١٤٣٩)
const Q46_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="295" viewBox="0 0 400 295">
  <rect width="400" height="295" fill="#ffffff"/>
  <!-- Baseline y=170 (value 0); scale: 1.8px per unit (70 -> y=44, -40 -> y=242) -->
  <!-- Dashed gridlines -->
  <g stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3">
    <line x1="78" y1="44" x2="344" y2="44"/>
    <line x1="78" y1="62" x2="344" y2="62"/>
    <line x1="78" y1="80" x2="344" y2="80"/>
    <line x1="78" y1="98" x2="344" y2="98"/>
    <line x1="78" y1="116" x2="344" y2="116"/>
    <line x1="78" y1="134" x2="344" y2="134"/>
    <line x1="78" y1="152" x2="344" y2="152"/>
    <line x1="78" y1="188" x2="344" y2="188"/>
    <line x1="78" y1="206" x2="344" y2="206"/>
    <line x1="78" y1="224" x2="344" y2="224"/>
    <line x1="78" y1="242" x2="344" y2="242"/>
  </g>
  <!-- Vertical axis with top and bottom arrows -->
  <line x1="78" y1="24" x2="78" y2="266" stroke="#0F172A" stroke-width="2.2"/>
  <polygon points="73,28 78,18 83,28" fill="#0F172A"/>
  <polygon points="73,262 78,272 83,262" fill="#0F172A"/>
  <!-- Horizontal axis with right arrow -->
  <line x1="70" y1="170" x2="352" y2="170" stroke="#0F172A" stroke-width="2.2"/>
  <polygon points="348,165 358,170 348,175" fill="#0F172A"/>
  <!-- Y-axis ticks -->
  <g font-family="Cairo, Arial" font-size="11.5" font-weight="bold" fill="#0F172A" text-anchor="end">
    <text x="70" y="48">٧٠</text>
    <text x="70" y="66">٦٠</text>
    <text x="70" y="84">٥٠</text>
    <text x="70" y="102">٤٠</text>
    <text x="70" y="120">٣٠</text>
    <text x="70" y="138">٢٠</text>
    <text x="70" y="156">١٠</text>
    <text x="70" y="192">-١٠</text>
    <text x="70" y="210">-٢٠</text>
    <text x="70" y="228">-٣٠</text>
    <text x="70" y="246">-٤٠</text>
  </g>
  <!-- Vertical axis title (rotated) -->
  <text x="26" y="155" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle" transform="rotate(-90 26 155)">التغير في عدد الموظفين</text>
  <!-- Horizontal axis title -->
  <text x="364" y="174" font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="start">السنوات</text>
  <!-- Bars: 1434 (-20 -> y=206), 1435 (+70 -> y=44), 1436 (+30 -> y=116), 1437 (-40 -> y=242), 1438 (+50 -> y=80), 1439 (+30 -> y=116) -->
  <g stroke="#B91C1C" stroke-width="3.6" stroke-linecap="butt">
    <line x1="112" y1="170" x2="112" y2="206"/>
    <line x1="156" y1="170" x2="156" y2="44"/>
    <line x1="200" y1="170" x2="200" y2="116"/>
    <line x1="244" y1="170" x2="244" y2="242"/>
    <line x1="288" y1="170" x2="288" y2="80"/>
    <line x1="332" y1="170" x2="332" y2="116"/>
  </g>
  <!-- Year labels near baseline -->
  <g font-family="Cairo, Arial" font-size="11.5" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="112" y="164">١٤٣٤</text>
    <text x="156" y="185">١٤٣٥</text>
    <text x="200" y="185">١٤٣٦</text>
    <text x="244" y="164">١٤٣٧</text>
    <text x="288" y="185">١٤٣٨</text>
    <text x="332" y="185">١٤٣٩</text>
  </g>
</svg>`;

export async function buildGroup31QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    fig1,
    fig2,
    fig3,
    fig5,
    fig6,
    fig8,
    fig12,
    fig13,
    fig14,
    fig18,
    fig19,
    fig24,
    fig30,
    fig31,
    fig45,
    fig46,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q1_SVG),
    svgStringToPngDataUrl(Q2_SVG),
    svgStringToPngDataUrl(Q3_SVG),
    svgStringToPngDataUrl(Q5_SVG),
    svgStringToPngDataUrl(Q6_SVG),
    svgStringToPngDataUrl(Q8_SVG),
    svgStringToPngDataUrl(Q12_SVG),
    svgStringToPngDataUrl(Q13_SVG),
    svgStringToPngDataUrl(Q14_SVG),
    svgStringToPngDataUrl(Q18_SVG),
    svgStringToPngDataUrl(Q19_SVG),
    svgStringToPngDataUrl(Q24_SVG),
    svgStringToPngDataUrl(Q30_SVG),
    svgStringToPngDataUrl(Q31_SVG),
    svgStringToPngDataUrl(Q45_SVG),
    svgStringToPngDataUrl(Q46_SVG),
  ]);

  const raw: Array<{
    num: string;
    page: number;
    text: string;
    fig?: string;
    figType?: 'geometry' | 'graph' | 'table';
    choices: string[];
    ans: number;
    exp: string;
  }> = [
    {
      num: '١',
      page: 2,
      text: 'الدائرتان متطابقتان، قارن بين:\nالقيمة الأولى: محيط المظلل\nالقيمة الثانية: كسر{١}{٢} نق ط',
      fig: fig1,
      figType: 'geometry',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'في الرسم تمر كل دائرة بمركز الدائرة الأخرى (القطعة الأفقية تصل بين المركزين وطولها نق)، فالمثلثان المتكونان متطابقا الأضلاع وزاوية كل منهما ٦٠°.\nبذلك يقابل كل قوس في المنطقة المظللة زاوية مركزية = ١٢٠°.\nمحيط المظلل = ٢ × كسر{١٢٠}{٣٦٠} × ٢ نق ط = كسر{٤}{٣} نق ط.\nوبما أن كسر{٤}{٣} نق ط > كسر{١}{٢} نق ط، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٢',
      page: 3,
      text: 'الدائرتان متطابقتان، قارن بين:\nالقيمة الأولى: محيط المظلل\nالقيمة الثانية: كسر{١}{٢} نق ط',
      fig: fig2,
      figType: 'geometry',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 3,
      exp: 'الرسمان يذكران أن «الرسم ليس على القياس»، ولا توجد معلومة تحدد مقدار التداخل أو البعد بين مركزي الدائرتين بدلالة نصف القطر نق (فقد يكون التداخل كبيراً أو صغيراً جداً).\nإذاً المعطيات غير كافية.',
    },
    {
      num: '٣',
      page: 4,
      text: 'كم عدد المثلثات بالشكل؟',
      fig: fig3,
      figType: 'geometry',
      choices: ['١٥', '٣١', '٣٣', '٣٤'],
      ans: 3,
      exp: 'نعد المثلثات بدقة:\n• كل مربع مقسوم بقطريه يحتوي على ٨ مثلثات (٤ صغيرة + ٤ مزدوجة): ٣ × ٨ = ٢٤ مثلثاً.\n• ٣ مثلثات خارجية (مثلث يمين + مثلث يسار + مثلث أعلى المربع الأوسط) = ٣.\n• ٤ مثلثات مشتركة داخل كل مربعين متجاورين = ٤.\n• مثلثان يجمع كل منهما المثلث الجانبي مع نصف المربع المجاور = ٢.\n• مثلث كبير يمتد من الرأس العلوي عبر أضلاع المربعات للأسفل = ١.\nالمجموع الكلي = ٢٤ + ٣ + ٤ + ٢ + ١ = ٣٤ مثلثاً.',
    },
    {
      num: '٤',
      page: 5,
      text: 'إذا كان ٠ > س > ص > ع > ١\nأي الآتي أكبر من ١؟',
      choices: ['كسر{س ص}{ع^{٢}}', 'كسر{ع ص}{س^{٢}}', 'كسر{س ص}{ع}', 'كسر{ع ص}{س}'],
      ans: 1,
      exp: 'وفق الكتابة العربية من اليمين لليسار يعني المتباينة: ٠ < س < ص < ع < ١.\nبتجربة قيم مناسبة مثل س = كسر{١}{٤}، ص = كسر{١}{٣}، ع = كسر{١}{٢}:\n• الخيار (ب): كسر{ع ص}{س^{٢}} = كسر{كسر{١}{٢} × كسر{١}{٣}}{(كسر{١}{٤})^{٢}} = كسر{كسر{١}{٦}}{كسر{١}{١٦}} = كسر{١٦}{٦} > ١.\n(ولأي قيم موجبة تحقق س < ص < ع: ع > س و ص > س، إذاً ع ص > س^{٢} دائماً، وبالتالي كسر{ع ص}{س^{٢}} > ١ دائماً).',
    },
    {
      num: '٥',
      page: 6,
      text: 'الشكل المجاور مستطيل،\nأوجد قيمة س + ص + ع + ل ؟',
      fig: fig5,
      figType: 'geometry',
      choices: ['٩٠', '١٨٠', '٢٧٠', '٣٦٠'],
      ans: 3,
      exp: 'ضلعا المستطيل الأفقيان العلوي والسفلي متوازيان:\n• الزاويتان ل ، ص زاويتان داخليتان متحالفتان على قاطع واحد، إذاً ل + ص = ١٨٠°.\n• الزاويتان س ، ع زاويتان داخليتان متحالفتان على القاطع الآخر، إذاً س + ع = ١٨٠°.\nإذاً س + ص + ع + ل = ١٨٠ + ١٨٠ = ٣٦٠°.',
    },
    {
      num: '٦',
      page: 7,
      text: 'ما نسبة العمود الثالث إلى المجموع الكلي للأعمدة؟',
      fig: fig6,
      figType: 'graph',
      choices: ['كسر{١}{٢٣}', 'كسر{٢}{٢٣}', 'كسر{٣}{٢٣}', 'كسر{٥}{٢٣}'],
      ans: 2,
      exp: 'قيم الأعمدة من الرسم البياني:\nالأول = ١٠٠، الثاني = ١٢٥، الثالث = ٧٥، الرابع = ١٢٥، الخامس = ١٥٠.\nالمجموع الكلي = ١٠٠ + ١٢٥ + ٧٥ + ١٢٥ + ١٥٠ = ٥٧٥.\nالنسبة = كسر{٧٥}{٥٧٥}؛ بالقسمة على ٢٥ نحصل على كسر{٣}{٢٣}.',
    },
    {
      num: '٧',
      page: 8,
      text: 'إذا كان أ + ب - ج - د = ٨ ،\nأ = ب ، ج = د\nإذا طرحنا من ب العدد ج، ما الناتج؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 3,
      exp: 'بالتعويض عن أ بـ ب وعن د بـ ج في المعادلة:\nب + ب - ج - ج = ٨\n٢ ب - ٢ ج = ٨\nبقسمة الطرفين على ٢: ب - ج = ٤.',
    },
    {
      num: '٨',
      page: 9,
      text: 'أوجد مساحة المظلل',
      fig: fig8,
      figType: 'geometry',
      choices: ['٤٤', '٤٨', '٥٢', '٥٤'],
      ans: 0,
      exp: 'مساحة المستطيل الكامل = ١٠ × ١٢ = ١٢٠.\nالقطر يقسم المستطيل الكامل إلى نصفين متساويين، مساحة النصف العلوي = كسر{١٢٠}{٢} = ٦٠.\nطول ضلع المربع المقتطع في الزاوية العلوية = ١٠ - ٦ = ٤، فتكون مساحته = ٤ × ٤ = ١٦.\nمساحة المظلل = ٦٠ - ١٦ = ٤٤.',
    },
    {
      num: '٩',
      page: 10,
      text: 'إذا كان س^{٤} = (كسر{١}{٣})^{-٤} ، فإن أكبر قيمة لـ س هي .........',
      choices: ['٣', '-٣', 'كسر{١}{٣}', '-كسر{١}{٣}'],
      ans: 0,
      exp: 'نقلب الكسر للتخلص من الأس السالب:\n(كسر{١}{٣})^{-٤} = ٣^{٤}.\nإذاً س^{٤} = ٣^{٤} ← س = ±٣.\nأكبر قيمة لـ س هي ٣.',
    },
    {
      num: '١٠',
      page: 11,
      text: 'الأعداد ١٦ ، ٣٢ ، ١٢ ، ١٤ جميعها تشترك في خاصية واحدة ما عدا العدد .........',
      choices: ['١٦', '٣٢', '١٢', '١٤'],
      ans: 3,
      exp: 'الأعداد ١٦، ٣٢، ١٢ جميعها تقبل القسمة على ٤، بينما العدد ١٤ لا يقبل القسمة على ٤.',
    },
    {
      num: '١١',
      page: 12,
      text: 'إذا اشترى تاجر ٣ برتقالات بـ كسر{١}{٤} ريال، وباع البرتقالتين بـ كسر{١}{٤} ريال، كم برتقالة يحتاج أن يبيع ليربح ريالاً؟',
      choices: ['٢٤', '١٢', '٨', '٦'],
      ans: 0,
      exp: 'بمضاعفة الكميات لتوحيد السعر للريال الواحد (أو استخدام المضاعف المشترك):\n• تكلفة شراء ٢٤ برتقالة = (٢٤ ÷ ٣) × كسر{١}{٤} = ٨ × كسر{١}{٤} = ٢ ريال.\n• ثمن بيع ٢٤ برتقالة = (٢٤ ÷ ٢) × كسر{١}{٤} = ١٢ × كسر{١}{٤} = ٣ ريالات.\nالربح عند بيع ٢٤ برتقالة = ٣ - ٢ = ١ ريال.',
    },
    {
      num: '١٢',
      page: 13,
      text: 'قارن بين:\nالقيمة الأولى: س\nالقيمة الثانية: ص',
      fig: fig12,
      figType: 'geometry',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 3,
      exp: 'الزاوية المستقيمة = ١٨٠°، وبوجود الزاوية القائمة ٩٠° تكون:\n٤ س + ٥ ص + ٩٠ = ١٨٠ ← ٤ س + ٥ ص = ٩٠.\nتوجد عدة حلول مختلفة تغير المقارنة (مثلاً س = ٢٠، ص = ٢ فتكون س > ص؛ أو س = ٢,٥، ص = ١٦ فتكون ص > س).\nإذاً المعطيات غير كافية.',
    },
    {
      num: '١٣',
      page: 14,
      text: 'في أي عام أكبر عدد للخريجين من الرجال؟',
      fig: fig13,
      figType: 'table',
      choices: ['٢٠٠٠', '٢٠٠١', '٢٠٠٢', '٢٠٠٣'],
      ans: 0,
      exp: 'بمراجعة عمود الرجال في الجدول:\n• ٢٠٠٠: ٢٤\n• ٢٠٠١: ٢١\n• ٢٠٠٢: ٢٣\n• ٢٠٠٣: ٢٢\nأكبر عدد للخريجين من الرجال كان في عام ٢٠٠٠ (٢٤ خريجاً).',
    },
    {
      num: '١٤',
      page: 15,
      text: 'أوجد مساحة المظلل؟',
      fig: fig14,
      figType: 'geometry',
      choices: ['٨', '١٠', '٢٠', '٤٠'],
      ans: 1,
      exp: 'المثلثان المظللان متطابقان (بسبب توازي أضلاع متوازي الأضلاع)، وارتفاع كل منهما = ارتفاع المستطيل = ٥ سم.\nقاعدة المثلث الأيمن = ١٠ - ٨ = ٢ سم، وكذلك قاعدة المثلث الأيسر = ٢ سم.\nمساحة المثلث الواحد = كسر{١}{٢} × ٢ × ٥ = ٥ سم^{٢}.\nمساحة المظلل = ٥ + ٥ = ١٠ سم^{٢}.',
    },
    {
      num: '١٥',
      page: 16,
      text: 'إذا كان ٢ : ب = ٥ : ٢٥ ، أوجد قيمة ٢ ب - ١٨ ؟',
      choices: ['١٠', '٨', '٤', '٢'],
      ans: 3,
      exp: 'كسر{٢}{ب} = كسر{٥}{٢٥} = كسر{١}{٥}.\nبالضرب التبادلي: ب = ٢ × ٥ = ١٠.\nإذن: ٢ ب - ١٨ = ٢(١٠) - ١٨ = ٢٠ - ١٨ = ٢.',
    },
    {
      num: '١٦',
      page: 17,
      text: 'إذا كان قطر الدائرة = ٤ سم، قارن بين:\nالقيمة الأولى: محيط الدائرة\nالقيمة الثانية: مساحة الدائرة عدديًا',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 2,
      exp: 'قطر الدائرة = ٤ سم ← نصف القطر نق = ٢ سم.\n• القيمة الأولى (محيط الدائرة) = ٢ ط نق = ٢ × ط × ٢ = ٤ ط.\n• القيمة الثانية (مساحة الدائرة) = ط نق^{٢} = ط × ٢^{٢} = ٤ ط.\nالقيمتان متساويتان عددياً.',
    },
    {
      num: '١٧',
      page: 18,
      text: 'إذا كان ٤ س^{٢} = ١٦ ، أوجد قيمة ٣ س^{٣} ؟',
      choices: ['١٦', '١٨', '٢٠', '٢٤'],
      ans: 3,
      exp: 'بقسمة الطرفين على ٤: س^{٢} = ٤ ← س = ٢ (لأن جميع الخيارات موجبة).\nإذاً: ٣ س^{٣} = ٣ × ٢^{٣} = ٣ × ٨ = ٢٤.',
    },
    {
      num: '١٨',
      page: 19,
      text: 'أوجد قيمة س؟',
      fig: fig18,
      figType: 'geometry',
      choices: ['١٢٠', '١٣٠', '١٣٥', '١٤٠'],
      ans: 2,
      exp: 'المستقيمان الأفقيان متوازيان، وبالتبادل الداخلي تكون الزاوية المنفرجة س مساوية لمجموع الزاوية القائمة (٩٠°) والزاوية المجاورة لها (٤٥°):\nس = ٩٠° + ٤٥° = ١٣٥°.',
    },
    {
      num: '١٩',
      page: 20,
      text: 'ما نسبة المانجو والبرتقال؟',
      fig: fig19,
      figType: 'graph',
      choices: ['٢٥٪', '٥٠٪', '٧٥٪', '٨٠٪'],
      ans: 2,
      exp: 'من الرسم الدائري:\n• قطاع البرتقال يمثل نصف الدائرة = ٥٠٪.\n• قطاع المانجو يمثل ربع الدائرة = ٢٥٪.\nنسبة المانجو والبرتقال معاً = ٥٠٪ + ٢٥٪ = ٧٥٪.',
    },
    {
      num: '٢٠',
      page: 21,
      text: 'إذا كان أحمد يسجل ٨ أهداف من كل ١٠ تسديدات، كم هدف يسجله إذا سدد ٥٠ تسديدة؟',
      choices: ['٤٠', '٤٢', '٤٤', '٤٥'],
      ans: 0,
      exp: 'تضاعف عدد التسديدات ٥ مرات (من ١٠ إلى ٥٠)، فيتضاعف عدد الأهداف ٥ مرات:\nعدد الأهداف = كسر{٨ × ٥٠}{١٠} = ٨ × ٥ = ٤٠ هدفاً.',
    },
    {
      num: '٢١',
      page: 22,
      text: 'أوجد قيمة:\n٢٠ × (كسر{٣}{٥} × كسر{١٠١}{٣} + كسر{١٠٤}{٣} × كسر{٣}{٥})',
      choices: ['٨٠٠', '٨١٠', '٨٢٠', '٨٤٠'],
      ans: 2,
      exp: 'نأخذ كسر{٣}{٥} عاملاً مشتركاً داخل القوسين:\n٢٠ × كسر{٣}{٥} × (كسر{١٠١}{٣} + كسر{١٠٤}{٣})\n= ١٢ × كسر{٢٠٥}{٣} = ٤ × ٢٠٥ = ٨٢٠.',
    },
    {
      num: '٢٢',
      page: 23,
      text: 'قال أب "عُمري قبل ١٠ سنوات يساوي ٤ أمثال عُمر ابني وعُمر ابني بعد سنتين ١٢ سنة"\nفما عُمر الأب الآن؟',
      choices: ['٣٠', '٤٠', '٥٠', '٦٠'],
      ans: 2,
      exp: 'عمر الابن بعد سنتين = ١٢ سنة ← عمر الابن الآن = ١٢ - ٢ = ١٠ سنوات.\nقبل ١٠ سنوات كان عمر الأب = ٤ × ١٠ = ٤٠ سنة.\n(أو وفق الصياغة: عمره قبل ١٠ سنوات يساوي ٤ أمثال عمر ابنه الحالي = ٤ × ١٠ = ٤٠).\nإذن عمر الأب الآن = ٤٠ + ١٠ = ٥٠ سنة.',
    },
    {
      num: '٢٣',
      page: 24,
      text: 'أوجد قيمة:\n(كسر{جذر{١٦}^{صفر}}{جذر{٣٦}})^{٢} = ..............',
      choices: ['كسر{١}{٦}', 'كسر{١}{٣٦}', 'كسر{١}{٩}', 'كسر{٢}{٣}'],
      ans: 1,
      exp: 'أي عدد غير صفري مرفوع للأس صفر يساوي ١، أي جذر{١٦}^{صفر} = ١.\nوجذر{٣٦} = ٦.\nإذاً المقدار = (كسر{١}{٦})^{٢} = كسر{١}{٣٦}.',
    },
    {
      num: '٢٤',
      page: 25,
      text: 'أوجد قياس القوس م ن ؟',
      fig: fig24,
      figType: 'geometry',
      choices: ['٣٠', '٦٠', '١٢٠', '١٨٠'],
      ans: 2,
      exp: 'قياس القوس يساوي قياس الزاوية المركزية المقابلة له.\nمن الرسم الزاوية المركزية م و ن زاوية منفرجة (أكبر من ٩٠° وأقل من ١٨٠°)، والخيار الوحيد المناسب بين الخيارات هو ١٢٠°.',
    },
    {
      num: '٢٥',
      page: 26,
      text: 'إذا وقف شخص على درجة من درجات السلم، وقال أنا قطعت نصف ما تبقى، علمًا بأن درجات السلم (٢٢) درجة، في أي درجة وقف؟',
      choices: ['٥', '٦', '٧', '٨'],
      ans: 3,
      exp: 'إذا وقف الشخص على الدرجة رقم (ن)، فإنه قد قطع (ن - ١) درجة، وتبقى أمامه (٢٢ - ن) درجة.\nحسب الشرط: ن - ١ = كسر{١}{٢}(٢٢ - ن)\nبالضرب في ٢: ٢ ن - ٢ = ٢٢ - ن ← ٣ ن = ٢٤ ← ن = ٨.\n(بالتحقق: إذا وقف على الدرجة ٨ فقد قطع ٧ درجات وتبقى ١٤ درجة، و٧ نصف ١٤).',
    },
    {
      num: '٢٦',
      page: 27,
      text: 'ما قيمة جذر{٢ جذر{٢ جذر{٢ جذر{٢}}}} تقريبًا',
      choices: ['١', '٢', '٣', '٤'],
      ans: 1,
      exp: 'نبسّط بالتقريب من الداخل إلى الخارج (حيث جذر{٢} ≈ ١,٤):\n• جذر{٢ × ١,٤} = جذر{٢,٨} ≈ ١,٧\n• جذر{٢ × ١,٧} = جذر{٣,٤} ≈ ١,٨\n• جذر{٢ × ١,٨} = جذر{٣,٦} ≈ ١,٩ ≈ ٢.',
    },
    {
      num: '٢٧',
      page: 28,
      text: 'قارن بين:\nالقيمة الأولى: جذر{١٦} × كسر{٣}{٤}\nالقيمة الثانية: ٢',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'القيمة الأولى: جذر{١٦} × كسر{٣}{٤} = ٤ × كسر{٣}{٤} = ٣.\nالقيمة الثانية = ٢.\nبما أن ٣ > ٢، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٢٨',
      page: 29,
      text: 'قارن بين:\nالقيمة الأولى: نصف الخُمس\nالقيمة الثانية: ثلاث أرباع العُشر',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: '• القيمة الأولى: كسر{١}{٢} × كسر{١}{٥} = كسر{١}{١٠} = كسر{٤}{٤٠}.\n• القيمة الثانية: كسر{٣}{٤} × كسر{١}{١٠} = كسر{٣}{٤٠}.\nبما أن كسر{٤}{٤٠} > كسر{٣}{٤٠}، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٢٩',
      page: 30,
      text: 'ما رقم آحاد ناتج ضرب أول ١٠٠ عدد أولي؟',
      choices: ['٠', '٢', '٤', '٦'],
      ans: 0,
      exp: 'الأعداد الأولية الأولى هي: ٢، ٣، ٥، ٧، ١١، ...\nبما أن حاصل الضرب يحتوي على العاملين ٢ و ٥ (٢ × ٥ = ١٠)، فإن ناتج الضرب يكون من مضاعفات ١٠، وبالتالي رقم آحاده يساوي ٠.',
    },
    {
      num: '٣٠',
      page: 31,
      text: 'ما قياس زاوية قطاع مشاهدة التلفاز؟',
      fig: fig30,
      figType: 'graph',
      choices: ['٣٠', '٣٥', '٣٦', '٧٢'],
      ans: 2,
      exp: 'نسبة قطاع مشاهدة التلفاز من الرسم = ١٠٪.\nقياس الزاوية = كسر{١٠}{١٠٠} × ٣٦٠° = ٣٦°.',
    },
    {
      num: '٣١',
      page: 32,
      text: 'ما متوسط إنتاج الشركات تقريبًا؟',
      fig: fig31,
      figType: 'graph',
      choices: ['٢', '٣', '٤', '٥'],
      ans: 3,
      exp: 'قيم الإنتاج من الرسم: ٢، ٣، ٥، ٩.\nالمتوسط = كسر{٢ + ٣ + ٥ + ٩}{٤} = كسر{١٩}{٤} = ٤,٧٥ ≈ ٥.',
    },
    {
      num: '٣٢',
      page: 33,
      text: 'إذا كان س + ص = ٤ ، س^{٢} + ص^{٢} = ٨ ، أوجد قيمة: س^{٣} + ص^{٣}',
      choices: ['١٠', '١٢', '١٦', '٣٢'],
      ans: 2,
      exp: 'نربع المعادلة الأولى: (س + ص)^{٢} = ١٦ ← س^{٢} + ٢ س ص + ص^{٢} = ١٦.\nبالتعويض عن س^{٢} + ص^{٢} = ٨:\n٨ + ٢ س ص = ١٦ ← ٢ س ص = ٨ ← س ص = ٤.\nثم نستخدم متطابقة مجموع مكعبين:\nس^{٣} + ص^{٣} = (س + ص)(س^{٢} - س ص + ص^{٢}) = ٤ × (٨ - ٤) = ٤ × ٤ = ١٦.',
    },
    {
      num: '٣٣',
      page: 34,
      text: 'قارن بين:\nالقيمة الأولى: كسر{١}{٢} + كسر{١}{٢}\nالقيمة الثانية: كسر{١}{٤}',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'القيمة الأولى: كسر{١}{٢} + كسر{١}{٢} = ١.\nالقيمة الثانية: كسر{١}{٤}.\nبما أن ١ > كسر{١}{٤}، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٣٤',
      page: 35,
      text: 'كم الزاوية التي تحركها عقرب الساعات من الساعة الثانية إلى الساعة الخامسة؟',
      choices: ['٣٠', '٦٠', '٩٠', '١٢٠'],
      ans: 2,
      exp: 'عدد الساعات من ٢ إلى ٥ = ٥ - ٢ = ٣ ساعات.\nكل ساعة يتحركها عقرب الساعات تقابل ٣٠° (كسر{٣٦٠°}{١٢} = ٣٠°).\nالزاوية = ٣ × ٣٠° = ٩٠°.',
    },
    {
      num: '٣٥',
      page: 36,
      text: 'كم عدد رؤوس المثلث؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 2,
      exp: 'المثلث شكل هندسي ثلاثي الأضلاع وله ٣ رؤوس و ٣ زوايا.',
    },
    {
      num: '٣٦',
      page: 37,
      text: 'قارن بين:\nالقيمة الأولى: ١ × ٢ × ٣ × ٤ × ٥ × ٦ × ٧\nالقيمة الثانية: ٧ × ٨ × ٩ × ١٠',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 2,
      exp: 'نحلل القيمة الأولى ونجمع العوامل:\n• ٧ تبقى ٧\n• ٢ × ٥ = ١٠\n• ٣ × ٣ (من ٦ = ٢ × ٣) = ٩\n• ٢ × ٤ = ٨\nفتصبح القيمة الأولى = ٧ × ٨ × ٩ × ١٠ = ٥٠٤٠، وهي تساوي القيمة الثانية تماماً.',
    },
    {
      num: '٣٧',
      page: 38,
      text: 'إذا كان س = ٨ ، ص = ٢^{٣} ، أوجد قيمة س - ص ؟',
      choices: ['٠', '١', '٣', '٤'],
      ans: 0,
      exp: 'ص = ٢^{٣} = ٢ × ٢ × ٢ = ٨.\nس - ص = ٨ - ٨ = ٠.',
    },
    {
      num: '٣٨',
      page: 39,
      text: 'اشترى ٣ أصدقاء بمبلغ ١٣٠٠ ريال، دفع الأول النصف، ودفع الثاني الربع، كم دفع الثالث؟',
      choices: ['١٠٠', '٢٠٠', '٣٢٥', '٤٠٠'],
      ans: 2,
      exp: 'ما دفعه الأول والثاني = كسر{١}{٢} + كسر{١}{٤} = كسر{٣}{٤} المبلغ.\nالمتبقي الذي دفعه الثالث = ١ - كسر{٣}{٤} = كسر{١}{٤} المبلغ.\nما دفعه الثالث = كسر{١٣٠٠}{٤} = ٣٢٥ ريالاً.',
    },
    {
      num: '٣٩',
      page: 40,
      text: 'إذا كان كسر{ص}{٢٩} = ٠,٨١ ، قارن بين:\nالقيمة الأولى: ص\nالقيمة الثانية: ٦',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'ص = ٢٩ × ٠,٨١ ≈ ٢٣,٤٩.\nبما أن ٢٣,٤٩ > ٦، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٤٠',
      page: 41,
      text: 'أوجد قيمة:\n٧٠٠ × ٧ + ١٠',
      choices: ['٧١٠', '٤٩٠٠', '٤٩١٠', '٥٠٠٠'],
      ans: 2,
      exp: 'ننفذ الضرب أولاً ثم الجمع:\n٧٠٠ × ٧ = ٤٩٠٠\n٤٩٠٠ + ١٠ = ٤٩١٠.',
    },
    {
      num: '٤١',
      page: 42,
      text: 'قارن بين:\nالقيمة الأولى: ٨^{صفر}\nالقيمة الثانية: ٨^{١}',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: '• القيمة الأولى: ٨^{صفر} = ١.\n• القيمة الثانية: ٨^{١} = ٨.\nبما أن ٨ > ١، فإن القيمة الثانية أكبر.',
    },
    {
      num: '٤٢',
      page: 43,
      text: 'قارن بين:\nالقيمة الأولى: محيط مربع طول ضلعه ١٠ سم\nالقيمة الثانية: محيط △ متطابق الأضلاع طول ضلعه ١٣ سم',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: '• القيمة الأولى (محيط المربع) = ٤ × ١٠ = ٤٠ سم.\n• القيمة الثانية (محيط المثلث المتطابق الأضلاع) = ٣ × ١٣ = ٣٩ سم.\nبما أن ٤٠ > ٣٩، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٤٣',
      page: 44,
      text: 'ما عدد العشرات في العدد ٧٦٣٢٠؟',
      choices: ['٧٦٣٢', '٧٦٣', '٧٦', '٧٠٠٠٠'],
      ans: 0,
      exp: 'لإيجاد عدد العشرات نقسم العدد على ١٠ (أو نحذف خانة الآحاد):\nكسر{٧٦٣٢٠}{١٠} = ٧٦٣٢ عشرة.',
    },
    {
      num: '٤٤',
      page: 45,
      text: 'صورة على شكل مستطيل طولها ١٠,٨ سم، وعرضها ٨ سم، تم تكبيرها ليصبح الطول ٢٧ سم، فكم يكون العرض بعد التكبير؟',
      choices: ['١٧', '١٨', '١٩', '٢٠'],
      ans: 3,
      exp: 'بالتناسب الطردي بين الطول والعرض:\nالعرض بعد التكبير = كسر{٢٧ × ٨}{١٠,٨} = كسر{٢٧٠ × ٨}{١٠٨}.\nبقسمة ٢٧٠ و ١٠٨ على ٥٤ نحصل على كسر{٥ × ٨}{٢} = ٥ × ٤ = ٢٠ سم.',
    },
    {
      num: '٤٥',
      page: 46,
      text: 'إذا كان طول نصف قطر الدائرة = ١ سم\nأوجد مساحة المظلل؟',
      fig: fig45,
      figType: 'geometry',
      choices: ['٢', 'ط - ١', 'ط + ١', 'ط - ٢'],
      ans: 1,
      exp: 'مساحة الدائرة الكاملة = ط نق^{٢} = ط × ١^{٢} = ط.\nالمثلث الأبيض قاعدته = قطر الدائرة = ٢ سم، وارتفاعه = نصف القطر = ١ سم.\nمساحة المثلث الأبيض = كسر{١}{٢} × ٢ × ١ = ١ سم^{٢}.\nمساحة المظلل = مساحة الدائرة - مساحة المثلث = ط - ١.',
    },
    {
      num: '٤٦',
      page: 47,
      text: 'شركة عدد موظفيها ١٠٠ موظف عام ١٤٣٣هـ، والشكل المجاور يبين الزيادة والنقص في عددهم خلال ٦ سنوات، في أي عام كان زيادة عدد الموظفين في هذه الشركة أكبر ما يمكن؟',
      fig: fig46,
      figType: 'graph',
      choices: ['١٤٣٦', '١٤٣٧', '١٤٣٨', '١٤٣٥'],
      ans: 3,
      exp: 'من الرسم البياني يوضح المحور الرأسي «التغير في عدد الموظفين».\nقيمة الزيادة في كل عام:\n• ١٤٣٤: -٢٠\n• ١٤٣٥: +٧٠ (أكبر عمود زيادة في الرسم)\n• ١٤٣٦: +٣٠\n• ١٤٣٧: -٤٠\n• ١٤٣٨: +٥٠\n• ١٤٣٩: +٣٠\nإذن أكبر زيادة كانت في عام ١٤٣٥هـ.',
    },
    {
      num: '٤٧',
      page: 48,
      text: 'شركة عدد موظفيها ١٠٠ موظف عام ١٤٣٣هـ، والشكل المجاور يبين الزيادة والنقص في عددهم خلال ٦ سنوات، ما مقدار الزيادة في أعداد الموظفين عام ١٤٣٩ مقارنة بعام ١٤٣٣؟',
      fig: fig46,
      figType: 'graph',
      choices: ['١٠٠', '١٢٠', '١٦٠', '١٨٠'],
      ans: 1,
      exp: 'نحسب صافي التغير عبر السنوات من ١٤٣٤ إلى ١٤٣٩:\n-٢٠ + ٧٠ + ٣٠ - ٤٠ + ٥٠ + ٣٠ = +١٢٠ موظفاً.\n(أو بتتبع عدد الموظفين: ١٠٠ ← ٨٠ ← ١٥٠ ← ١٨٠ ← ١٤٠ ← ١٩٠ ← ٢٢٠، والزيادة = ٢٢٠ - ١٠٠ = ١٢٠).',
    },
    {
      num: '٤٨',
      page: 49,
      text: 'إذا كانت النقطة (٩، ٥) في منتصف المسافة بين النقطتين (س، ٤)، (٤، ص)، قارن بين:\nالقيمة الأولى: س\nالقيمة الثانية: ص',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'بتطبيق قانون نقطة المنتصف:\n• للإحداثي السيني: كسر{س + ٤}{٢} = ٩ ← س + ٤ = ١٨ ← س = ١٤.\n• للإحداثي الصادي: كسر{٤ + ص}{٢} = ٥ ← ٤ + ص = ١٠ ← ص = ٦.\nبما أن ١٤ > ٦، فإن القيمة الأولى أكبر.',
    },
  ];

  return raw.map((item, idx) => ({
    id: `g31-q${idx + 1}`,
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
    verificationNotes: 'تم التحقق والمطابقة مع ملف المجموعة (٣١) - من (١٤٤١ – ١٤٨٨)',
  }));
}
