import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q4 (Page 5): Kite/rhombus ل م ب ن with symmetry axis ل ج, angle 80 at ن, exterior angle 50 below ب م
const Q4_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="225" viewBox="0 0 320 225">
  <rect width="320" height="225" fill="#ffffff"/>
  <defs>
    <marker id="g32-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0F172A"/>
    </marker>
  </defs>
  <!-- Symmetry axes -->
  <line x1="160" y1="200" x2="160" y2="24" stroke="#0F172A" stroke-width="2" marker-start="url(#g32-arr)" marker-end="url(#g32-arr)"/>
  <line x1="45" y1="158" x2="275" y2="158" stroke="#0F172A" stroke-width="2" marker-start="url(#g32-arr)" marker-end="url(#g32-arr)"/>
  <!-- Perpendicular/line ticks on horizontal axis -->
  <line x1="68" y1="146" x2="68" y2="170" stroke="#0F172A" stroke-width="2"/>
  <line x1="252" y1="146" x2="252" y2="170" stroke="#0F172A" stroke-width="2"/>
  <!-- Rhombus/Kite ل م ب ن -->
  <polygon points="160,50 214,104 160,158 106,104" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- Labels -->
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A">
    <text x="172" y="42" text-anchor="middle">ل</text>
    <text x="148" y="202" text-anchor="middle">ج</text>
    <text x="94" y="109" text-anchor="middle">ن</text>
    <text x="228" y="109" text-anchor="middle">م</text>
    <text x="148" y="176" text-anchor="middle">ب</text>
    <text x="260" y="182" text-anchor="middle">أ</text>
    <text x="76" y="182" text-anchor="middle">د</text>
    <text x="128" y="109" font-size="14" text-anchor="middle">٨٠°</text>
    <text x="196" y="150" font-size="14" text-anchor="middle">٥٠°</text>
  </g>
</svg>`;

// Q7 (Page 8): Intersecting lines with vertically opposite angles (٣ س + ١٥) and ٤٠°
const Q7_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="190" viewBox="0 0 320 190">
  <rect width="320" height="190" fill="#ffffff"/>
  <g stroke="#0F172A" stroke-width="2.4" stroke-linecap="round">
    <line x1="88" y1="30" x2="232" y2="160"/>
    <line x1="232" y1="30" x2="88" y2="160"/>
  </g>
  <g font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A">
    <text x="136" y="101" text-anchor="end">(٣ س + ١٥)</text>
    <text x="186" y="101" text-anchor="start">٤٠°</text>
  </g>
</svg>`;

// Q11 (Page 12): Quadrilateral with isosceles triangle and angles س، ١٢٠°، ٥٠°، ١٠٠°، ص
const Q11_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="190" viewBox="0 0 320 190">
  <rect width="320" height="190" fill="#ffffff"/>
  <!-- Outer trapezoid -->
  <polygon points="48,38 272,38 220,152 100,152" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Diagonal TR to BL -->
  <line x1="272" y1="38" x2="100" y2="152" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Segment from TL to point P on diagonal -->
  <line x1="48" y1="38" x2="196" y2="88" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Equal double ticks on TL-P and P-BL -->
  <g stroke="#0F172A" stroke-width="2">
    <line x1="118" y1="54" x2="114" y2="68"/>
    <line x1="125" y1="56" x2="121" y2="70"/>
    <line x1="142" y1="112" x2="150" y2="124"/>
    <line x1="148" y1="108" x2="156" y2="120"/>
  </g>
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="68" y="60">س</text>
    <text x="195" y="73">١٢٠°</text>
    <text x="242" y="70">٥٠°</text>
    <text x="196" y="140">١٠٠°</text>
    <text x="132" y="144">ص</text>
  </g>
</svg>`;

// Q14 (Page 15): Staircase with 4 right angles crossed by transversal with angles ٢٦° and س
const Q14_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="205" viewBox="0 0 320 205">
  <rect width="320" height="205" fill="#ffffff"/>
  <!-- Orange right-angle squares -->
  <rect x="196" y="44" width="12" height="12" fill="#F59E0B" stroke="#0F172A" stroke-width="1.4"/>
  <rect x="184" y="78" width="12" height="12" fill="#F59E0B" stroke="#0F172A" stroke-width="1.4"/>
  <rect x="142" y="90" width="12" height="12" fill="#F59E0B" stroke="#0F172A" stroke-width="1.4"/>
  <rect x="130" y="138" width="12" height="12" fill="#F59E0B" stroke="#0F172A" stroke-width="1.4"/>
  <!-- Staircase path -->
  <polyline points="266,44 196,44 196,90 142,90 142,150 74,150" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- Slanted transversal -->
  <line x1="238" y1="22" x2="80" y2="178" stroke="#0F172A" stroke-width="2.2"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="236" y="38">٢٦°</text>
    <text x="84" y="168">س</text>
  </g>
</svg>`;

// Q15 (Page 16): Right triangle with legs ٣ and ٤ + split segment = ٥, shaded/labeled س
const Q15_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="220" viewBox="0 0 300 220">
  <rect width="300" height="220" fill="#ffffff"/>
  <rect x="86" y="168" width="14" height="14" fill="#F59E0B" stroke="#0F172A" stroke-width="1.5"/>
  <polygon points="86,24 86,182 214,182" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <line x1="86" y1="112" x2="214" y2="182" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Equal single ticks -->
  <line x1="78" y1="68" x2="94" y2="68" stroke="#0F172A" stroke-width="2"/>
  <line x1="154" y1="138" x2="146" y2="154" stroke="#0F172A" stroke-width="2"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="122" y="114" font-size="19">س</text>
    <text x="72" y="152">٤</text>
    <text x="150" y="206">٣</text>
  </g>
</svg>`;

// Q16 (Page 17): Circle center م with two intersecting diameters, 135 deg top white, two 45 deg orange sectors
const Q16_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="220" viewBox="0 0 300 220">
  <rect width="300" height="220" fill="#ffffff"/>
  <!-- Center (150, 110), radius 76, half-angles +/-22.5 deg: cos(22.5)=0.9239, sin(22.5)=0.3827 => dx=70.2, dy=29.1 -->
  <!-- Left 45 deg sector -->
  <path d="M 150 110 L 79.8 80.9 A 76 76 0 0 0 79.8 139.1 Z" fill="#F59E0B" stroke="#0F172A" stroke-width="2"/>
  <!-- Right 45 deg sector -->
  <path d="M 150 110 L 220.2 80.9 A 76 76 0 0 1 220.2 139.1 Z" fill="#F59E0B" stroke="#0F172A" stroke-width="2"/>
  <!-- Outer circle & diameters -->
  <circle cx="150" cy="110" r="76" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="79.8" y1="80.9" x2="220.2" y2="139.1" stroke="#0F172A" stroke-width="2"/>
  <line x1="79.8" y1="139.1" x2="220.2" y2="80.9" stroke="#0F172A" stroke-width="2"/>
  <circle cx="150" cy="110" r="3" fill="#0F172A"/>
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="150" y="92">١٣٥°</text>
    <text x="150" y="132">م</text>
  </g>
</svg>`;

// Q18 (Page 19): Rectangular garden (teal) surrounded by white border flowerbed
const Q18_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="175" viewBox="0 0 320 175">
  <rect width="320" height="175" fill="#ffffff"/>
  <rect x="24" y="22" width="272" height="131" fill="#ffffff" stroke="#0F172A" stroke-width="2.2"/>
  <rect x="54" y="45" width="212" height="85" fill="#0E5A7B" stroke="#0F172A" stroke-width="2"/>
</svg>`;

// Q24 (Page 25): Line chart for daily production (اليوم الأول=10, الثاني=3, الثالث=5, الرابع=3, الخامس=8)
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="245" viewBox="0 0 420 245">
  <rect width="420" height="245" fill="#ffffff"/>
  <rect x="12" y="12" width="396" height="221" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Gridlines: y=34 (12), 61 (10), 88 (8), 115 (6), 142 (4), 169 (2), 196 (0) -> 13.5 px per unit -->
  <g stroke="#CBD5E1" stroke-width="1.1">
    <line x1="56" y1="34" x2="390" y2="34"/>
    <line x1="56" y1="61" x2="390" y2="61"/>
    <line x1="56" y1="88" x2="390" y2="88"/>
    <line x1="56" y1="115" x2="390" y2="115"/>
    <line x1="56" y1="142" x2="390" y2="142"/>
    <line x1="56" y1="169" x2="390" y2="169"/>
  </g>
  <line x1="56" y1="196" x2="390" y2="196" stroke="#94A3B8" stroke-width="1.5"/>
  <g font-family="Cairo, Arial" font-size="13" fill="#475569" text-anchor="end">
    <text x="48" y="39">١٢</text>
    <text x="48" y="66">١٠</text>
    <text x="48" y="93">٨</text>
    <text x="48" y="120">٦</text>
    <text x="48" y="147">٤</text>
    <text x="48" y="174">٢</text>
    <text x="48" y="201">٠</text>
  </g>
  <!-- Line plot: x = 90, 156, 222, 288, 354; y(10)=61, y(3)=155.5, y(5)=128.5, y(3)=155.5, y(8)=88 -->
  <polyline points="90,61 156,155.5 222,128.5 288,155.5 354,88" fill="none" stroke="#3B82F6" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
  <g fill="#3B82F6">
    <circle cx="90" cy="61" r="4"/>
    <circle cx="156" cy="155.5" r="4"/>
    <circle cx="222" cy="128.5" r="4"/>
    <circle cx="288" cy="155.5" r="4"/>
    <circle cx="354" cy="88" r="4"/>
  </g>
  <g font-family="Cairo, Arial" font-size="12" fill="#334155" text-anchor="middle">
    <text x="90" y="218">اليوم الأول</text>
    <text x="156" y="218">اليوم الثاني</text>
    <text x="222" y="218">اليوم الثالث</text>
    <text x="288" y="218">اليوم الرابع</text>
    <text x="354" y="218">اليوم الخامس</text>
  </g>
</svg>`;

