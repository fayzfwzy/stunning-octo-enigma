import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q2 (Page 3): Rectangle split into orange left trapezoid (top 2, bottom 4) and white right trapezoid (bottom 4)
const Q2_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="200" viewBox="0 0 380 200">
  <rect width="380" height="200" fill="#ffffff"/>
  <!-- Rectangle x=60..320 (width=260, represents 8), y=52..152 (height=100, represents 5) -->
  <!-- 2 units = 65px, 4 units = 130px -->
  <!-- Orange trapezoid: top x=60..125 (len 65 = 2), bottom x=60..190 (len 130 = 4) -->
  <polygon points="60,52 125,52 190,152 60,152" fill="#F59E0B" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
  <rect x="60" y="52" width="260" height="100" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <g font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="92" y="38">٢</text>
    <text x="125" y="180">٤</text>
    <text x="255" y="180">٤</text>
  </g>
</svg>`;

// Q4 (Page 5): Right triangle with vertical leg √١٠, hypotenuse ٢√١٥, bottom unknown ؟؟
const Q4_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="230" viewBox="0 0 380 230">
  <rect width="380" height="230" fill="#ffffff"/>
  <polygon points="270,38 270,182 82,182" fill="none" stroke="#0F172A" stroke-width="2.8" stroke-linejoin="round"/>
  <!-- Right angle marker at bottom-right (270,182) -->
  <rect x="250" y="162" width="20" height="20" fill="#FDBA74" stroke="#0F172A" stroke-width="1.8"/>
  <circle cx="260" cy="172" r="2.2" fill="#0F172A"/>
  <!-- Hypotenuse label: ٢√١٥ -->
  <text x="150" y="96" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="end">٢</text>
  <path d="M 155 88 L 161 98 L 167 70 L 204 70" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <text x="186" y="95" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">١٥</text>
  <!-- Right vertical leg label: √١٠ -->
  <path d="M 290 110 L 296 120 L 302 92 L 336 92" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <text x="319" y="117" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠</text>
  <!-- Bottom label: ؟؟ -->
  <text x="176" y="212" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">؟؟</text>
</svg>`;

// Q6 (Page 7): Square with top-left vertex trisected (س, س, س) and bottom-right obtuse angle ص
const Q6_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="250" viewBox="0 0 280 250">
  <rect width="280" height="250" fill="#ffffff"/>
  <rect x="55" y="30" width="170" height="170" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <!-- 30° from top edge: tan(30°)*170 = 98.15 -> y = 30 + 98 = 128 on x=225 -->
  <line x1="55" y1="30" x2="225" y2="128" stroke="#0F172A" stroke-width="2.3"/>
  <!-- 60° from top edge (30° from left edge): tan(30°)*170 = 98.15 -> x = 55 + 98 = 153 on y=200 -->
  <line x1="55" y1="30" x2="153" y2="200" stroke="#0F172A" stroke-width="2.3"/>
  <g font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="115" y="52">س</text>
    <text x="95" y="76">س</text>
    <text x="72" y="102">س</text>
    <text x="166" y="190">ص</text>
  </g>
</svg>`;

// Q9 (Page 10): Metric vs British Units line graph (١٢٠ km = ٧٥ miles)
const Q9_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="330" viewBox="0 0 520 330">
  <rect width="520" height="330" fill="#ffffff"/>
  <rect x="14" y="14" width="492" height="302" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Plot area: x=92..462 (width 370 for 0..100, 3.7px/unit), y=36..244 (height 208 for 0..160, 1.3px/unit) -->
  <!-- Grid lines -->
  <g stroke="#94A3B8" stroke-width="1">
    <!-- Horizontal: 0..160 step 20 -> 26px per 20 -->
    <line x1="92" y1="36" x2="462" y2="36"/>
    <line x1="92" y1="62" x2="462" y2="62"/>
    <line x1="92" y1="88" x2="462" y2="88"/>
    <line x1="92" y1="114" x2="462" y2="114"/>
    <line x1="92" y1="140" x2="462" y2="140"/>
    <line x1="92" y1="166" x2="462" y2="166"/>
    <line x1="92" y1="192" x2="462" y2="192"/>
    <line x1="92" y1="218" x2="462" y2="218"/>
    <line x1="92" y1="244" x2="462" y2="244"/>
    <!-- Vertical: 0..100 step 10 -> 37px per 10 -->
    <line x1="92" y1="36" x2="92" y2="244"/>
    <line x1="129" y1="36" x2="129" y2="244"/>
    <line x1="166" y1="36" x2="166" y2="244"/>
    <line x1="203" y1="36" x2="203" y2="244"/>
    <line x1="240" y1="36" x2="240" y2="244"/>
    <line x1="277" y1="36" x2="277" y2="244"/>
    <line x1="314" y1="36" x2="314" y2="244"/>
    <line x1="351" y1="36" x2="351" y2="244"/>
    <line x1="388" y1="36" x2="388" y2="244"/>
    <line x1="425" y1="36" x2="425" y2="244"/>
    <line x1="462" y1="36" x2="462" y2="244"/>
  </g>
  <!-- Y-axis ticks -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="end">
    <text x="84" y="41">١٦٠</text>
    <text x="84" y="67">١٤٠</text>
    <text x="84" y="93">١٢٠</text>
    <text x="84" y="119">١٠٠</text>
    <text x="84" y="145">٨٠</text>
    <text x="84" y="171">٦٠</text>
    <text x="84" y="197">٤٠</text>
    <text x="84" y="223">٢٠</text>
    <text x="84" y="249">٠</text>
  </g>
  <!-- X-axis ticks -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="92" y="266">٠</text>
    <text x="129" y="266">١٠</text>
    <text x="166" y="266">٢٠</text>
    <text x="203" y="266">٣٠</text>
    <text x="240" y="266">٤٠</text>
    <text x="277" y="266">٥٠</text>
    <text x="314" y="266">٦٠</text>
    <text x="351" y="266">٧٠</text>
    <text x="388" y="266">٨٠</text>
    <text x="425" y="266">٩٠</text>
    <text x="462" y="266">١٠٠</text>
  </g>
  <!-- Axis titles -->
  <text x="38" y="140" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle" transform="rotate(-90 38 140)">الوحدات المترية</text>
  <text x="277" y="294" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">الوحدات البريطانية</text>
  <!-- Line y = 1.6x (120 metric = 75 miles) -->
  <line x1="92" y1="244" x2="439" y2="49" stroke="#2563EB" stroke-width="2.6"/>
  <!-- Data points along line: x=6.25,12.5,...,87.5 miles -->
  <g fill="#1D4ED8">
    <circle cx="115" cy="231" r="4"/>
    <circle cx="138" cy="218" r="4"/>
    <circle cx="161" cy="205" r="4"/>
    <circle cx="184" cy="192" r="4"/>
    <circle cx="207" cy="179" r="4"/>
    <circle cx="231" cy="166" r="4"/>
    <circle cx="254" cy="153" r="4"/>
    <circle cx="277" cy="140" r="4"/>
    <circle cx="300" cy="127" r="4"/>
    <circle cx="323" cy="114" r="4"/>
    <circle cx="346" cy="101" r="4"/>
    <circle cx="369.5" cy="88" r="4.5"/>
    <circle cx="392" cy="75" r="4"/>
    <circle cx="416" cy="62" r="4"/>
    <circle cx="439" cy="49" r="4"/>
  </g>
  <text x="454" y="88" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">كم/ميل</text>
</svg>`;