// Q27 (Page 28): Triangle أ ب ج with midsegment د هـ parallel to ب ج
const Q27_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="205" viewBox="0 0 300 205">
  <rect width="300" height="205" fill="#ffffff"/>
  <polygon points="150,34 228,166 72,166" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <line x1="189" y1="100" x2="111" y2="100" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Parallel arrows pointing left -->
  <polygon points="144,100 155,95 155,105" fill="#0F172A"/>
  <polygon points="144,166 155,161 155,171" fill="#0F172A"/>
  <!-- Equal double ticks on أ د and د ب -->
  <g stroke="#0F172A" stroke-width="2">
    <line x1="162" y1="67" x2="174" y2="60"/>
    <line x1="166" y1="73" x2="178" y2="66"/>
    <line x1="201" y1="133" x2="213" y2="126"/>
    <line x1="205" y1="139" x2="217" y2="132"/>
  </g>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="150" y="24">أ</text>
    <text x="204" y="103">د</text>
    <text x="96" y="103">هـ</text>
    <text x="242" y="175">ب</text>
    <text x="58" y="175">ج</text>
  </g>
</svg>`;

// Q28 (Page 29): Circle center م, 60-degree sector with radius 6 سم, minor circular segment shaded orange
const Q28_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="220" viewBox="0 0 300 220">
  <rect width="300" height="220" fill="#ffffff"/>
  <!-- Center (140, 110), r = 76; chord endpoints at -62 deg (175.7, 42.9) and +28 deg (207.1, 145.7) -->
  <path d="M 175.7 42.9 A 76 76 0 0 1 207.1 145.7 Z" fill="#F59E0B" stroke="#0F172A" stroke-width="2"/>
  <circle cx="140" cy="110" r="76" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="140" y1="110" x2="175.7" y2="42.9" stroke="#0F172A" stroke-width="2"/>
  <line x1="140" y1="110" x2="207.1" y2="145.7" stroke="#0F172A" stroke-width="2"/>
  <line x1="175.7" y1="42.9" x2="207.1" y2="145.7" stroke="#0F172A" stroke-width="2"/>
  <circle cx="140" cy="110" r="3" fill="#0F172A"/>
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="128" y="122">م</text>
    <text x="163" y="102">٦٠°</text>
    <text x="136" y="68">٦ سم</text>
  </g>
</svg>`;

// Q31 (Page 32): Quarterly line chart (٠..٦٠), Q1..Q4
const Q31_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="245" viewBox="0 0 420 245">
  <rect width="420" height="245" fill="#ffffff"/>
  <rect x="48" y="20" width="352" height="174" fill="#ffffff" stroke="#0F172A" stroke-width="1.6"/>
  <!-- Horizontal gridlines: y=20 (60), 49 (50), 78 (40), 107 (30), 136 (20), 165 (10), 194 (0) -> 2.9 px per unit -->
  <g stroke="#94A3B8" stroke-width="1">
    <line x1="48" y1="49" x2="400" y2="49"/>
    <line x1="48" y1="78" x2="400" y2="78"/>
    <line x1="48" y1="107" x2="400" y2="107"/>
    <line x1="48" y1="136" x2="400" y2="136"/>
    <line x1="48" y1="165" x2="400" y2="165"/>
  </g>
  <!-- Vertical quarter dividers: x=136, 224, 312 -->
  <g stroke="#64748B" stroke-width="1.2">
    <line x1="136" y1="20" x2="136" y2="194"/>
    <line x1="224" y1="20" x2="224" y2="194"/>
    <line x1="312" y1="20" x2="312" y2="194"/>
  </g>
  <g font-family="Cairo, Arial" font-size="13" fill="#0F172A" text-anchor="end">
    <text x="41" y="25">٦٠</text>
    <text x="41" y="54">٥٠</text>
    <text x="41" y="83">٤٠</text>
    <text x="41" y="112">٣٠</text>
    <text x="41" y="141">٢٠</text>
    <text x="41" y="170">١٠</text>
    <text x="41" y="199">٠</text>
  </g>
  <!-- Points: (62,50)->49, (88,40)->78, (136,35)->92.5, (162,40)->78, (186,30)->107, (224,35)->92.5, (250,55)->34.5, (274,31)->104.1, (312,25)->121.5, (336,35)->92.5, (376,45)->63.5, (394,58)->25.8 -->
  <polyline points="62,49 88,78 136,92.5 162,78 186,107 224,92.5 250,34.5 274,104.1 312,121.5 336,92.5 376,63.5 394,25.8" fill="none" stroke="#475569" stroke-width="1.8"/>
  <g fill="#0F172A">
    <circle cx="62" cy="49" r="4.5"/>
    <circle cx="88" cy="78" r="4.5"/>
    <circle cx="136" cy="92.5" r="4.5"/>
    <circle cx="162" cy="78" r="4.5"/>
    <circle cx="186" cy="107" r="4.5"/>
    <circle cx="224" cy="92.5" r="4.5"/>
    <circle cx="250" cy="34.5" r="4.5"/>
    <circle cx="274" cy="104.1" r="4.5"/>
    <circle cx="312" cy="121.5" r="4.5"/>
    <circle cx="336" cy="92.5" r="4.5"/>
    <circle cx="376" cy="63.5" r="4.5"/>
    <circle cx="394" cy="25.8" r="4.5"/>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="92" y="218">الربع الأول</text>
    <text x="180" y="218">الربع الثاني</text>
    <text x="268" y="218">الربع الثالث</text>
    <text x="356" y="218">الربع الرابع</text>
  </g>
</svg>`;

// Q32 (Page 33): Two attached right triangles أ ب د (3,4,5) and أ ب ج (∠ب=90, ∠ج=30)
const Q32_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="190" viewBox="0 0 320 190">
  <rect width="320" height="190" fill="#ffffff"/>
  <!-- Right angle at د (262,42) -->
  <rect x="248" y="42" width="14" height="14" fill="#F59E0B" stroke="#0F172A" stroke-width="1.5"/>
  <!-- Right angle at ب (190,42): unit vectors (-0.8, 0.6) and (0.6, 0.8), scaled by 12 -->
  <polygon points="190,42 180.4,49.2 187.6,58.8 197.2,51.6" fill="#F59E0B" stroke="#0F172A" stroke-width="1.5"/>
  <!-- Triangles -->
  <polygon points="62,138 190,42 262,42 262,138" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <line x1="190" y1="42" x2="262" y2="138" stroke="#0F172A" stroke-width="2.2"/>
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="190" y="32">ب</text>
    <text x="266" y="32">د</text>
    <text x="268" y="156">أ</text>
    <text x="50" y="154">ج</text>
    <text x="226" y="35" font-size="14">٤</text>
    <text x="276" y="95" font-size="14">٣</text>
    <text x="102" y="129" font-size="14">٣٠°</text>
  </g>
</svg>`;

// Q34 (Page 35): Two angle diagrams on horizontal straight lines comparing س and ص
const Q34_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="165" viewBox="0 0 380 165">
  <rect width="380" height="165" fill="#ffffff"/>
  <!-- Left diagram (ص) centered at (96, 128) -->
  <line x1="20" y1="128" x2="172" y2="128" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Right angle sector between 45 deg right and 135 deg left -->
  <polygon points="96,128 86,118 96,108 106,118" fill="#F59E0B" stroke="#0F172A" stroke-width="1.3"/>
  <line x1="96" y1="128" x2="96" y2="34" stroke="#0F172A" stroke-width="2"/>
  <line x1="96" y1="128" x2="42" y2="74" stroke="#0F172A" stroke-width="2"/>
  <line x1="96" y1="128" x2="150" y2="74" stroke="#0F172A" stroke-width="2"/>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="58" y="120">ص</text>
    <text x="80" y="98">٣٠°</text>
    <text x="128" y="120">٣٠°</text>
  </g>
  <!-- Right diagram (س) centered at (284, 128) -->
  <line x1="208" y1="128" x2="360" y2="128" stroke="#0F172A" stroke-width="2.2"/>
  <polygon points="284,128 274,118 284,108 294,118" fill="#F59E0B" stroke="#0F172A" stroke-width="1.3"/>
  <line x1="284" y1="128" x2="284" y2="34" stroke="#0F172A" stroke-width="2"/>
  <line x1="284" y1="128" x2="230" y2="74" stroke="#0F172A" stroke-width="2"/>
  <line x1="284" y1="128" x2="338" y2="74" stroke="#0F172A" stroke-width="2"/>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="246" y="120">س</text>
    <text x="268" y="98">٤٥°</text>
    <text x="316" y="120">٤٥°</text>
  </g>