// Q16 (Page 17): Line chart comparing ملابس (blue) & أحذية (orange) across اليوم ١..اليوم ٤
const Q16_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="300" viewBox="0 0 520 300">
  <rect width="520" height="300" fill="#ffffff"/>
  <rect x="14" y="14" width="492" height="272" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Plot area: y=42..234 (6 steps of 32px for 0..600) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="72" y1="42" x2="390" y2="42"/>
    <line x1="72" y1="74" x2="390" y2="74"/>
    <line x1="72" y1="106" x2="390" y2="106"/>
    <line x1="72" y1="138" x2="390" y2="138"/>
    <line x1="72" y1="170" x2="390" y2="170"/>
    <line x1="72" y1="202" x2="390" y2="202"/>
  </g>
  <line x1="72" y1="234" x2="390" y2="234" stroke="#94A3B8" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="62" y="47">٦٠٠</text>
    <text x="62" y="79">٥٠٠</text>
    <text x="62" y="111">٤٠٠</text>
    <text x="62" y="143">٣٠٠</text>
    <text x="62" y="175">٢٠٠</text>
    <text x="62" y="207">١٠٠</text>
    <text x="62" y="239">٠</text>
  </g>
  <!-- X labels at 112, 191, 270, 349 -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="112" y="264">اليوم ١</text>
    <text x="191" y="264">اليوم ٢</text>
    <text x="270" y="264">اليوم ٣</text>
    <text x="349" y="264">اليوم ٤</text>
  </g>
  <!-- ملابس (blue): (112, 202 [100]), (191, 138 [300]), (270, 170 [200]), (349, 74 [500]) -->
  <polyline points="112,202 191,138 270,170 349,74" fill="none" stroke="#3B72C4" stroke-width="3.2"/>
  <g fill="#3B72C4">
    <rect x="107" y="197" width="10" height="10"/>
    <rect x="186" y="133" width="10" height="10"/>
    <rect x="265" y="165" width="10" height="10"/>
    <rect x="344" y="69" width="10" height="10"/>
  </g>
  <!-- أحذية (orange): (112, 218 [50]), (191, 218 [50]), (270, 208 [80]), (349, 202 [100]) -->
  <polyline points="112,218 191,218 270,208 349,202" fill="none" stroke="#EA7C31" stroke-width="3.2"/>
  <g fill="#EA7C31">
    <rect x="107" y="213" width="10" height="10"/>
    <rect x="186" y="213" width="10" height="10"/>
    <rect x="265" y="203" width="10" height="10"/>
    <rect x="344" y="197" width="10" height="10"/>
  </g>
  <!-- Legend -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155">
    <line x1="406" y1="126" x2="434" y2="126" stroke="#3B72C4" stroke-width="3"/>
    <rect x="415" y="121" width="10" height="10" fill="#3B72C4"/>
    <text x="442" y="131" text-anchor="start">ملابس</text>
    <line x1="406" y1="162" x2="434" y2="162" stroke="#EA7C31" stroke-width="3"/>
    <rect x="415" y="157" width="10" height="10" fill="#EA7C31"/>
    <text x="442" y="167" text-anchor="start">أحذية</text>
  </g>
</svg>`;

// Q22 (Page 23): Rectangle with diagonal √١٧
const Q22_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="0 0 320 180">
  <rect width="320" height="180" fill="#ffffff"/>
  <rect x="55" y="34" width="210" height="112" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="55" y1="146" x2="265" y2="34" stroke="#0F172A" stroke-width="2.4"/>
  <!-- √١٧ label inside -->
  <path d="M 118 75 L 123 85 L 129 58 L 164 58" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <text x="147" y="82" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">١٧</text>
</svg>`;

// Q23 (Page 24): Circular window with radius ١ م
const Q23_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="230" viewBox="0 0 260 230">
  <rect width="260" height="230" fill="#ffffff"/>
  <circle cx="130" cy="115" r="88" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="130" y1="115" x2="218" y2="115" stroke="#0F172A" stroke-width="2.2"/>
  <circle cx="130" cy="115" r="3" fill="#0F172A"/>
  <text x="174" y="102" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">١ م</text>
</svg>`;

// Q24 (Page 25): Stepped L-shaped polygon with top س + ١٤, left س + ١٠, notch width ٨, right vertical ٨
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="240" viewBox="0 0 360 240">
  <rect width="360" height="240" fill="#ffffff"/>
  <polygon points="88,48 188,48 188,118 278,118 278,196 88,196" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <g font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="138" y="34">س + ١٤</text>
    <text x="126" y="128">س + ١٠</text>
    <text x="233" y="108">٨</text>
    <text x="296" y="162">٨</text>
  </g>
</svg>`;

// Q25 (Page 26): RTL visual pattern of divided circles: 1 whole | 2 halves-circles | 3 thirds-circles | ....
const Q25_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="120" viewBox="0 0 520 120">
  <rect width="520" height="120" fill="#ffffff"/>
  <!-- Group 1 (rightmost): 1 circle -->
  <circle cx="468" cy="58" r="24" fill="none" stroke="#64748B" stroke-width="2.6"/>
  <circle cx="468" cy="58" r="2.2" fill="#64748B"/>
  <text x="436" y="70" font-family="Cairo, Arial" font-size="24" font-weight="bold" fill="#0F172A" text-anchor="middle">،</text>

  <!-- Group 2: 2 circles split horizontally -->
  <g stroke="#64748B" stroke-width="2.6" fill="none">
    <circle cx="398" cy="58" r="24"/>
    <line x1="374" y1="58" x2="422" y2="58"/>
    <circle cx="344" cy="58" r="24"/>
    <line x1="320" y1="58" x2="368" y2="58"/>
  </g>
  <text x="312" y="70" font-family="Cairo, Arial" font-size="24" font-weight="bold" fill="#0F172A" text-anchor="middle">،</text>

  <!-- Group 3: 3 circles split into 3 equal sectors (radii at -90°, 30°, 150°) -->
  <g stroke="#64748B" stroke-width="2.6" fill="none">
    <circle cx="274" cy="58" r="24"/>
    <line x1="274" y1="58" x2="274" y2="34"/>
    <line x1="274" y1="58" x2="294.8" y2="70"/>
    <line x1="274" y1="58" x2="253.2" y2="70"/>

    <circle cx="220" cy="58" r="24"/>
    <line x1="220" y1="58" x2="220" y2="34"/>
    <line x1="220" y1="58" x2="240.8" y2="70"/>
    <line x1="220" y1="58" x2="199.2" y2="70"/>

    <circle cx="166" cy="58" r="24"/>
    <line x1="166" y1="58" x2="166" y2="34"/>
    <line x1="166" y1="58" x2="186.8" y2="70"/>
    <line x1="166" y1="58" x2="145.2" y2="70"/>
  </g>
  <text x="112" y="66" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">....</text>
</svg>`;

// Q27 (Page 28): Rectangle أ ب ج د with height ٣ سم, base split ٣ سم / ٣ سم, and overlapping rhombus (top ل, horizontal و, ن)
const Q27_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <!-- Rectangle أ ب ج د: x=75..285 (width 210 = 6cm), y=108..204 (height 96 = 3cm). Mid x=180 -->
  <rect x="75" y="108" width="210" height="96" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Rhombus: top ل(180, 22), right و(225, 108), bottom(180, 204), left ن(135, 108) -->
  <polygon points="180,22 225,108 180,204 135,108" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Tick marks on أ و and ن د -->
  <line x1="255" y1="101" x2="255" y2="115" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="103" y1="101" x2="103" y2="115" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="108" y1="101" x2="108" y2="115" stroke="#0F172A" stroke-width="2.2"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A">
    <text x="192" y="34" text-anchor="start">ل</text>
    <text x="294" y="112" text-anchor="start">أ</text>
    <text x="294" y="212" text-anchor="start">ب</text>
    <text x="64" y="212" text-anchor="end">ج</text>
    <text x="64" y="112" text-anchor="end">د</text>
    <text x="225" y="128" text-anchor="middle">و</text>
    <text x="135" y="128" text-anchor="middle">ن</text>
    <text x="300" y="162" text-anchor="start">٣ سم</text>
    <text x="232" y="228" text-anchor="middle">٣ سم</text>
    <text x="128" y="228" text-anchor="middle">٣ سم</text>
  </g>
</svg>`;

// Q34 (Page 35): Circle with inscribed triangle أ ب ج over horizontal diameter ب ج, أ ب = ٨, أ ج = ٦
const Q34_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="290" height="250" viewBox="0 0 290 250">
  <rect width="290" height="250" fill="#ffffff"/>
  <circle cx="145" cy="128" r="92" fill="none" stroke="#0F172A" stroke-width="2.5"/>
  <!-- Diameter ب(53,128) to ج(237,128). Vertex أ such that أ ب=8, أ ج=6 (36° left/right? Actually 6-8-10: x = 145 + 25.8 = 171, y = 128 - 88.3 = 40) -->
  <polygon points="171,40 53,128 237,128" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="172" y="26">أ</text>
    <text x="40" y="134">ب</text>
    <text x="252" y="134">ج</text>
    <text x="102" y="76">٨</text>
    <text x="214" y="78">٦</text>
  </g>
</svg>`;

// Q39 (Page 40): Pie chart "الرياضات المفضلة" with slices ٢٥°, ١٢٠°, ٩٠°, ٧٠°, missing (١٨°), ٣٧°
const Q39_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="310" viewBox="0 0 520 310">
  <rect width="520" height="310" fill="#ffffff"/>
  <rect x="14" y="14" width="492" height="282" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <text x="260" y="48" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#475569" text-anchor="middle">الرياضات المفضلة</text>
  <!-- Pie center (195, 178), r=92; starting from 12 o'clock (-90°) clockwise:
       1) ٢٥° (-90° to -65°): dark blue #3B62A8
       2) ١٢٠° (-65° to 55°): orange #EA7C31
       3) ٩٠° (55° to 145°): grey #9CA3AF
       4) ٧٠° (145° to 215°): yellow #FBBF24
       5) ١٨° (215° to 233°): light blue #5B9BD5 (كرة الطائرة - unlabeled)
       6) ٣٧° (233° to 270°): green #70AD47
  -->
  <g stroke="#ffffff" stroke-width="2">
    <path d="M195,178 L195,86 A92,92 0 0,1 233.9,94.6 Z" fill="#3B62A8"/>
    <path d="M195,178 L233.9,94.6 A92,92 0 0,1 247.8,253.4 Z" fill="#EA7C31"/>
    <path d="M195,178 L247.8,253.4 A92,92 0 0,1 119.6,230.8 Z" fill="#9CA3AF"/>
    <path d="M195,178 L119.6,230.8 A92,92 0 0,1 119.6,125.2 Z" fill="#FBBF24"/>
    <path d="M195,178 L119.6,125.2 A92,92 0 0,1 139.6,104.5 Z" fill="#5B9BD5"/>
    <path d="M195,178 L139.6,104.5 A92,92 0 0,1 195,86 Z" fill="#70AD47"/>
  </g>
  <!-- Slice degree labels -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#1E293B" text-anchor="middle">
    <text x="209" y="106" fill="#ffffff">٢٥°</text>
    <text x="249" y="176">١٢٠°</text>
    <text x="180" y="242">٩٠°</text>
    <text x="130" y="182">٧٠°</text>
    <text x="172" y="114">٣٧°</text>
  </g>
  <!-- Legend on right -->
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#475569">
    <rect x="444" y="88" width="10" height="10" fill="#3B62A8"/>
    <text x="434" y="98" text-anchor="end">الرماية</text>
    <rect x="444" y="122" width="10" height="10" fill="#EA7C31"/>
    <text x="434" y="132" text-anchor="end">كرة القدم</text>
    <rect x="444" y="156" width="10" height="10" fill="#9CA3AF"/>
    <text x="434" y="166" text-anchor="end">كرة السلة</text>
    <rect x="444" y="190" width="10" height="10" fill="#FBBF24"/>
    <text x="434" y="200" text-anchor="end">كرة اليد</text>
    <rect x="444" y="224" width="10" height="10" fill="#5B9BD5"/>
    <text x="434" y="234" text-anchor="end">كرة الطائرة</text>
    <rect x="444" y="258" width="10" height="10" fill="#70AD47"/>
    <text x="434" y="268" text-anchor="end">الرماية</text>
  </g>
</svg>`;

// Q40 (Page 41): Circle with two symmetric orange right triangles INSIDE (right angles on horizontal diameter) & ١٣٥° central angle
const Q40_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="250" viewBox="0 0 280 250">
  <rect width="280" height="250" fill="#ffffff"/>
  <!-- Center (140, 125), r=92; 45° projections at dx = dy = 92/sqrt(2) = 65 -->
  <circle cx="140" cy="125" r="92" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Top-right orange triangle: (140,125) - (205,125) - (205,60) -->
  <polygon points="140,125 205,125 205,60" fill="#FDBA74" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- Bottom-left orange triangle: (140,125) - (75,125) - (75,190) -->
  <polygon points="140,125 75,125 75,190" fill="#FDBA74" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- Horizontal diameter -->
  <line x1="48" y1="125" x2="232" y2="125" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Right angle markers -->
  <rect x="193" y="113" width="12" height="12" fill="none" stroke="#0F172A" stroke-width="1.8"/>
  <rect x="75" y="125" width="12" height="12" fill="none" stroke="#0F172A" stroke-width="1.8"/>
  <text x="114" y="112" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">١٣٥°</text>
</svg>`;

// Q41 (Page 42): Circle م with two symmetric orange right triangles EXTENDING OUTSIDE circle (leg = r along horizontal diameter) & ١٣٥°
const Q41_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="250" viewBox="0 0 320 250">
  <rect width="320" height="250" fill="#ffffff"/>
  <!-- Center م (160, 125), r=86 -> horizontal diameter x=74..246 -->
  <!-- Top-right triangle: (160,125) - (246,125) - (246,39); Bottom-left: (160,125) - (74,125) - (74,211) -->
  <polygon points="160,125 246,125 246,39" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <polygon points="160,125 74,125 74,211" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <circle cx="160" cy="125" r="86" fill="none" stroke="#0F172A" stroke-width="2.5"/>
  <!-- Redraw triangle edges over circle for clean contrast -->
  <line x1="74" y1="125" x2="246" y2="125" stroke="#0F172A" stroke-width="2.3"/>
  <line x1="74" y1="211" x2="246" y2="39" stroke="#0F172A" stroke-width="2.3"/>
  <line x1="246" y1="125" x2="246" y2="39" stroke="#0F172A" stroke-width="2.3"/>
  <line x1="74" y1="125" x2="74" y2="211" stroke="#0F172A" stroke-width="2.3"/>
  <!-- Right angle markers at (246,125) & (74,125) -->
  <rect x="234" y="113" width="12" height="12" fill="none" stroke="#0F172A" stroke-width="1.8"/>
  <rect x="74" y="125" width="12" height="12" fill="none" stroke="#0F172A" stroke-width="1.8"/>
  <text x="136" y="114" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">١٣٥°</text>
  <text x="152" y="143" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">م</text>
</svg>`;

// Q42 (Page 43): 11x6 grid with Triangle (١) (base 2, height 2) on right and Triangle (٢) (base 2, height 3) on left
const Q42_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240" viewBox="0 0 420 240">
  <rect width="420" height="240" fill="#ffffff"/>
  <!-- Grid: 11 columns x=45..375 (30px each), 6 rows y=30..210 (30px each) -->
  <g stroke="#CBD5E1" stroke-width="1.2">
    <!-- Vertical 12 lines -->
    <line x1="45" y1="30" x2="45" y2="210"/><line x1="75" y1="30" x2="75" y2="210"/>
    <line x1="105" y1="30" x2="105" y2="210"/><line x1="135" y1="30" x2="135" y2="210"/>
    <line x1="165" y1="30" x2="165" y2="210"/><line x1="195" y1="30" x2="195" y2="210"/>
    <line x1="225" y1="30" x2="225" y2="210"/><line x1="255" y1="30" x2="255" y2="210"/>
    <line x1="285" y1="30" x2="285" y2="210"/><line x1="315" y1="30" x2="315" y2="210"/>
    <line x1="345" y1="30" x2="345" y2="210"/><line x1="375" y1="30" x2="375" y2="210"/>
    <!-- Horizontal 7 lines -->
    <line x1="45" y1="30" x2="375" y2="30"/><line x1="45" y1="60" x2="375" y2="60"/>
    <line x1="45" y1="90" x2="375" y2="90"/><line x1="45" y1="120" x2="375" y2="120"/>
    <line x1="45" y1="150" x2="375" y2="150"/><line x1="45" y1="180" x2="375" y2="180"/>
    <line x1="45" y1="210" x2="375" y2="210"/>
  </g>
  <!-- Triangle (٢) on left: cols 2..4 (x=105..165), rows 2..5 (y=90..180) -> base 2, height 3 -->
  <polygon points="105,180 165,180 165,90" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="148" y="166" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">٢</text>
  <!-- Triangle (١) on right: cols 6..8 (x=225..285), rows 3..5 (y=120..180) -> base 2, height 2 -->
  <polygon points="225,180 285,180 285,120" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="268" y="168" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">١</text>