</svg>`;

// Q38 (Page 39): Cross-shaped open box net (5 سم x 5 سم base, 2 سم height flaps)
const Q38_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="225" viewBox="0 0 320 225">
  <rect width="320" height="225" fill="#ffffff"/>
  <!-- Cross net: inner 72x72 from (114,76) to (186,148), flap depth 34 -->
  <polygon points="114,42 186,42 186,76 220,76 220,148 186,148 186,182 114,182 114,148 80,148 80,76 114,76" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <!-- Dimension bars -->
  <g stroke="#64748B" stroke-width="1.3">
    <line x1="114" y1="30" x2="186" y2="30"/>
    <line x1="114" y1="26" x2="114" y2="34"/>
    <line x1="186" y1="26" x2="186" y2="34"/>
    <line x1="234" y1="76" x2="234" y2="148"/>
    <line x1="230" y1="76" x2="238" y2="76"/>
    <line x1="230" y1="148" x2="238" y2="148"/>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="150" y="22">٥ سم</text>
    <text x="256" y="117">٥ سم</text>
    <text x="132" y="65">٢ سم</text>
    <text x="170" y="65">٢ سم</text>
    <text x="203" y="95">٢ سم</text>
    <text x="204" y="140">٢ سم</text>
    <text x="97" y="140">٢ سم</text>
    <text x="132" y="170">٢ سم</text>
    <text x="170" y="170">٢ سم</text>
    <text x="97" y="95">٢ سم</text>
  </g>
</svg>`;

// Q40 (Page 41): Grouped bar chart (رجب، شعبان، رمضان، شوال) with legend
const Q40_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="260" viewBox="0 0 440 260">
  <rect width="440" height="260" fill="#ffffff"/>
  <rect x="12" y="12" width="416" height="236" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Plot: x=58..310, y=30 (240) to 214 (0) -> 184/240 = 0.76667 px per unit -->
  <g stroke="#E2E8F0" stroke-width="1.1">
    <line x1="58" y1="30" x2="310" y2="30"/>
    <line x1="58" y1="53" x2="310" y2="53"/>
    <line x1="58" y1="76" x2="310" y2="76"/>
    <line x1="58" y1="99" x2="310" y2="99"/>
    <line x1="58" y1="122" x2="310" y2="122"/>
    <line x1="58" y1="145" x2="310" y2="145"/>
    <line x1="58" y1="168" x2="310" y2="168"/>
    <line x1="58" y1="191" x2="310" y2="191"/>
  </g>
  <line x1="58" y1="214" x2="310" y2="214" stroke="#94A3B8" stroke-width="1.5"/>
  <g font-family="Cairo, Arial" font-size="12" fill="#475569" text-anchor="end">
    <text x="51" y="34">٢٤٠</text>
    <text x="51" y="57">٢١٠</text>
    <text x="51" y="80">١٨٠</text>
    <text x="51" y="103">١٥٠</text>
    <text x="51" y="126">١٢٠</text>
    <text x="51" y="149">٩٠</text>
    <text x="51" y="172">٦٠</text>
    <text x="51" y="195">٣٠</text>
    <text x="51" y="218">٠</text>
  </g>
  <!-- رجب: 240, 75, 120, 165 -->
  <rect x="68" y="30" width="10" height="184" fill="#3B82F6"/>
  <rect x="79" y="156.5" width="10" height="57.5" fill="#F97316"/>
  <rect x="90" y="122" width="10" height="92" fill="#94A3B8"/>
  <rect x="101" y="87.5" width="10" height="126.5" fill="#EAB308"/>
  <!-- شعبان: 160, 120, 120, 180 -->
  <rect x="130" y="91.3" width="10" height="122.7" fill="#3B82F6"/>
  <rect x="141" y="122" width="10" height="92" fill="#F97316"/>
  <rect x="152" y="122" width="10" height="92" fill="#94A3B8"/>
  <rect x="163" y="76" width="10" height="138" fill="#EAB308"/>
  <!-- رمضان: 240, 150, 150, 120 -->
  <rect x="192" y="30" width="10" height="184" fill="#3B82F6"/>
  <rect x="203" y="99" width="10" height="115" fill="#F97316"/>
  <rect x="214" y="99" width="10" height="115" fill="#94A3B8"/>
  <rect x="225" y="122" width="10" height="92" fill="#EAB308"/>
  <!-- شوال: 200, 120, 160, 75 -->
  <rect x="254" y="60.7" width="10" height="153.3" fill="#3B82F6"/>
  <rect x="265" y="122" width="10" height="92" fill="#F97316"/>
  <rect x="276" y="91.3" width="10" height="122.7" fill="#94A3B8"/>
  <rect x="287" y="156.5" width="10" height="57.5" fill="#EAB308"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="89" y="234">رجب</text>
    <text x="151" y="234">شعبان</text>
    <text x="213" y="234">رمضان</text>
    <text x="275" y="234">شوال</text>
  </g>
  <!-- Legend on right -->
  <g font-family="Cairo, Arial" font-size="12" fill="#334155" text-anchor="end">
    <rect x="394" y="80" width="10" height="10" fill="#3B82F6"/>
    <text x="388" y="89">النفقات</text>
    <rect x="394" y="106" width="10" height="10" fill="#F97316"/>
    <text x="388" y="115">مبيعات حلويات</text>
    <rect x="394" y="132" width="10" height="10" fill="#94A3B8"/>
    <text x="388" y="141">مبيعات فطائر</text>
    <rect x="394" y="158" width="10" height="10" fill="#EAB308"/>
    <text x="388" y="167">مبيعات مخبوزات</text>
  </g>
</svg>`;

// Q43 (Page 44): Regular hexagon on unit interval [٠, ١] of number line ٩..٠
const Q43_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="150" viewBox="0 0 380 150">
  <rect width="380" height="150" fill="#ffffff"/>
  <!-- Ticks at x = 35, 70, 105, 140, 175, 210, 245, 280, 315, 350 for ٩..٠ (step=35) -->
  <line x1="35" y1="100" x2="350" y2="100" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Regular hexagon on [315, 350], side s=35 => dx=17.5, dy=30.3 -->
  <polygon points="315,100 350,100 367.5,69.7 350,39.4 315,39.4 297.5,69.7" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <g stroke="#0F172A" stroke-width="2">
    <line x1="35" y1="92" x2="35" y2="108"/>
    <line x1="70" y1="92" x2="70" y2="108"/>
    <line x1="105" y1="92" x2="105" y2="108"/>
    <line x1="140" y1="92" x2="140" y2="108"/>
    <line x1="175" y1="92" x2="175" y2="108"/>
    <line x1="210" y1="92" x2="210" y2="108"/>
    <line x1="245" y1="92" x2="245" y2="108"/>
    <line x1="280" y1="92" x2="280" y2="108"/>
    <line x1="315" y1="92" x2="315" y2="108"/>
    <line x1="350" y1="92" x2="350" y2="108"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="35" y="130">٩</text>
    <text x="70" y="130">٨</text>
    <text x="105" y="130">٧</text>
    <text x="140" y="130">٦</text>
    <text x="175" y="130">٥</text>
    <text x="210" y="130">٤</text>
    <text x="245" y="130">٣</text>
    <text x="280" y="130">٢</text>
    <text x="315" y="130">١</text>
    <text x="350" y="130">٠</text>
  </g>
</svg>`;

// Q45 (Page 46): Rectangular prism (٥ سم × ٤ سم × ٣ سم) and Cube (٢ سم)
const Q45_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="170" viewBox="0 0 360 170">
  <rect width="360" height="170" fill="#ffffff"/>
  <!-- Rectangular prism on left -->
  <g stroke="#0F172A" stroke-width="2" fill="none" stroke-linejoin="round">
    <rect x="30" y="54" width="110" height="68"/>
    <polyline points="30,54 60,28 170,28 140,54"/>
    <polyline points="170,28 170,96 140,122"/>
    <!-- Cube on right -->
    <rect x="236" y="48" width="68" height="68"/>
    <polyline points="236,48 258,28 326,28 304,48"/>
    <polyline points="326,28 326,96 304,116"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="85" y="144">٥ سم</text>
    <text x="166" y="122">٤ سم</text>
    <text x="195" y="70">٣ سم</text>
    <text x="270" y="138">٢ سم</text>
  </g>