</svg>`;

// Q43 (Page 44): Grouped bar chart of Quran pages read across ٥ nights (١-٥) by ٤ people (الأول، الثاني، الثالث، الرابع)
const Q43_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="320" viewBox="0 0 540 320">
  <rect width="540" height="320" fill="#ffffff"/>
  <rect x="14" y="14" width="512" height="292" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Grid y=44..224 (6 steps of 30px for 0..30; 6px per unit) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="66" y1="44" x2="500" y2="44"/>
    <line x1="66" y1="74" x2="500" y2="74"/>
    <line x1="66" y1="104" x2="500" y2="104"/>
    <line x1="66" y1="134" x2="500" y2="134"/>
    <line x1="66" y1="164" x2="500" y2="164"/>
    <line x1="66" y1="194" x2="500" y2="194"/>
  </g>
  <line x1="66" y1="224" x2="500" y2="224" stroke="#94A3B8" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="56" y="49">٣٠</text>
    <text x="56" y="79">٢٥</text>
    <text x="56" y="109">٢٠</text>
    <text x="56" y="139">١٥</text>
    <text x="56" y="169">١٠</text>
    <text x="56" y="199">٥</text>
    <text x="56" y="229">٠</text>
  </g>
  <!-- Group centers at x = 112, 198, 284, 370, 456 (width ~68: bars x-30, x-14, x+2, x+18, width=12) -->
  <!-- Night 1: 13, 12, 8, 13 -->
  <rect x="82" y="146" width="12" height="78" fill="#3B72C4"/>
  <rect x="98" y="152" width="12" height="72" fill="#EA7C31"/>
  <rect x="114" y="176" width="12" height="48" fill="#9CA3AF"/>
  <rect x="130" y="146" width="12" height="78" fill="#FBBF24"/>
  <!-- Night 2: 14, 14, 10, 16 -->
  <rect x="168" y="140" width="12" height="84" fill="#3B72C4"/>
  <rect x="184" y="140" width="12" height="84" fill="#EA7C31"/>
  <rect x="200" y="164" width="12" height="60" fill="#9CA3AF"/>
  <rect x="216" y="128" width="12" height="96" fill="#FBBF24"/>
  <!-- Night 3: 15, 16, 12, 19 -->
  <rect x="254" y="134" width="12" height="90" fill="#3B72C4"/>
  <rect x="270" y="128" width="12" height="96" fill="#EA7C31"/>
  <rect x="286" y="152" width="12" height="72" fill="#9CA3AF"/>
  <rect x="302" y="110" width="12" height="114" fill="#FBBF24"/>
  <!-- Night 4: 16, 18, 14, 22 -->
  <rect x="340" y="128" width="12" height="96" fill="#3B72C4"/>
  <rect x="356" y="116" width="12" height="108" fill="#EA7C31"/>
  <rect x="372" y="140" width="12" height="84" fill="#9CA3AF"/>
  <rect x="388" y="92" width="12" height="132" fill="#FBBF24"/>
  <!-- Night 5: 17, 20, 16, 25 -->
  <rect x="426" y="122" width="12" height="102" fill="#3B72C4"/>
  <rect x="442" y="104" width="12" height="120" fill="#EA7C31"/>
  <rect x="458" y="128" width="12" height="96" fill="#9CA3AF"/>
  <rect x="474" y="74" width="12" height="150" fill="#FBBF24"/>

  <!-- Bar labels for الأول and الثاني -->
  <g font-family="Cairo, Arial" font-size="11.5" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="88" y="138">١٣</text><text x="104" y="146">١٢</text>
    <text x="174" y="132">١٤</text><text x="190" y="132">١٤</text>
    <text x="260" y="126">١٥</text><text x="276" y="120">١٦</text>
    <text x="346" y="120">١٦</text><text x="362" y="108">١٨</text>
    <text x="432" y="114">١٧</text><text x="448" y="96">٢٠</text>
  </g>
  <!-- Night labels -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="112" y="248">الليلة ١</text>
    <text x="198" y="248">الليلة ٢</text>
    <text x="284" y="248">الليلة ٣</text>
    <text x="370" y="248">الليلة ٤</text>
    <text x="456" y="248">الليلة ٥</text>
  </g>
  <!-- Legend -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155">
    <rect x="424" y="274" width="10" height="10" fill="#FBBF24"/>
    <text x="416" y="284" text-anchor="end">الرابع</text>
    <rect x="338" y="274" width="10" height="10" fill="#9CA3AF"/>
    <text x="330" y="284" text-anchor="end">الثالث</text>
    <rect x="252" y="274" width="10" height="10" fill="#EA7C31"/>
    <text x="244" y="284" text-anchor="end">الثاني</text>
    <rect x="166" y="274" width="10" height="10" fill="#3B72C4"/>
    <text x="158" y="284" text-anchor="end">الأول</text>
  </g>
</svg>`;

// Q47 (Page 48): RTL U-shaped pattern sequence + 4 labeled visual option shapes (أ، ب، ج، د)
function makeUShapeSvg(x: number, y: number, topRight: string, topLeft: string, bottomMid: string): string {
  const s = 34;
  return `<g transform="translate(${x},${y})">
    <rect x="0" y="0" width="${s}" height="${s}" fill="#ffffff" stroke="#0F172A" stroke-width="2"/>
    <rect x="${2 * s}" y="0" width="${s}" height="${s}" fill="#ffffff" stroke="#0F172A" stroke-width="2"/>
    <rect x="0" y="${s}" width="${s}" height="${s}" fill="#FDBA74" stroke="#0F172A" stroke-width="2"/>
    <rect x="${s}" y="${s}" width="${s}" height="${s}" fill="#ffffff" stroke="#0F172A" stroke-width="2"/>
    <rect x="${2 * s}" y="${s}" width="${s}" height="${s}" fill="#FDBA74" stroke="#0F172A" stroke-width="2"/>
    <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
      <text x="${s / 2}" y="${s * 0.66}">${topLeft}</text>
      <text x="${2.5 * s}" y="${s * 0.66}">${topRight}</text>
      <text x="${1.5 * s}" y="${s * 1.66}">${bottomMid}</text>
    </g>
  </g>`;
}

const Q47_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="275" viewBox="0 0 520 275">
  <rect width="520" height="275" fill="#ffffff"/>
  <!-- Sequence top row RTL: right=[١, ٣]/[٢], middle=[١, ٩]/[٤], left=[١, ٢٧]/[٨] -->
  ${makeUShapeSvg(382, 18, '١', '٣', '٢')}
  ${makeUShapeSvg(232, 18, '١', '٩', '٤')}
  ${makeUShapeSvg(82, 18, '١', '٢٧', '٨')}
  <line x1="28" y1="100" x2="492" y2="100" stroke="#CBD5E1" stroke-width="1.4" stroke-dasharray="5,5"/>
  <!-- Choices rows -->
  <text x="488" y="148" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="end">أ</text>
  ${makeUShapeSvg(342, 112, '١', '٣٠', '١٢')}
  <text x="248" y="148" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="end">ب</text>
  ${makeUShapeSvg(102, 112, '١', '٥٤', '١٦')}
  <text x="488" y="234" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="end">ج</text>
  ${makeUShapeSvg(342, 198, '٢', '٢', '٢')}
  <text x="248" y="234" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="end">د</text>
  ${makeUShapeSvg(102, 198, '١', '٨١', '١٦')}