</svg>`;

// Q47 (Page 48): 8-bar chart of organ transplants
const Q47_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="315" viewBox="0 0 460 315">
  <rect width="460" height="315" fill="#ffffff"/>
  <rect x="12" y="12" width="436" height="291" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Plot: x=68..434, y=38 (1600) to 166 (0) -> 128/1600 = 0.08 px per unit -->
  <g stroke="#E2E8F0" stroke-width="1">
    <line x1="68" y1="38" x2="434" y2="38"/>
    <line x1="68" y1="54" x2="434" y2="54"/>
    <line x1="68" y1="70" x2="434" y2="70"/>
    <line x1="68" y1="86" x2="434" y2="86"/>
    <line x1="68" y1="102" x2="434" y2="102"/>
    <line x1="68" y1="118" x2="434" y2="118"/>
    <line x1="68" y1="134" x2="434" y2="134"/>
    <line x1="68" y1="150" x2="434" y2="150"/>
  </g>
  <line x1="68" y1="166" x2="434" y2="166" stroke="#94A3B8" stroke-width="1.5"/>
  <g font-family="Cairo, Arial" font-size="11" fill="#475569" text-anchor="end">
    <text x="61" y="42">١٦٠٠</text>
    <text x="61" y="58">١٤٠٠</text>
    <text x="61" y="74">١٢٠٠</text>
    <text x="61" y="90">١٠٠٠</text>
    <text x="61" y="106">٨٠٠</text>
    <text x="61" y="122">٦٠٠</text>
    <text x="61" y="138">٤٠٠</text>
    <text x="61" y="154">٢٠٠</text>
    <text x="61" y="170">٠</text>
  </g>
  <!-- Bars: 215, 35, 1486, 1251, 405, 247, 90, 10 -->
  <g fill="#3B82F6">
    <rect x="82" y="148.8" width="16" height="17.2"/>
    <rect x="128" y="163.2" width="16" height="2.8"/>
    <rect x="174" y="47.1" width="16" height="118.9"/>
    <rect x="220" y="65.9" width="16" height="100.1"/>
    <rect x="266" y="133.6" width="16" height="32.4"/>
    <rect x="312" y="146.2" width="16" height="19.8"/>
    <rect x="358" y="158.8" width="16" height="7.2"/>
    <rect x="404" y="165" width="16" height="1"/>
  </g>
  <g font-family="Cairo, Arial" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="90" y="143">٢١٥</text>
    <text x="136" y="157">٣٥</text>
    <text x="182" y="42">١٤٨٦</text>
    <text x="228" y="60">١٢٥١</text>
    <text x="274" y="128">٤٠٥</text>
    <text x="320" y="140">٢٤٧</text>
    <text x="366" y="153">٩٠</text>
    <text x="412" y="159">١٠</text>
  </g>
  <g font-family="Cairo, Arial" font-size="11" fill="#334155" text-anchor="end">
    <text x="94" y="178" transform="rotate(-48 94 178)">زراعة كبد ميتين دماغيا</text>
    <text x="140" y="178" transform="rotate(-48 140 178)">زراعة كبد متبرعين</text>
    <text x="186" y="178" transform="rotate(-48 186 178)">زراعة الكلى</text>
    <text x="232" y="178" transform="rotate(-48 232 178)">زراعة كلى ميتين دماغيا</text>
    <text x="278" y="178" transform="rotate(-48 278 178)">زراعة قرنية</text>
    <text x="324" y="178" transform="rotate(-48 324 178)">زراعة صمامات قلبية</text>
    <text x="370" y="178" transform="rotate(-48 370 178)">زراعة قلب</text>
    <text x="416" y="178" transform="rotate(-48 416 178)">زراعة الرئة</text>
  </g>
</svg>`;

// Q48 (Page 49): Grouped bar chart of 20 students' grades in Math vs History
const Q48_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="255" viewBox="0 0 440 255">
  <rect width="440" height="255" fill="#ffffff"/>
  <rect x="12" y="12" width="416" height="231" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Plot: x=86..336, y=30 (10) to 200 (0) -> 17 px per student -->
  <g stroke="#E2E8F0" stroke-width="1.1">
    <line x1="86" y1="30" x2="336" y2="30"/>
    <line x1="86" y1="64" x2="336" y2="64"/>
    <line x1="86" y1="98" x2="336" y2="98"/>
    <line x1="86" y1="132" x2="336" y2="132"/>
    <line x1="86" y1="166" x2="336" y2="166"/>
  </g>
  <line x1="86" y1="200" x2="336" y2="200" stroke="#94A3B8" stroke-width="1.5"/>
  <g font-family="Cairo, Arial" font-size="12" fill="#475569" text-anchor="end">
    <text x="79" y="34">١٠</text>
    <text x="79" y="68">٨</text>
    <text x="79" y="102">٦</text>
    <text x="79" y="136">٤</text>
    <text x="79" y="170">٢</text>
    <text x="79" y="204">٠</text>
  </g>
  <text x="34" y="115" font-family="Cairo, Arial" font-size="12" font-weight="bold" fill="#475569" text-anchor="middle" transform="rotate(-90 34 115)">عدد الطلاب</text>
  <!-- Pairs [التاريخ blue, رياضيات orange] for grades 10, 8, 6, 4, 2 -->
  <!-- Grade 10: 3, 5 -->
  <rect x="98" y="149" width="12" height="51" fill="#3B82F6"/>
  <rect x="112" y="115" width="12" height="85" fill="#F97316"/>
  <!-- Grade 8: 2, 2 -->
  <rect x="148" y="166" width="12" height="34" fill="#3B82F6"/>
  <rect x="162" y="166" width="12" height="34" fill="#F97316"/>
  <!-- Grade 6: 5, 8 -->
  <rect x="198" y="115" width="12" height="85" fill="#3B82F6"/>
  <rect x="212" y="64" width="12" height="136" fill="#F97316"/>
  <!-- Grade 4: 2, 3 -->
  <rect x="248" y="166" width="12" height="34" fill="#3B82F6"/>
  <rect x="262" y="149" width="12" height="51" fill="#F97316"/>
  <!-- Grade 2: 8, 2 -->
  <rect x="298" y="64" width="12" height="136" fill="#3B82F6"/>
  <rect x="312" y="166" width="12" height="34" fill="#F97316"/>
  <!-- Value labels above bars -->
  <g font-family="Cairo, Arial" font-size="11" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="104" y="143">٣</text>
    <text x="118" y="109">٥</text>
    <text x="154" y="160">٢</text>
    <text x="168" y="160">٢</text>
    <text x="204" y="109">٥</text>
    <text x="218" y="58">٨</text>
    <text x="254" y="160">٢</text>
    <text x="268" y="143">٣</text>
    <text x="304" y="58">٨</text>
    <text x="318" y="160">٢</text>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="111" y="222">١٠</text>
    <text x="161" y="222">٨</text>
    <text x="211" y="222">٦</text>
    <text x="261" y="222">٤</text>
    <text x="311" y="222">٢</text>
    <text x="48" y="222" font-size="12" fill="#1E3A8A">الدرجات</text>
  </g>
  <!-- Legend on right -->
  <g font-family="Cairo, Arial" font-size="12" fill="#334155" text-anchor="end">
    <rect x="404" y="100" width="10" height="10" fill="#3B82F6"/>
    <text x="398" y="109">التاريخ</text>
    <rect x="404" y="128" width="10" height="10" fill="#F97316"/>
    <text x="398" y="137">رياضيات</text>
  </g>
</svg>`;

export async function buildGroup32QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    fig4,
    fig7,
    fig11,
    fig14,
    fig15,
    fig16,
    fig18,
    fig24,
    fig27,
    fig28,
    fig31,
    fig32,
    fig34,
    fig38,
    fig40,
    fig43,
    fig45,
    fig47,
    fig48,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q4_SVG, 640, 450),
    svgStringToPngDataUrl(Q7_SVG, 640, 380),
    svgStringToPngDataUrl(Q11_SVG, 640, 380),
    svgStringToPngDataUrl(Q14_SVG, 640, 410),
    svgStringToPngDataUrl(Q15_SVG, 600, 440),
    svgStringToPngDataUrl(Q16_SVG, 600, 440),
    svgStringToPngDataUrl(Q18_SVG, 640, 350),
    svgStringToPngDataUrl(Q24_SVG, 840, 490),
    svgStringToPngDataUrl(Q27_SVG, 600, 410),
    svgStringToPngDataUrl(Q28_SVG, 600, 440),
    svgStringToPngDataUrl(Q31_SVG, 840, 490),
    svgStringToPngDataUrl(Q32_SVG, 640, 380),
    svgStringToPngDataUrl(Q34_SVG, 760, 330),
    svgStringToPngDataUrl(Q38_SVG, 640, 450),
    svgStringToPngDataUrl(Q40_SVG, 880, 520),
    svgStringToPngDataUrl(Q43_SVG, 760, 300),
    svgStringToPngDataUrl(Q45_SVG, 720, 340),
    svgStringToPngDataUrl(Q47_SVG, 920, 630),
    svgStringToPngDataUrl(Q48_SVG, 880, 510),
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
      text: 'قارن بين:\nالقيمة الأولى: كسر{٢٨ + ٧٤٢}{٣٢}\nالقيمة الثانية: كسر{١٤ + ٧٤٢}{١٦}',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: 'نوحد المقامات بضرب القيمة الثانية بسطاً ومقاماً في ٢ (أو بالضرب التبادلي):\n• القيمة الأولى: كسر{٢٨ + ٧٤٢}{٣٢}\n• القيمة الثانية: كسر{٢(١٤ + ٧٤٢)}{٣٢} = كسر{٢٨ + ٢ × ٧٤٢}{٣٢}.\nبما أن البسط في القيمة الثانية أكبر والمقامين متساويان وموجبان، فإن القيمة الثانية أكبر.',
    },
    {
      num: '٢',
      page: 3,
      text: 'العدد ١٣ عدد أولي، وإذا قلبت خاناته يصبح أيضاً أولي، كم عدد أقل من ٥٠ له نفس الخاصية؟',
      choices: ['٤', '٥', '٦', '٩'],
      ans: 1,
      exp: 'نحصر الأعداد الأولية المكونة من خانتين وأقل من ٥٠ والتي يبقى مقلوبها أولياً (الأعداد التي تبدأ بأرقام فردية غير ٥):\n• ١١ ← ١١ (أولي)\n• ١٣ ← ٣١ (أولي)\n• ١٧ ← ٧١ (أولي)\n• ٣١ ← ١٣ (أولي)\n• ٣٧ ← ٧٣ (أولي)\n(بينما ١٩←٩١=٧×١٣، ٢٣←٣٢، ٢٩←٩٢، ٤١←١٤، ٤٣←٣٤، ٤٧←٧٤ كلها غير أولية بعد قلبها).\nإذاً عددها = ٥ أعداد.',
    },
    {
      num: '٣',
      page: 4,
      text: 'فاز فريق بـ ٦٠٪ من المباريات التي لعبها، وتبقى له ١٥ مباراة ويريد الفوز بـ ٦٠٪ من اجمالي المباريات، كم مباراة يمكن أن يخسرها من المباريات المتبقية؟',
      choices: ['٦', '٧', '٨', '٩'],
      ans: 0,
      exp: 'بما أنه فاز بنسبة ٦٠٪ من المباريات السابقة ويريد أن تظل نسبة فوزه الإجمالية ٦٠٪، فعليه أن يفوز بنسبة ٦٠٪ من المباريات المتبقية أيضاً، ويسمح له بخسارة النسبة المكملة ٤٠٪ من المباريات المتبقية:\nعدد المباريات التي يمكن خسارتها = كسر{٤٠}{١٠٠} × ١٥ = كسر{٦٠٠}{١٠٠} = ٦ مباريات.',
    },
    {
      num: '٤',
      page: 5,
      text: 'ل ج محور تماثل، قارن بين:\nالقيمة الأولى: ق (ل م ب)\nالقيمة الثانية: ق (ن ب د)',
      fig: fig4,
      figType: 'geometry',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'بما أن ل ج محور تماثل للشكل، فإن الزاويتين المتناظرتين حوله متساويتان:\n• ق (ل م ب) = ق (ل ن ب) = ٨٠°.\n• ق (ن ب د) = ق (م ب أ) = ٥٠°.\nبما أن ٨٠° > ٥٠°، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٥',
      page: 6,
      text: 'إذا كان ٩^{س} = ٢٥ ، أوجد قيمة ٣^{س} ؟',
      choices: ['٣', '٤', '٥', '٦'],
      ans: 2,
      exp: 'نكتب ٩ على صورة ٣^{٢}:\n(٣^{٢})^{س} = ٢٥ ← (٣^{س})^{٢} = ٢٥.\nبأخذ الجذر التربيعي للطرفين (والدالة الأسية موجبة دائماً):\n٣^{س} = جذر{٢٥} = ٥.',
    },
    {
      num: '٦',
      page: 7,
      text: 'أوجد قيمة (٢ + جذر{٣}) (٢ - جذر{٣}) ؟',
      choices: ['٠', '١', '٢', '٣'],
      ans: 1,
      exp: 'بتطبيق متطابقة الفرق بين مربعين (أ + ب)(أ - ب) = أ^{٢} - ب^{٢}:\n(٢ + جذر{٣})(٢ - جذر{٣}) = ٢^{٢} - (جذر{٣})^{٢} = ٤ - ٣ = ١.',
    },
    {
      num: '٧',
      page: 8,
      text: 'قارن بين:\nالقيمة الأولى: ١٠\nالقيمة الثانية: س',
      fig: fig7,
      figType: 'geometry',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'الزاويتان متقابلتان بالرأس فهما متساويتان:\n٣ س + ١٥ = ٤٠ ← ٣ س = ٤٠ - ١٥ = ٢٥ ← س = كسر{٢٥}{٣} = ٨ كسر{١}{٣}.\nبما أن ١٠ > ٨ كسر{١}{٣}، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٨',
      page: 9,
      text: 'أحمد يسير مشياً من منزله إلى المدرسة في ٣٠ دقيقة وبالدراجة في ١٠ دقائق، فإذا ذهب إلى المدرسة بالدراجة لمدة ٦ دقائق، ما المدة التي يكملها مشياً؟',
      choices: ['١٠', '١٢', '١٤', '١٨'],
      ans: 1,
      exp: 'قطع بالدراجة ٦ دقائق من أصل ١٠ دقائق، أي قطع كسر{٦}{١٠} المسافة.\nالمتبقي من المسافة = ١ - كسر{٦}{١٠} = كسر{٤}{١٠} المسافة.\nالمدة اللازمة لإكمال المتبقي مشياً = كسر{٤}{١٠} × ٣٠ = ٤ × ٣ = ١٢ دقيقة.',
    },
    {
      num: '٩',
      page: 10,
      text: 'قارن بين:\nالقيمة الأولى: س^{٢} + ١\nالقيمة الثانية: ٢ س + ١',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 3,
      exp: 'نجرب قيماً مختلفة لـ س:\n• عند س = ٠: القيمة الأولى = ١، القيمة الثانية = ١ (متساويتان).\n• عند س = ١: القيمة الأولى = ٢، القيمة الثانية = ٣ (الثانية أكبر).\n• عند س = ٣: القيمة الأولى = ١٠، القيمة الثانية = ٧ (الأولى أكبر).\nبما أن النتيجة تختلف باختلاف قيمة س، فإن المعطيات غير كافية.',
    },
    {
      num: '١٠',
      page: 11,
      text: 'إذا كان س عدد زوجي، فأي الآتي فردي؟',
      choices: ['٣ (س - ١)', '٢ (س + ٣)', '٣ (س - ٢)', '٢ (س - ١)'],
      ans: 0,
      exp: 'نختبر بالتعويض بعدد زوجي مثل س = ٢:\n• (أ) ٣ (٢ - ١) = ٣ × ١ = ٣ (عدد فردي).\n• (ب) ٢ (٢ + ٣) = ١٠ (زوجي).\n• (ج) ٣ (٢ - ٢) = ٠ (زوجي).\n• (د) ٢ (٢ - ١) = ٢ (زوجي).\n(لأن زوجي - ١ = فردي، وفردي × فردي = فردي).',
    },
    {
      num: '١١',
      page: 12,
      text: 'أوجد قيمة س + ص',
      fig: fig11,
      figType: 'geometry',
      choices: ['٦٠', '٩٠', '١٠٠', '١٢٠'],
      ans: 1,
      exp: '• على القطر المستقيم تقع الزاوية ١٢٠°، فتكون الزاوية المكملة لها داخل المثلث المتطابق الضلعين = ١٨٠° - ١٢٠° = ٦٠°.\n• وبما أن ضلعي المثلث متطابقان وزاوية الرأس = ٦٠°، فهو متطابق الأضلاع وتكون س = ٦٠°.\n• في المثلث السفلي مجموع الزوايا = ١٨٠°، إذاً ص = ١٨٠° - (١٠٠° + ٥٠°) = ٣٠°.\n• المطلوب: س + ص = ٦٠ + ٣٠ = ٩٠°.',
    },
    {
      num: '١٢',
      page: 13,
      text: 'إذا كان باقي قسمة س على ١٠ يساوي ٩، ما باقي قسمة س على ٥؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 3,
      exp: 'لنفترض قيمة تحقق الشرط مثل س = ١٩ (١٩ ÷ ١٠ = ١ والباقي ٩).\nنقسم ١٩ على ٥: ١٩ ÷ ٥ = ٣ (٣ × ٥ = ١٥) والباقي ٤.\n(أو مباشرة: باقي القسمة على ٥ هو باقي قسمة ٩ على ٥ ويساوي ٤).',
    },
    {
      num: '١٣',
      page: 14,
      text: 'كم عدد المئات في العدد ١٠٠٥٨؟',
      choices: ['٥', '٨٥', '١٠٠', '١٠٠٥'],
      ans: 2,
      exp: 'لإيجاد عدد المئات في أي عدد صحيح نقسمه على ١٠٠ ونأخذ الجزء الصحيح (أو نحذف أول خانتين من اليمين):\nكسر{١٠٠٥٨}{١٠٠} = ١٠٠,٥٨ ← يوجد ١٠٠ مئة.',
    },
    {
      num: '١٤',
      page: 15,
      text: 'أوجد قيمة س؟',
      fig: fig14,
      figType: 'geometry',
      choices: ['٢٦', '٥٤', '٦٤', '٧٤'],
      ans: 0,
      exp: 'الزاويتان القائمتان المتعاقبتان في الدرج تجعلان الخط الأفقي العلوي موازياً للخط الأفقي السفلي.\nوبالتبادل الخارجي على القاطع المائل (أو التناظر ثم التقابل بالرأس):\nس = ٢٦°.',
    },
    {
      num: '١٥',
      page: 16,
      text: 'أوجد مساحة المنطقة س؟',
      fig: fig15,
      figType: 'geometry',
      choices: ['٥', '٧,٥', '٩', '١٠,٥'],
      ans: 1,
      exp: 'من فيثاغورس في المثلث القائم السفلي (ضلعا القائمة ٣ و ٤): الوتر = ٥.\nمن علامة التطابق على الضلع العمودي العلوي، طول الجزء العلوي = ٥ أيضاً.\nإذن ارتفاع المثلث الكبير الكامل = ٤ + ٥ = ٩، وقاعدته = ٣.\n• مساحة المثلث الكبير = كسر{١}{٢} × ٣ × ٩ = ١٣,٥.\n• مساحة المثلث السفلي = كسر{١}{٢} × ٣ × ٤ = ٦.\n• مساحة المنطقة س = ١٣,٥ - ٦ = ٧,٥ (أو مباشرة: كسر{١}{٢} × ٣ × ٥ = ٧,٥).',
    },
    {
      num: '١٦',
      page: 17,
      text: 'في الشكل التالي:\nدائرة مركزها م، ونصف قطرها ٤ سم\nكم سنتيمتراً مربعاً مساحة الجزء المظلل؟',
      fig: fig16,
      figType: 'geometry',
      choices: ['١٢ ط', '١٠ ط', '٦ ط', '٤ ط'],
      ans: 3,
      exp: 'الزاوية المركزية للجزء غير المظلل العلوي = ١٣٥°، فتكون زاوية كل قطاع مظلل مكملة لها على المستقيم:\n١٨٠° - ١٣٥° = ٤٥°.\nمجموع زوايا الجزأين المظللين = ٤٥° + ٤٥° = ٩٠°، وهو يمثل ربع الدائرة (كسر{٩٠}{٣٦٠} = كسر{١}{٤}).\nمساحة المظلل = كسر{١}{٤} × ط × نق^{٢} = كسر{١}{٤} × ط × ٤^{٢} = كسر{١٦}{٤} ط = ٤ ط.',
    },
    {
      num: '١٧',
      page: 18,
      text: 'إذا كان طول نصف قطر أسطوانة ١ سم وتدحرجت ٢٢ سم قارن بين:\nالقيمة الأولى: عدد لفات الأسطوانة\nالقيمة الثانية: ١١',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: 'محيط قاعدة الأسطوانة = ٢ ط نق = ٢ × ط × ١ = ٢ ط سم.\nعدد اللفات = كسر{المسافة}{المحيط} = كسر{٢٢}{٢ ط} = كسر{١١}{ط}.\nبما أن ط ≈ ٣,١٤ > ١، فإن كسر{١١}{ط} < ١١ (نحو ٣,٥ لفة).\nإذاً القيمة الثانية (١١) أكبر.',
    },
    {
      num: '١٨',
      page: 19,
      text: 'حديقة مستطيلة الشكل وطولها يساوي عرضها زائد ٥ ويراد احاطة الحديقة من الخارج بحوض زهور عرضه ٢ م ومساحة حوض الزهور = ١٠٠ م^{٢}، ما طول الحديقة؟',
      fig: fig18,
      figType: 'geometry',
      choices: ['١٢', '١٣', '١٤', '١٥'],
      ans: 1,
      exp: 'إذا كان طول الحديقة = ل، فإن عرضها = ل - ٥.\nإحاطة الحديقة بحوض عرضه ٢ م من كل جهة تضيف ٤ م إلى الطول والعرض، فيكون بُعدا المستطيل الخارجي: (ل + ٤) و (ل - ١).\nبالتجريب بالخيار (ب) ل = ١٣:\n• مساحة الحديقة الداخلية = ١٣ × ٨ = ١٠٤ م^{٢}.\n• مساحة المستطيل الخارجي = ١٧ × ١٢ = ٢٠٤ م^{٢}.\n• مساحة حوض الزهور = ٢٠٤ - ١٠٤ = ١٠٠ م^{٢} (يطابق المعطى).\nإذاً طول الحديقة = ١٣ م.',
    },
    {
      num: '١٩',
      page: 20,
      text: 'منزل سعره عام ٢٠٠٤ يساوي ٦٠٠,٠٠٠ ريال وكل عام يقل سعره ٥٪ وبيع المنزل بمبلغ ٥١٤٤٢٥ ريال، ما العام الذي بيع فيه المنزل؟',
      choices: ['٢٠٠٥', '٢٠٠٦', '٢٠٠٧', '٢٠٠٨'],
      ans: 2,
      exp: 'نحسب السعر بعد خصم ٥٪ في كل عام:\n• عام ٢٠٠٥: ٦٠٠,٠٠٠ - (٥٪ × ٦٠٠,٠٠٠) = ٦٠٠,٠٠٠ - ٣٠,٠٠٠ = ٥٧٠,٠٠٠ ريال.\n• عام ٢٠٠٦: ٥٧٠,٠٠٠ - (٥٪ × ٥٧٠,٠٠٠) = ٥٧٠,٠٠٠ - ٢٨,٥٠٠ = ٥٤١,٥٠٠ ريال.\n• عام ٢٠٠٧: ٥٤١,٥٠٠ - (٥٪ × ٥٤١,٥٠٠) = ٥٤١,٥٠٠ - ٢٧,٠٧٥ = ٥١٤,٤٢٥ ريال.\nإذاً بيع المنزل في عام ٢٠٠٧.',
    },
    {
      num: '٢٠',
      page: 21,
      text: 'إذا كان (س - ١)^{٣} = ٢٧ ، أوجد قيمة س؟',
      choices: ['٢', '٣', '٤', '٥'],
      ans: 2,
      exp: 'بأخذ الجذر التكعيبي للطرفين:\nس - ١ = ٣ ← س = ٣ + ١ = ٤.',
    },
    {
      num: '٢١',
      page: 22,
      text: 'إذا كان كسر{٤}{٥} س = ١٢ ، أوجد قيمة س؟',
      choices: ['١٢', '١٣', '١٥', '١٧'],
      ans: 2,
      exp: 'بضرب الطرفين في مقلوب الكسر كسر{٥}{٤}:\nس = ١٢ × كسر{٥}{٤} = ٣ × ٥ = ١٥.',
    },
    {
      num: '٢٢',
      page: 23,
      text: 'قارن بين:\nالقيمة الأولى: ١٠٠٠٠\nالقيمة الثانية: كسر{(٩٩٩٩)^{٢}}{١٠٠٠٠}',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 0,
      exp: 'بالضرب التبادلي (أو ضرب القيمتين في ١٠٠٠٠):\n• القيمة الأولى × ١٠٠٠٠ = ١٠٠٠٠ × ١٠٠٠٠ = ١٠٠,٠٠٠,٠٠٠\n• القيمة الثانية × ١٠٠٠٠ = ٩٩٩٩ × ٩٩٩٩\nبما أن ١٠٠٠٠ × ١٠٠٠٠ > ٩٩٩٩ × ٩٩٩٩، فإن القيمة الأولى أكبر.',
    },
    {
      num: '٢٣',
      page: 24,
      text: 'إذا كان قطعة جليد حجمها ٣٥,٦ وبعد ثانية تذوب ويصبح حجمها ٣٥,٤، كم يصبح حجمها بعد ٨ ثواني؟',
      choices: ['٣٣,٨', '٣٤', '٣٥', '٣٥,٢'],
      ans: 1,
      exp: 'مقدار الذوبان في الثانية الواحدة = ٣٥,٦ - ٣٥,٤ = ٠,٢.\nمقدار الذوبان بعد ٨ ثوانٍ = ٨ × ٠,٢ = ١,٦.\nحجم قطعة الجليد بعد ٨ ثوانٍ = ٣٥,٦ - ١,٦ = ٣٤.',
    },
    {
      num: '٢٤',
      page: 25,
      text: 'ما اليوم الأعلى من حيث الإنتاج.',
      fig: fig24,
      figType: 'graph',
      choices: ['الأول', 'الثاني', 'الثالث', 'الرابع'],
      ans: 0,
      exp: 'من الرسم البياني الخطي نلاحظ أن أعلى نقطة تقابل «اليوم الأول» وقيمتها ١٠، وهو الأعلى بين جميع الأيام.',
    },
    {
      num: '٢٥',
      page: 26,
      text: 'لدينا خيط قُسم إلى قسمين متساويين، وصُنع منهما مربعين مجموع مساحتيهما ٢٠٠ سم^{٢}، ما طول الخيط؟',
      choices: ['٢٠', '٤٠', '٨٠', '١٠٠'],
      ans: 2,
      exp: 'بما أن المربعين متساويان ومجموع مساحتيهما ٢٠٠ سم^{٢}:\nمساحة المربع الواحد = كسر{٢٠٠}{٢} = ١٠٠ سم^{٢}.\nطول ضلع المربع الواحد = جذر{١٠٠} = ١٠ سم.\nمحيط المربع الواحد = ٤ × ١٠ = ٤٠ سم.\nطول الخيط الكامل = ٤٠ + ٤٠ = ٨٠ سم.',
    },
    {
      num: '٢٦',
      page: 27,
      text: 'إذا كان مع فيصل وفهد ١٦ ريال وفيصل يزيد عن فهد بريالين، كم المبلغ الذي مع فهد؟',
      choices: ['٦', '٧', '٨', '٩'],
      ans: 1,
      exp: 'نطرح الزيادة أولاً ثم نقسم الباقي بالتساوي:\n١٦ - ٢ = ١٤ ريالاً.\nالمبلغ الذي مع فهد = كسر{١٤}{٢} = ٧ ريالات.\n(للتأكد: فهد = ٧، فيصل = ٩، المجموع = ١٦).',
    },
    {
      num: '٢٧',
      page: 28,
      text: 'إذا كان مساحة △ أ د هـ = ١٠، ما مساحة △ أ ب ج؟',
      fig: fig27,
      figType: 'geometry',
      choices: ['١٠', '٢٠', '٣٠', '٤٠'],
      ans: 3,
      exp: 'بما أن د هـ يوازي ب ج و أ د = د ب، فإن المثلثين △ أ د هـ و △ أ ب ج متشابهان بنسبة تشابه كسر{أ د}{أ ب} = كسر{١}{٢}.\nنسبة المساحتين تساوي مربع نسبة التشابه = (كسر{١}{٢})^{٢} = كسر{١}{٤}.\nمساحة △ أ ب ج = ٤ × ١٠ = ٤٠.',
    },
    {
      num: '٢٨',
      page: 29,
      text: 'أوجد مساحة الجزء المظلل؟',
      fig: fig28,
      figType: 'geometry',
      choices: ['٣٦ ط - ٩ جذر{٣}', '٣٦ ط - ٦ جذر{٣}', '٦ ط - ٩ جذر{٣}', '٦ ط - ٣ جذر{٣}'],
      ans: 2,
      exp: '• مساحة القطاع الدائري (زاويته ٦٠° ونصف قطره ٦ سم) = كسر{٦٠}{٣٦٠} × ط × ٦^{٢} = كسر{١}{٦} × ٣٦ ط = ٦ ط.\n• المثلث الأبيض متطابق الضلعين (كل منهما ٦ سم) وزاوية رأسه ٦٠° فهو مثلث متطابق الأضلاع طول ضلعه ٦ سم.\n• مساحة المثلث المتطابق الأضلاع = كسر{جذر{٣}}{٤} × ٦^{٢} = كسر{٣٦ جذر{٣}}{٤} = ٩ جذر{٣}.\n• مساحة الجزء المظلل = مساحة القطاع - مساحة المثلث = ٦ ط - ٩ جذر{٣}.',
    },
    {
      num: '٢٩',
      page: 30,
      text: 'إذا كان س، ص أعداد صحيحة موجبة، س ≠ ص، إذا كان س^{ص} = ص^{س}، أوجد قيمة س + ص ؟',
      choices: ['٦', '٧', '٨', '٩'],
      ans: 0,
      exp: 'العددان الصحيحان الموجبان المختلفان الوحيدان اللذان يحققان س^{ص} = ص^{س} هما ٢ و ٤:\n٢^{٤} = ١٦ و ٤^{٢} = ١٦.\nإذاً س + ص = ٢ + ٤ = ٦.',
    },
    {
      num: '٣٠',
      page: 31,
      text: 'أوجد قيمة\nنصف الثلث + ثلث الربع + ربع الخمس',
      choices: ['كسر{١}{٣٨}', 'كسر{٣}{١٠}', 'كسر{٣}{٣٨}', 'كسر{٥}{١٠}'],
      ans: 1,
      exp: '• نصف الثلث = كسر{١}{٢} × كسر{١}{٣} = كسر{١}{٦}\n• ثلث الربع = كسر{١}{٣} × كسر{١}{٤} = كسر{١}{١٢}\n• ربع الخمس = كسر{١}{٤} × كسر{١}{٥} = كسر{١}{٢٠}\nنوحد المقامات على ٦٠:\nكسر{١٠}{٦٠} + كسر{٥}{٦٠} + كسر{٣}{٦٠} = كسر{١٨}{٦٠} = كسر{٣}{١٠}.',
    },
    {
      num: '٣١',
      page: 32,
      text: 'ما متوسط الربع الثاني؟',
      fig: fig31,
      figType: 'graph',
      choices: ['٣٠', '٣٥', '٤٠', '٤٥'],
      ans: 1,
      exp: 'النقاط الواقعة في فترة الربع الثاني على الرسم هي: ٣٥، ٤٠، ٣٠، ٣٥.\nالمتوسط = كسر{٣٥ + ٤٠ + ٣٠ + ٣٥}{٤} = كسر{١٤٠}{٤} = ٣٥.',
    },
    {
      num: '٣٢',
      page: 33,
      text: 'في الشكل المجاور . أوجد طول أ ج؟',
      fig: fig32,
      figType: 'geometry',
      choices: ['٦', '٨', '١٠', '١٢'],
      ans: 2,
      exp: '• في المثلث القائم أ ب د (ضلعا القائمة ٣ و ٤): من ثلاثية فيثاغورس المشهورة يكون الوتر أ ب = ٥.\n• في المثلث القائم أ ب ج (قائم في ب، وقياس زاوية ج = ٣٠°): الضلع أ ب مقابل للزاوية ٣٠° فيساوي نصف الوتر أ ج.\n• إذاً أ ج = ٢ × أ ب = ٢ × ٥ = ١٠.',
    },
    {
      num: '٣٣',
      page: 34,
      text: 'إذا كان س^{ن} × س^{ن} × س^{ن} × س^{ن} = س^{٨} ، أوجد قيمة ن؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 1,
      exp: 'عند ضرب الأساسات المتشابهة نجمع الأسس:\nس^{ن + ن + ن + ن} = س^{٨} ← س^{٤ ن} = س^{٨}.\nتساوى الأساسان، إذاً ٤ ن = ٨ ← ن = ٢.',
    },
    {
      num: '٣٤',
      page: 35,
      text: 'قارن بين:\nالقيمة الأولى: س\nالقيمة الثانية: ص',
      fig: fig34,
      figType: 'geometry',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: 'مجموع الزوايا على الخط المستقيم = ١٨٠°:\n• في الشكل الأيمن: س + ٩٠° + ٤٥° = ١٨٠° ← س = ١٨٠° - ١٣٥° = ٤٥°.\n• في الشكل الأيسر: ص + ٩٠° + ٣٠° = ١٨٠° ← ص = ١٨٠° - ١٢٠° = ٦٠°.\nبما أن ٦٠° > ٤٥°، فإن القيمة الثانية أكبر.',
    },
    {
      num: '٣٥',
      page: 36,
      text: 'إذا كان صفر > س > ص، قارن بين:\nالقيمة الأولى: س^{س}\nالقيمة الثانية: ص^{س}',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 3,
      exp: 'الشرط يعني أن س و ص عددان سالبان حيث ص < س < ٠ (نختار قيماً مختلفة):\n• إذا كان س = -١، ص = -٢:\n  القيمة الأولى: (-١)^{-١} = -١، القيمة الثانية: (-٢)^{-١} = -كسر{١}{٢} (الثانية أكبر).\n• إذا كان س = -٢، ص = -٣:\n  القيمة الأولى: (-٢)^{-٢} = كسر{١}{٤}، القيمة الثانية: (-٣)^{-٢} = كسر{١}{٩} (الأولى أكبر).\nبما أن النتيجة تختلف، فإن المعطيات غير كافية.',
    },
    {
      num: '٣٦',
      page: 37,
      text: 'اشترى شخص عدد من اللوحات بمبلغ ٤٠٠٠ ريال وصرف على طلاء اللوحة الواحدة ٢٠ ريال، وباع اللوحات بمبلغ ٧٢٠٠ ريال بمكسب ٢٠ ريال لكل لوحة، ما عدد اللوحات؟',
      choices: ['٦٠', '٨٠', '١٠٠', '١٢٠'],
      ans: 1,
      exp: 'نجرب الخيار (ب) ٨٠ لوحة (أو بالمعادلة: ٤٠٠٠ + ٢٠ ن + ٢٠ ن = ٧٢٠٠ ← ٤٠ ن = ٣٢٠٠ ← ن = ٨٠):\n• تكلفة الشراء = ٤٠٠٠ ريال.\n• تكلفة الطلاء = ٨٠ × ٢٠ = ١٦٠٠ ريال ← التكلفة الإجمالية = ٥٦٠٠ ريال.\n• المكسب الكلي = ٨٠ × ٢٠ = ١٦٠٠ ريال.\n• سعر البيع = ٥٦٠٠ + ١٦٠٠ = ٧٢٠٠ ريال (يطابق المعطى).',
    },
    {
      num: '٣٧',
      page: 38,
      text: 'ما العدد الذي ثلثه يساوي كسر{١٦}{٣} ؟',
      choices: ['كسر{٣}{١٦}', 'كسر{٤}{٣}', 'كسر{١٦}{٣}', '١٦'],
      ans: 3,
      exp: 'كسر{١}{٣} × س = كسر{١٦}{٣}.\nبالضرب في ٣: س = ١٦.',
    },
    {
      num: '٣٨',
      page: 39,
      text: 'ما حجم الصندوق؟',
      fig: fig38,
      figType: 'geometry',
      choices: ['٢٥', '٥٠', '٧٠', '١٠٠'],
      ans: 1,
      exp: 'عند طي جوانب الشبكة يتكون صندوق (متوازي مستطيلات) أبعاده:\nالطول = ٥ سم، العرض = ٥ سم، الارتفاع = ٢ سم.\nحجم الصندوق = الطول × العرض × الارتفاع = ٥ × ٥ × ٢ = ٥٠ سم^{٣}.',
    },
    {
      num: '٣٩',
      page: 40,
      text: 'إذا كان أ < ب، قارن بين:\nالقيمة الأولى: ٣^{أ}\nالقيمة الثانية: ٣^{ب}',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: 'الدالة الأسية التي أساسها ٣ (أكبر من ١) هي دالة متزايدة دائماً لجميع الأعداد الحقيقية (سواء كانت موجبة أو صفراً أو سالبة):\nبما أن أ < ب، فإن ٣^{أ} < ٣^{ب} دائماً.\n(مثال: أ = -٢، ب = -١ ← ٣^{-٢} = كسر{١}{٩} < ٣^{-١} = كسر{١}{٣}).\nإذاً القيمة الثانية أكبر.',
    },
    {
      num: '٤٠',
      page: 41,
      text: 'في الشكل المجاور في أي شهر تمثل النفقات ثلثي مجموع مبيعات الأصناف الثلاثة الأخرى؟',
      fig: fig40,
      figType: 'graph',
      choices: ['رجب', 'شعبان', 'رمضان', 'جماد الأول'],
      ans: 0,
      exp: 'نختبر شهر رجب من الأعمدة:\n• النفقات = ٢٤٠\n• مجموع مبيعات الأصناف الثلاثة = ٧٥ + ١٢٠ + ١٦٥ = ٣٦٠.\n• ثلثا المجموع = كسر{٢}{٣} × ٣٦٠ = ٢ × ١٢٠ = ٢٤٠ (يساوي النفقات تماماً).\nإذاً الشهر هو رجب.',
    },
    {
      num: '٤١',
      page: 42,
      text: 'إذا كان س عدد صحيح، فأي مما يلي يمكن أن يكون قيمة س^{٣} ؟',
      choices: ['٢,٧ × ١٠^{١١}', '٢,٧ × ١٠^{١٢}', '٢,٧ × ١٠^{١٣}', '٢,٧ × ١٠^{١٤}'],
      ans: 2,
      exp: 'يجب أن يكون العدد مكعباً كاملاً لعدد صحيح. نحول ٢,٧ إلى ٢٧ (= ٣^{٣}) بسحب عشرة من الأس:\n٢,٧ × ١٠^{١٣} = ٢٧ × ١٠^{١٢} = ٣^{٣} × (١٠^{٤})^{٣} = (٣ × ١٠^{٤})^{٣}.\nأما بقية الخيارات فأس العشرة فيها بعد التحويل (١٠، ١١، ١٣) لا يقبل القسمة على ٣.',
    },
    {
      num: '٤٢',
      page: 43,
      text: 'ما وسيط القيم:\n٥,٩ ، ٥ كسر{٣}{٤} ، ٥ كسر{٧}{٨} ، ٥ كسر{١}{٢} ، ٥ كسر{١}{٤}',
      choices: ['٥ كسر{١}{٤}', '٥ كسر{١}{٢}', '٥ كسر{٣}{٤}', '٥ كسر{٧}{٨}'],
      ans: 2,
      exp: 'جميع الأعداد عددها الصحيح ٥، لذا نرتبها تصاعدياً بمقارنة الأجزاء الكسرية:\n• ٥ كسر{١}{٤} (٥,٢٥)\n• ٥ كسر{١}{٢} (٥,٥٠)\n• ٥ كسر{٣}{٤} (٥,٧٥)\n• ٥ كسر{٧}{٨} (٥,٨٧٥)\n• ٥,٩ (٥,٩٠)\nالوسيط هو القيمة الثالثة الوسطى = ٥ كسر{٣}{٤}.',
    },
    {
      num: '٤٣',
      page: 44,
      text: 'خيط طوله ٩٠، كم مرة يمكن لفه حول السداسي المنتظم بالشكل؟',
      fig: fig43,
      figType: 'geometry',
      choices: ['١٢', '١٣', '١٤', '١٥'],
      ans: 3,
      exp: 'من خط الأعداد، ضلع السداسي المنتظم يمتد من ٠ إلى ١، أي طول ضلعه = ١.\nمحيط السداسي المنتظم = ٦ × ١ = ٦.\nعدد مرات اللف = كسر{٩٠}{٦} = ١٥ مرة.',
    },
    {
      num: '٤٤',
      page: 45,
      text: 'إذا كان سعر ٢ دفتر + سعر ٥ أقلام = سعر ٤ دفتر.\nقارن بين:\nالقيمة الأولى: سعر ٣ أقلام\nالقيمة الثانية: سعر ٢ دفتر',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: 'بطرح سعر ٢ دفتر من الطرفين:\nسعر ٥ أقلام = سعر ٢ دفتر.\nبالتالي القيمة الثانية (سعر ٢ دفتر = سعر ٥ أقلام) أكبر من القيمة الأولى (سعر ٣ أقلام).',
    },
    {
      num: '٤٥',
      page: 46,
      text: 'قارن بين:\nالقيمة الأولى: حجم المكعب\nالقيمة الثانية: ثلث حجم متوازي المستطيلات',
      fig: fig45,
      figType: 'geometry',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: '• القيمة الأولى (حجم المكعب) = ٢ × ٢ × ٢ = ٨ سم^{٣}.\n• القيمة الثانية (ثلث حجم متوازي المستطيلات) = كسر{١}{٣} × (٥ × ٤ × ٣) = ٥ × ٤ = ٢٠ سم^{٣}.\nبما أن ٢٠ > ٨، فإن القيمة الثانية أكبر.',
    },
    {
      num: '٤٦',
      page: 47,
      text: 'إذا كان ١٠٠ مل من عصير الرمان به (٨٥) سعر حراري و ١٠٠ مل من الكولا به (١١٠) سعر حراري. قارن بين:\nالقيمة الأولى: عدد السعرات الحرارية في (١٠٠ مل عصير الرمان)\nالقيمة الثانية: عدد السعرات الحرارية في (١٠٠ مل عصير برتقال + ١٠٠ مل للكولا)',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      ans: 1,
      exp: '• القيمة الأولى = ٨٥ سعراً حرارياً.\n• القيمة الثانية تضم ١٠٠ مل كولا (١١٠ سعراً حرارياً) مضافاً إليها سعرات عصير البرتقال (قيمة موجبة).\nبما أن ١١٠ + (سعرات البرتقال) > ٨٥ دائماً، فإن القيمة الثانية أكبر.',
    },
    {
      num: '٤٧',
      page: 48,
      text: 'أي الآتي صحيح؟',
      fig: fig47,
      figType: 'graph',
      choices: [
        'زراعة القرنية أكبر من زراعة الرئة والقلب والكبد',
        'زراعة القرنية أصغر من زراعة الرئة والقلب والصمامات القلبية',
        'زراعة القرنية أكبر من الصمامات القلبية والكلى',
        'زراعة القرنية أكبر من زراعة الرئة والكلى',
      ],
      ans: 0,
      exp: 'من الرسم البياني:\n• زراعة القرنية = ٤٠٥.\n• مجموع زراعة الرئة (١٠) + القلب (٩٠) + الكبد (٢١٥ + ٣٥ = ٢٥٠) = ١٠ + ٩٠ + ٢٥٠ = ٣٥٠.\nبما أن ٤٠٥ > ٣٥٠ (وكذلك ٤٠٥ > ١٠ + ٩٠ + ٢١٥ = ٣١٥)، فإن الخيار (أ) صحيح.',
    },
    {
      num: '٤٨',
      page: 49,
      text: 'الشكل المجاور يبين درجات ٢٠ طالب في مادتي الرياضيات والتاريخ والدرجة العظمى ١٠ والدرجة الصغرى ٥، فمن الرسم نستنتج:',
      fig: fig48,
      figType: 'graph',
      choices: ['منخفض في المادتين', 'مرتفع في المادتين', 'أفضل في التاريخ', 'أفضل في الرياضيات'],
      ans: 3,
      exp: 'الدرجة الصغرى للنجاح هي ٥، لذا نجمع عدد الطلاب الحاصلين على ٦ درجات فأكثر (١٠، ٨، ٦):\n• في الرياضيات: ٥ + ٢ + ٨ = ١٥ طالباً ناجحاً (من أصل ٢٠)، و٥ راسبين.\n• في التاريخ: ٣ + ٢ + ٥ = ١٠ طلاب ناجحين، و١٠ راسبين.\nوبالتالي الأداء أفضل في الرياضيات.',
    },
  ];

  return raw.map((item, idx) => ({
    id: `g32-q${idx + 1}`,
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
    verificationNotes: 'تم التحقق والمطابقة مع ملف المجموعة (٣٢) - من (١٤٨٩ – ١٥٣٦)',
  }));
}