</svg>`;

// Q48 (Page 49): Triangle with sides ١٢, ١٠, √(س + ١)
const Q48_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">
  <rect width="320" height="220" fill="#ffffff"/>
  <polygon points="160,34 48,168 272,168" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <g font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="234" y="96">١٢</text>
    <text x="88" y="96">١٠</text>
  </g>
  <!-- Bottom label √(س + ١) -->
  <path d="M 118 198 L 124 208 L 130 180 L 188 180" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <text x="160" y="205" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">س + ١</text>
</svg>`;

export async function buildGroup29QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    fig2,
    fig4,
    fig6,
    fig9,
    fig16,
    fig22,
    fig23,
    fig24,
    fig25,
    fig27,
    fig34,
    fig39,
    fig40,
    fig41,
    fig42,
    fig43,
    fig47,
    fig48,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q2_SVG),
    svgStringToPngDataUrl(Q4_SVG),
    svgStringToPngDataUrl(Q6_SVG),
    svgStringToPngDataUrl(Q9_SVG),
    svgStringToPngDataUrl(Q16_SVG),
    svgStringToPngDataUrl(Q22_SVG),
    svgStringToPngDataUrl(Q23_SVG),
    svgStringToPngDataUrl(Q24_SVG),
    svgStringToPngDataUrl(Q25_SVG),
    svgStringToPngDataUrl(Q27_SVG),
    svgStringToPngDataUrl(Q34_SVG),
    svgStringToPngDataUrl(Q39_SVG),
    svgStringToPngDataUrl(Q40_SVG),
    svgStringToPngDataUrl(Q41_SVG),
    svgStringToPngDataUrl(Q42_SVG),
    svgStringToPngDataUrl(Q43_SVG),
    svgStringToPngDataUrl(Q47_SVG),
    svgStringToPngDataUrl(Q48_SVG),
  ]);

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
      text: 'إذا كان طول ضلع المربع = (س + ١)، أوجد مساحته؟',
      choices: ['س^{٢} + ١', 'س^{٢} - ٢س + ١', 'س^{٢} + ٢س + ١', 'س^{٢} + ٢س + ٢'],
      ans: 2,
      exp: 'مساحة المربع = (طول الضلع)^{٢} = (س + ١)^{٢} = س^{٢} + ٢س + ١.',
    },
    {
      num: '٢',
      page: 3,
      text: 'إذا كانت مساحة المستطيل = ٤٠ سم، أوجد مساحة المظلل؟',
      fig: fig2,
      figType: 'geometry',
      choices: ['١٢', '١٣', '١٤', '١٥'],
      ans: 3,
      exp: 'طول المستطيل = ٤ + ٤ = ٨، وبما أن مساحته = ٤٠، إذن العرض (الارتفاع) = كسر{٤٠}{٨} = ٥. الجزء المظلل شبه منحرف قاعدتاه ٢ وَ ٤ وارتفاعه ٥، فتكون مساحته = كسر{٢ + ٤}{٢} × ٥ = ٣ × ٥ = ١٥.',
    },
    {
      num: '٣',
      page: 4,
      text: '(١١)^{٢} - (١٠)^{٢} = ....',
      choices: ['٢٠', '٢١', '٢٢', '٢٣'],
      ans: 1,
      exp: '(١١)^{٢} - (١٠)^{٢} = ١٢١ - ١٠٠ = ٢١، أو باستخدام الفرق بين مربعين: (١١ - ١٠)(١١ + ١٠) = ١ × ٢١ = ٢١.',
    },
    {
      num: '٤',
      page: 5,
      text: 'ما طول الضلع المجهول؟',
      fig: fig4,
      figType: 'geometry',
      choices: ['٦,٥', '٦,٧', '٧,١', '٨,٨'],
      ans: 2,
      exp: 'بتطبيق نظرية فيثاغورس: طول الضلع المجهول = جذر{(٢جذر{١٥})^{٢} - (جذر{١٠})^{٢}} = جذر{٤ × ١٥ - ١٠} = جذر{٦٠ - ١٠} = جذر{٥٠} ≈ ٧,١.',
    },
    {
      num: '٥',
      page: 6,
      text: 'عدد مكون من خانتين س ص إذا كان تقريب العدد إلى أقرب ١٠ يساوي ١٠٠ فأي الآتي صحيح؟',
      choices: ['س + ص = ٩', 'س - ص = ٥', 'ص - س = ٤', 'ص - س = ٥'],
      ans: 2,
      exp: 'الآحاد هو س والعشرات هو ص. لكي يتقرب العدد إلى ١٠٠ يجب أن يكون ص = ٩ وَ س ≥ ٥ (أي س ∈ {٥، ٦، ٧، ٨، ٩}). بمقارنة الخيارات: عندما ص = ٩ وَ س = ٥ يكون ص - س = ٩ - ٥ = ٤، وهو الوحيد الصحيح لأن س - ص = ٥ أو ص - س = ٥ لا يتحققان لعدد بين ٩٥ وَ ٩٩.',
    },
    {
      num: '٦',
      page: 7,
      text: 'إذا كان الشكل مربع، أوجد قيمة ص؟',
      fig: fig6,
      figType: 'geometry',
      choices: ['٩٠', '١٠٠', '١٢٠', '١٥٠'],
      ans: 2,
      exp: 'زاوية المربع قائمة (٩٠°) ومقسمة إلى ٣ زوايا متساوية (س): ٣س = ٩٠° ← س = ٣٠°. في المثلث القائم الأيسر تكون الزاوية المجاورة لـ ص = ١٨٠° - (٩٠° + ٣٠°) = ٦٠°، إذن ص = ١٨٠° - ٦٠° = ١٢٠°.',
    },
    {
      num: '٧',
      page: 8,
      text: 'أوجد الحد الخامس: كسر{٧}{٨} ، كسر{٧}{٤} ، كسر{٧}{٢} ، ٧ ، ... ...',
      choices: ['٤٩', '٣٥', '٢١', '١٤'],
      ans: 3,
      exp: 'كل حد يُضرب في ٢ لإيجاد الحد الذي يليه: كسر{٧}{٨} × ٢ = كسر{٧}{٤} ← كسر{٧}{٢} ← ٧، إذن الحد الخامس = ٧ × ٢ = ١٤.',
    },
    {
      num: '٨',
      page: 9,
      text: '٩ + ٠ = ٩ ، ما الخاصية المستخدمة؟',
      choices: [
        'خاصية الابدال',
        'خاصية التجميع',
        'خاصية العنصر المحايد',
        'خاصية النظير الجمعي',
      ],
      ans: 2,
      exp: 'الصفر هو العنصر المحايد الجمعي؛ لأن جمع أي عدد مع الصفر يعطي العدد نفسه، لذا فالخاصية المستخدمة هي خاصية العنصر المحايد.',
    },
    {
      num: '٩',
      page: 10,
      text: '١٢٠ كلم = .... ميل',
      fig: fig9,
      figType: 'graph',
      choices: ['٦٠', '٧٥', '٨٠', '٨٥'],
      ans: 1,
      exp: 'من الرسم البياني نحدد القيمة ١٢٠ على المحور الرأسي (الوحدات المترية) ثم نتقاطع مع الخط المستقيم ونهبط إلى المحور الأفقي (الوحدات البريطانية)، فنجد القيمة تقع في المنتصف بين ٧٠ وَ ٨٠ أي تساوي ٧٥ ميل.',
    },
    {
      num: '١٠',
      page: 11,
      text: 'إذا كان (م، ن، ل) أعداد فردية، أي مما يلي ليس زوجيًا؟',
      choices: ['ن + م + ل - ١١', 'ن + ١', 'ن + م + ١', 'ن - م'],
      ans: 2,
      exp: 'بالتعويض بأعداد فردية (م = ١، ن = ٣، ل = ٥): ن + م + ١ = ٣ + ١ + ١ = ٥ (فردي وليس زوجيًا)، بينما بقية الخيارات تعطي أعدادًا زوجية.',
    },
    {
      num: '١١',
      page: 12,
      text: 'إذا كان ن = ٢ ، قارن بين:\nالقيمة الأولى: ن (ن-١)^{٢} ÷ ٨\nالقيمة الثانية: (١ ÷ ن)',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 1,
      exp: 'بالتعويض عن ن = ٢:\nالقيمة الأولى = ٢ × (٢ - ١)^{٢} ÷ ٨ = ٢ ÷ ٨ = كسر{١}{٤}.\nالقيمة الثانية = ١ ÷ ٢ = كسر{١}{٢}.\nوبما أن كسر{١}{٢} > كسر{١}{٤}، إذن القيمة الثانية أكبر.',
    },
    {
      num: '١٢',
      page: 13,
      text: 'اشترى شخص ٥ دفاتر وَ ٤ أقلام، إذا كان سعر الدفتر ٤ ريال وسعر القلم ٥ ريال، كم المبلغ الذي دفعه؟',
      choices: ['١٠', '٢٠', '٣٠', '٤٠'],
      ans: 3,
      exp: 'إجمالي المبلغ المدفوع = (٥ × ٤) + (٤ × ٥) = ٢٠ + ٢٠ = ٤٠ ريال.',
    },
    {
      num: '١٣',
      page: 14,
      text: 'إذا كان ٥^{٢س} = (٥ × ٥)^{٣}، أوجد قيمة س؟',
      choices: ['٢', '٣', '٤', '٥'],
      ans: 1,
      exp: 'نبسّط الطرف الأيسر: (٥ × ٥)^{٣} = (٥^{٢})^{٣} = ٥^{٦}. فتكون ٥^{٢س} = ٥^{٦} ← ٢س = ٦ ← س = ٣.',
    },
    {
      num: '١٤',
      page: 15,
      text: 'ما قيمة س في المتتابعة: ١، ٤، ٢٧، س، ٣١٢٥',
      choices: ['٣٦', '٤٩', '٢٥٦', '٥١٢'],
      ans: 2,
      exp: 'الحدود هي قوى الأعداد المتتالية لنفسها: ١^{١} = ١، ٢^{٢} = ٤، ٣^{٣} = ٢٧، فتكون س = ٤^{٤} = ٢٥٦، ثم ٥^{٥} = ٣١٢٥.',
    },
    {
      num: '١٥',
      page: 16,
      text: 'قارن بين:\nالقيمة الأولى: دقيقتان\nالقيمة الثانية: ١٨٠ ثانية',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 1,
      exp: 'القيمة الأولى = دقيقتان = ٢ × ٦٠ = ١٢٠ ثانية، وهي أقل من ١٨٠ ثانية، إذن القيمة الثانية أكبر.',
    },
    {
      num: '١٦',
      page: 17,
      text: 'ما الفرق بين أعلى قيمة وأقل قيمة في الملابس؟',
      fig: fig16,
      figType: 'graph',
      choices: ['١٠٠', '٢٠٠', '٣٠٠', '٤٠٠'],
      ans: 3,
      exp: 'من الخط الأزرق (الملابس): أعلى قيمة في اليوم الرابع = ٥٠٠، وأقل قيمة في اليوم الأول = ١٠٠. الفرق = ٥٠٠ - ١٠٠ = ٤٠٠.',
    },
    {
      num: '١٧',
      page: 18,
      text: 'خالد معه نصف ما مع أخيه وأخته الأولى معها ثلث ما مع خالد وأخته الثانية معها كسر{١}{٥} مع إخوانها وأختها، ما نسبة المبلغ الذي مع خالد من إجمالي المبلغ؟',
      choices: ['كسر{١}{٢}', 'كسر{١}{٣}', 'كسر{١}{٤}', 'كسر{١}{٦}'],
      ans: 2,
      exp: 'نفرض ما مع الأخ = ٦، فيكون مع خالد = ٣، ومع الأخت الأولى = كسر{١}{٣} × ٣ = ١. مجموع الثلاثة = ٦ + ٣ + ١ = ١٠، فيكون مع الأخت الثانية = كسر{١}{٥} × ١٠ = ٢. الإجمالي الكلي = ١٠ + ٢ = ١٢، ونسبة ما مع خالد = كسر{٣}{١٢} = كسر{١}{٤}.',
    },
    {
      num: '١٨',
      page: 19,
      text: 'متجر علق على بابه خصم ٥٠٪ ثم خصم السعر مرة أخرى ١٠٪، ما نسبة التخفيضين معًا من المبلغ الأصلي؟',
      choices: ['٦٥٪', '٦٠٪', '٥٧,٥٪', '٥٥٪'],
      ans: 3,
      exp: 'نسبة التخفيض الكلية = مجموع الخصمين - كسر{حاصل ضربهما}{١٠٠} = (٥٠ + ١٠) - كسر{٥٠ × ١٠}{١٠٠} = ٦٠ - ٥ = ٥٥٪.',
    },
    {
      num: '١٩',
      page: 20,
      text: 'إذا كان ٢س^{٢} + ٤٨ - ٢٩ = ٣س^{٢} + ٩ - ٢٦ فأي الأعداد الآتية يحقق المعادلة؟',
      choices: ['٦', '٥', '٤', '٣'],
      ans: 0,
      exp: 'نبسّط المعادلة: ٢س^{٢} + ١٩ = ٣س^{٢} - ١٧ ← س^{٢} = ١٩ + ١٧ = ٣٦ ← س = ٦.',
    },
    {
      num: '٢٠',
      page: 21,
      text: 'إذا كان ١٠ ريال = دينار واحد وشخص لديه ٧٧٧٧ ريال ويريد تحويلهم إلى دينارات من فئة ٢٠ دينار، كم ورقة يحصل من التحويل؟',
      choices: ['٣٩', '٣٤', '٣٦', '٣٨'],
      ans: 3,
      exp: 'نحوّل إلى دينار: كسر{٧٧٧٧}{١٠} = ٧٧٧,٧ دينار. بقسمة المبلغ على فئة ٢٠ دينار: كسر{٧٧٧,٧}{٢٠} ≈ ٣٨,٨٨، إذن يحصل على ٣٨ ورقة كاملة من فئة ٢٠ دينار.',
    },
    {
      num: '٢١',
      page: 22,
      text: 'مجموع ٣ أعداد متتالية = ١٨، ما أصغر هذه الأعداد؟',
      choices: ['٣', '٥', '٦', '٩'],
      ans: 1,
      exp: 'العدد الأوسط = كسر{١٨}{٣} = ٦، فتكون الأعداد هي ٥، ٦، ٧، إذن أصغر هذه الأعداد هو ٥.',
    },
    {
      num: '٢٢',
      page: 23,
      text: 'إذا كان عرض المستطيل = كسر{١}{٤} طوله، أوجد عرض المستطيل؟',
      fig: fig22,
      figType: 'geometry',
      choices: ['٨', '٤', '٢', '١'],
      ans: 3,
      exp: 'نفرض العرض = س والطول = ٤س. من فيثاغورس: س^{٢} + (٤س)^{٢} = (جذر{١٧})^{٢} ← ١٧س^{٢} = ١٧ ← س^{٢} = ١ ← س = ١.',
    },
    {
      num: '٢٣',
      page: 24,
      text: 'يريد سعد أن يغطي النافذة الدائرية بالشكل المجاور بقطعة قماش، ما أقل مساحة لقطعة القماش بالمتر المربع؟',
      fig: fig23,
      figType: 'geometry',
      choices: ['١', '٣', '٣,١٤', '٤'],
      ans: 2,
      exp: 'مساحة الدائرة = ط × نق^{٢} = ٣,١٤ × (١)^{٢} = ٣,١٤ متر مربع.',
    },
    {
      num: '٢٤',
      page: 25,
      text: 'إذا كان محيط الشكل = ١٠٨، أوجد قيمة س؟',
      fig: fig24,
      figType: 'geometry',
      choices: ['٩', '١٠', '١١', '١٢'],
      ans: 2,
      exp: 'بإكمال الشكل ليصبح مستطيلاً طوله (س + ١٤ + ٨) وعرضه (س + ١٠) يبقى المحيط كما هو:\n٢ × [(س + ٢٢) + (س + ١٠)] = ١٠٨\n٢س + ٣٢ = ٥٤ ← ٢س = ٢٢ ← س = ١١.',
    },
    {
      num: '٢٥',
      page: 26,
      text: 'كم عدد القطع في الشكل الرابع من النمط؟',
      fig: fig25,
      figType: 'geometry',
      choices: ['١٣', '١٤', '١٦', '٢٠'],
      ans: 2,
      exp: 'الشكل الأول: دائرة × قطعة واحدة = ١، الشكل الثاني: دائرتان × قطعتين = ٤، الشكل الثالث: ٣ دوائر × ٣ قطع = ٩. إذن الشكل الرابع: ٤ دوائر × ٤ قطع = ١٦ قطعة.',
    },
    {
      num: '٢٦',
      page: 27,
      text: 'إذا كان ٧٠٪ من س = ٢١٠، ما قيمة س؟',
      choices: ['٢٠٠', '٣٠٠', '٤٩٠', '٧٠٠'],
      ans: 1,
      exp: 'كسر{٧٠}{١٠٠} × س = ٢١٠ ← س = كسر{٢١٠ × ١٠٠}{٧٠} = ٣ × ١٠٠ = ٣٠٠.',
    },
    {
      num: '٢٧',
      page: 28,
      text: 'أ ب ج د مستطيل، مساحة المعين = ٦ سم^{٢} أوجد طول ن د ؟',
      fig: fig27,
      figType: 'geometry',
      choices: ['١,٥', '٢', '٢,٥', '٣'],
      ans: 1,
      exp: 'ارتفاع المستطيل أ ب = ٣ سم يمثل نصف القطر الرأسي للمعين، إذن القطر الرأسي للمعين = ٦ سم. من مساحة المعين: ٦ = كسر{٦ × (و ن)}{٢} ← و ن = ٢ سم. وبما أن أ د = ٣ + ٣ = ٦ سم وَ أ و = ن د، إذن ن د = كسر{٦ - ٢}{٢} = ٢ سم.',
    },
    {
      num: '٢٨',
      page: 29,
      text: 'إذا كان س ≠ ص ، ص + كسر{٤}{ص} = س + كسر{٤}{س} فإن س ص = ....',
      choices: ['١', '٢', '-٢', '٤'],
      ans: 3,
      exp: 'بضرب المعادلة في س ص: س ص^{٢} + ٤س = ص س^{٢} + ٤ص ← س ص (ص - س) = ٤ (ص - س). وبما أن س ≠ ص نقسم على (ص - س) فنجد: س ص = ٤.',
    },
    {
      num: '٢٩',
      page: 30,
      text: 'غرفة طولها ٢٠ م وعرضها ١٠ م وارتفاعها ٤ م ونريد أن نملئها بمكعبات حجم كل منها ٨ م^{٣}، ما أكبر عدد من المكعبات الملاصقة للأرض؟',
      choices: ['٢٠', '٢٥', '٥٠', '١٠٠'],
      ans: 2,
      exp: 'طول ضلع المكعب الواحد = جذر[٣]{٨} = ٢ م. عدد المكعبات بطول الغرفة = كسر{٢٠}{٢} = ١٠، وبعرض الغرفة = كسر{١٠}{٢} = ٥. إذن عدد المكعبات الملاصقة للأرض = ١٠ × ٥ = ٥٠ مكعبًا.',
    },
    {
      num: '٣٠',
      page: 31,
      text: 'إذا كان س^{م} = ٢، قارن بين:\nالقيمة الأولى: س\nالقيمة الثانية: ٤',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 3,
      exp: 'قيمة س تتغير بتغير الأس م؛ فإذا كانت م = ١ فإن س = ٢ (< ٤)، وإذا كانت م = كسر{١}{٣} فإن س = ٨ (> ٤). إذن المعطيات غير كافية.',
    },
    {
      num: '٣١',
      page: 32,
      text: 'إذا كان س > ع، ص > ع ، قارن بين:\nالقيمة الأولى: س\nالقيمة الثانية: ص',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 3,
      exp: 'كل من س وَ ص أكبر من ع، ولكن قد تكون س > ص أو ص > س أو س = ص حسب القيم المختارة، لذا فالمعطيات غير كافية.',
    },
    {
      num: '٣٢',
      page: 33,
      text: 'صندوق به ٦٠ تفاحة بين كل ١٢ تفاحة يوجد ٨ تفاحات صالحة، كم عدد التفاح الفاسد؟',
      choices: ['١٠', '٢٠', '٣٠', '٤٠'],
      ans: 1,
      exp: 'عدد التفاح الفاسد في كل ١٢ تفاحة = ١٢ - ٨ = ٤ تفاحات. إذن عدد التفاح الفاسد في الصندوق = كسر{٤}{١٢} × ٦٠ = كسر{١}{٣} × ٦٠ = ٢٠ تفاحة.',
    },
    {
      num: '٣٣',
      page: 34,
      text: 'قارن بين:\nالقيمة الأولى: جذر[١]{٩^{٩}}\nالقيمة الثانية: جذر[٥]{٤^{٢٥}}',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 0,
      exp: 'بقسمة الأس الداخلي على دليل الجذر: القيمة الأولى = ٩^{كسر{٩}{١}} = ٩^{٩}، والقيمة الثانية = ٤^{كسر{٢٥}{٥}} = ٤^{٥}. وبما أن ٩ > ٤ وَ ٩ > ٥، إذن ٩^{٩} > ٤^{٥} والقيمة الأولى أكبر.',
    },
    {
      num: '٣٤',
      page: 35,
      text: 'ما طول نصف قطر الدائرة؟',
      fig: fig34,
      figType: 'geometry',
      choices: ['٣', '٤', '٥', '٦'],
      ans: 2,
      exp: 'الزاوية أ مرسومة في نصف دائرة فهي قائمة (٩٠°). من مثلث فيثاغورس (٦، ٨، ١٠) يكون طول القطر ب ج = ١٠، إذن نصف القطر = كسر{١٠}{٢} = ٥.',
    },
    {
      num: '٣٥',
      page: 36,
      text: 'اشترى طالب ٤ أقلام بـ ٨ ريال، كم سعر القلم الواحد؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 1,
      exp: 'سعر القلم الواحد = كسر{٨}{٤} = ٢ ريال.',
    },
    {
      num: '٣٦',
      page: 37,
      text: 'بكم طريقة يختار معلم طالبين من ٤ طلاب متميزين؟',
      choices: ['٢', '٤', '٦', '٨'],
      ans: 2,
      exp: 'عدد طرق الاختيار = كسر{٤ × ٣}{٢ × ١} = كسر{١٢}{٢} = ٦ طرق.',
    },
    {
      num: '٣٧',
      page: 38,
      text: 'كسر{١}{٢} + كسر{١}{٣} = ...',
      choices: ['كسر{١}{٦}', 'كسر{١}{٥}', 'كسر{٥}{٦}', 'كسر{٢}{٥}'],
      ans: 2,
      exp: 'بتوحيد المقامات: كسر{١}{٢} + كسر{١}{٣} = كسر{٣}{٦} + كسر{٢}{٦} = كسر{٥}{٦}.',
    },
    {
      num: '٣٨',
      page: 39,
      text: 'كسر{كسر{كسر{س + ص}{٢}}{كسر{س - ص}{٢}}}{كسر{كسر{س + ص}{٣}}{كسر{س - ص}{٣}}}',
      choices: [
        'س^{٢} - ص^{٢}',
        '١',
        'كسر{س^{٢} - ص^{٢}}{٦}',
        'كسر{(ص - ١)^{٢}}{(ص + ١)^{٢}}',
      ],
      ans: 1,
      exp: 'باختصار ٢ من بسط ومقام الكسر العلوي واختصار ٣ من بسط ومقام الكسر السفلي نحصل على كسر{س + ص}{س - ص} في البسط وكسر{س + ص}{س - ص} في المقام، وحاصل قسمة أي مقدار على نفسه = ١.',
    },
    {
      num: '٣٩',
      page: 40,
      text: 'ما نسبة كرة الطائرة؟',
      fig: fig39,
      figType: 'graph',
      choices: ['٥٪', '٨٪', '١٠٪', '١٢٪'],
      ans: 0,
      exp: 'مجموع الزوايا المعطاة = ٢٥° + ١٢٠° + ٩٠° + ٧٠° + ٣٧° = ٣٤٢°. إذن زاوية كرة الطائرة = ٣٦٠° - ٣٤٢° = ١٨°، ونسبتها = كسر{١٨}{٣٦٠} × ١٠٠٪ = ٥٪.',
    },
    {
      num: '٤٠',
      page: 41,
      text: 'إذا كان طول نصف قطر الدائرة = ٢جذر{٢} أوجد مساحة الشكل المظلل؟',
      fig: fig40,
      figType: 'geometry',
      choices: ['٢', '٤', '٤جذر{٢}', '٨'],
      ans: 1,
      exp: 'الزاوية عند المركز = ١٨٠° - ١٣٥° = ٤٥°، فكل مثلث قائم الزاوية ٤٥°-٤٥°-٩٠° ووتره = نصف القطر = ٢جذر{٢}، لذا طول كل من ضلعي القائمة = كسر{٢جذر{٢}}{جذر{٢}} = ٢. مساحة المثلثين = ٢ × (كسر{١}{٢} × ٢ × ٢) = ٤.',
    },
    {
      num: '٤١',
      page: 42,
      text: 'إذا كان طول نصف قطر الدائرة م هو ٢جذر{٢} أوجد مساحة المظلل؟',
      fig: fig41,
      figType: 'geometry',
      choices: ['٢', '٤', '٤جذر{٢}', '٨'],
      ans: 3,
      exp: 'الزاوية المركزية = ١٨٠° - ١٣٥° = ٤٥°، وكل مثلث قائم ٤٥°-٤٥°-٩٠° طول قاعدته يساوي نصف القطر = ٢جذر{٢} فارتفاعه أيضًا = ٢جذر{٢}. مساحة المثلثين = ٢ × (كسر{١}{٢} × ٢جذر{٢} × ٢جذر{٢}) = ٢ × ٤ = ٨.',
    },
    {
      num: '٤٢',
      page: 43,
      text: 'بالاستعانة بالشكل، قارن بين:\nالقيمة الأولى: مساحة المثلث (١)\nالقيمة الثانية: مساحة المثلث (٢)',
      fig: fig42,
      figType: 'geometry',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 1,
      exp: 'من شبكة المربعات: المثلث (١) قاعدته ٢ وارتفاعه ٢ فمساحته = كسر{١}{٢} × ٢ × ٢ = ٢. والمثلث (٢) قاعدته ٢ وارتفاعه ٣ فمساحته = كسر{١}{٢} × ٢ × ٣ = ٣. إذن القيمة الثانية أكبر.',
    },
    {
      num: '٤٣',
      page: 44,
      text: 'الشكل المجاور يمثل عدد صفحات القرآن التي يقرؤها ٤ أشخاص ليلا، ما متوسط عدد الصفحات التي يقرؤها الشخص الأول والثاني؟',
      fig: fig43,
      figType: 'graph',
      choices: ['١٤ - ١٥', '١٥ - ١٦', '١٦ - ١٧', '١٧ - ١٨'],
      ans: 1,
      exp: 'الأول يقرأ ١٣، ١٤، ١٥، ١٦، ١٧ (متوسطها الحد الأوسط = ١٥)، والثاني يقرأ ١٢، ١٤، ١٦، ١٨، ٢٠ (متوسطها الحد الأوسط = ١٦). إذن المتوسطان هما ١٥ - ١٦.',
    },
    {
      num: '٤٤',
      page: 45,
      text: 'مدرسة بها ٢٤٠ طالب، سدس الطلاب يدرسون الرياضيات و ٢٠٪ يدرسون الفيزياء و ٨ طلاب يدرسون الكيمياء؟ ما نسبة الطلاب الذين لا يدرسون الثلاث مواد؟',
      choices: ['٤٠٪', '٥٠٪', '٦٠٪', '٨٠٪'],
      ans: 2,
      exp: 'طلاب الرياضيات = كسر{٢٤٠}{٦} = ٤٠، وطلاب الفيزياء = ٢٤٠ × ٢٠٪ = ٤٨، وطلاب الكيمياء = ٨. مجموعهم = ٤٠ + ٤٨ + ٨ = ٩٦ طالبًا. الباقي = ٢٤٠ - ٩٦ = ١٤٤ طالبًا، ونسبتهم = كسر{١٤٤}{٢٤٠} × ١٠٠٪ = ٦٠٪.',
    },
    {
      num: '٤٥',
      page: 46,
      text: 'إذا كتب أحمد مقالة من ٢٠٠ كلمة في ٨ دقائق، كم دقيقة تتبقى له ليكتب مقالة من ٣٧٥ كلمة؟',
      choices: ['٧', '٨', '١٠', '١٥'],
      ans: 0,
      exp: 'الزمن الكلي لكتابة ٣٧٥ كلمة = كسر{٨ × ٣٧٥}{٢٠٠} = ١٥ دقيقة. وبما أنه كتب ٢٠٠ كلمة في ٨ دقائق، فالدقائق المتبقية = ١٥ - ٨ = ٧ دقائق.',
    },
    {
      num: '٤٦',
      page: 47,
      text: 'ينام شخص ٨ ساعات يوميًا، ما الكسر الذي يمثل عدد ساعات نومه في الأسبوع؟',
      choices: ['كسر{١}{٣}', 'كسر{١}{٢}', 'كسر{١}{٦}', 'كسر{٢}{٣}'],
      ans: 0,
      exp: 'ساعات النوم في الأسبوع = ٧ × ٨، وإجمالي ساعات الأسبوع = ٧ × ٢٤، إذن الكسر = كسر{٧ × ٨}{٧ × ٢٤} = كسر{٨}{٢٤} = كسر{١}{٣}.',
    },
    {
      num: '٤٧',
      page: 48,
      text: 'ما الشكل التالي؟',
      fig: fig47,
      figType: 'geometry',
      choices: [
        'الشكل (أ): (١، ٣٠) بالأعلى وَ ١٢ بالأسفل',
        'الشكل (ب): (١، ٥٤) بالأعلى وَ ١٦ بالأسفل',
        'الشكل (ج): (٢، ٢) بالأعلى وَ ٢ بالأسفل',
        'الشكل (د): (١، ٨١) بالأعلى وَ ١٦ بالأسفل',
      ],
      ans: 3,
      exp: 'من اليمين إلى اليسار: العدد العلوي الأيمن ثابت = ١، والعدد العلوي الأيسر يُضرب في ٣ (٣ ← ٩ ← ٢٧ ← ٨١)، والعدد السفلي الأوسط يُضرب في ٢ (٢ ← ٤ ← ٨ ← ١٦)، إذن الشكل التالي هو (د).',
    },
    {
      num: '٤٨',
      page: 49,
      text: 'إذا كان محيط المثلث = ٢٥، قارن بين:\nالقيمة الأولى: ١ + جذر{كسر{س}{٢}}\nالقيمة الثانية: كسر{جذر{س + ١}}{٢}',
      fig: fig48,
      figType: 'geometry',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 0,
      exp: 'محيط المثلث = ١٢ + ١٠ + جذر{س + ١} = ٢٥ ← جذر{س + ١} = ٣ ← س + ١ = ٩ ← س = ٨.\nالقيمة الأولى = ١ + جذر{كسر{٨}{٢}} = ١ + ٢ = ٣.\nالقيمة الثانية = كسر{جذر{٨ + ١}}{٢} = كسر{٣}{٢} = ١,٥.\nإذن القيمة الأولى أكبر.',
    },
  ];

  return raw.map((item, idx) => ({
    id: `g29-q${idx + 1}`,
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
    verificationNotes: 'تم التحقق والمطابقة مع ملف المجموعة (٢٩) - من (١٣٤٥ – ١٣٩٢)',
  }));
}
