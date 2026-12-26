import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q1 (Page 2): Scatter/dot plot for days 1..7 -> (1,30), (2,33), (3,42), (4,45), (5,20), (6,50), (7,40)
const Q1_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="300" viewBox="0 0 520 300">
  <rect width="520" height="300" fill="#ffffff"/>
  <rect x="14" y="14" width="492" height="272" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Plot box: x=68..476 (8 steps of 51px), y=40..250 (7 steps of 30px) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="68" y1="40" x2="476" y2="40"/>
    <line x1="68" y1="70" x2="476" y2="70"/>
    <line x1="68" y1="100" x2="476" y2="100"/>
    <line x1="68" y1="130" x2="476" y2="130"/>
    <line x1="68" y1="160" x2="476" y2="160"/>
    <line x1="68" y1="190" x2="476" y2="190"/>
    <line x1="68" y1="220" x2="476" y2="220"/>
    <line x1="119" y1="40" x2="119" y2="250"/>
    <line x1="170" y1="40" x2="170" y2="250"/>
    <line x1="221" y1="40" x2="221" y2="250"/>
    <line x1="272" y1="40" x2="272" y2="250"/>
    <line x1="323" y1="40" x2="323" y2="250"/>
    <line x1="374" y1="40" x2="374" y2="250"/>
    <line x1="425" y1="40" x2="425" y2="250"/>
    <line x1="476" y1="40" x2="476" y2="250"/>
  </g>
  <line x1="68" y1="40" x2="68" y2="250" stroke="#94A3B8" stroke-width="1.6"/>
  <line x1="68" y1="250" x2="476" y2="250" stroke="#94A3B8" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="58" y="45">٧٠</text>
    <text x="58" y="75">٦٠</text>
    <text x="58" y="105">٥٠</text>
    <text x="58" y="135">٤٠</text>
    <text x="58" y="165">٣٠</text>
    <text x="58" y="195">٢٠</text>
    <text x="58" y="225">١٠</text>
    <text x="58" y="255">٠</text>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="68" y="272">٠</text>
    <text x="119" y="272">١</text>
    <text x="170" y="272">٢</text>
    <text x="221" y="272">٣</text>
    <text x="272" y="272">٤</text>
    <text x="323" y="272">٥</text>
    <text x="374" y="272">٦</text>
    <text x="425" y="272">٧</text>
    <text x="476" y="272">٨</text>
  </g>
  <!-- Points: y = 250 - val * 3 -->
  <g fill="#2563EB">
    <circle cx="119" cy="160" r="5.5"/>
    <circle cx="170" cy="151" r="5.5"/>
    <circle cx="221" cy="124" r="5.5"/>
    <circle cx="272" cy="115" r="5.5"/>
    <circle cx="323" cy="190" r="5.5"/>
    <circle cx="374" cy="100" r="5.5"/>
    <circle cx="425" cy="130" r="5.5"/>
  </g>
</svg>`;

// Q3 (Page 4): Rotated square / diamond with vertical diagonal and equal tick marks, bottom-right side = ٢ سم
const Q3_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="270" viewBox="0 0 320 270">
  <rect width="320" height="270" fill="#ffffff"/>
  <polygon points="150,32 238,135 150,238 62,135" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="150" y1="32" x2="150" y2="238" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Equal tick marks on 4 sides and vertical diagonal -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="99" y1="77" x2="113" y2="90"/>
    <line x1="187" y1="90" x2="201" y2="77"/>
    <line x1="99" y1="193" x2="113" y2="180"/>
    <line x1="187" y1="180" x2="201" y2="193"/>
    <line x1="140" y1="135" x2="160" y2="135"/>
  </g>
  <text x="218" y="206" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="start">٢ سم</text>
</svg>`;

// Q4 (Page 5): Coordinate plane with right triangle at (-0.1, 0.2), (-0.1, 0.8), (-0.4, 0.2)
const Q4_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="320" viewBox="0 0 460 320">
  <rect width="460" height="320" fill="#ffffff"/>
  <!-- Origin at (255, 195). X step 0.1 = 42px. Y step 0.2 = 32px -->
  <line x1="35" y1="195" x2="445" y2="195" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="255" y1="20" x2="255" y2="305" stroke="#0F172A" stroke-width="2.2"/>
  <!-- X-axis ticks (-0.4..-0.1 and 0.1..0.4) -->
  <g stroke="#0F172A" stroke-width="2">
    <line x1="87" y1="187" x2="87" y2="203"/>
    <line x1="129" y1="187" x2="129" y2="203"/>
    <line x1="171" y1="187" x2="171" y2="203"/>
    <line x1="213" y1="187" x2="213" y2="203"/>
    <line x1="297" y1="187" x2="297" y2="203"/>
    <line x1="339" y1="187" x2="339" y2="203"/>
    <line x1="381" y1="187" x2="381" y2="203"/>
    <line x1="423" y1="187" x2="423" y2="203"/>
    <!-- Y-axis ticks (1, 0.8, 0.6, 0.4, 0.2, -0.2, -0.4, -0.6) -->
    <line x1="247" y1="35" x2="263" y2="35"/>
    <line x1="247" y1="67" x2="263" y2="67"/>
    <line x1="247" y1="99" x2="263" y2="99"/>
    <line x1="247" y1="131" x2="263" y2="131"/>
    <line x1="247" y1="163" x2="263" y2="163"/>
    <line x1="247" y1="227" x2="263" y2="227"/>
    <line x1="247" y1="259" x2="263" y2="259"/>
    <line x1="247" y1="291" x2="263" y2="291"/>
  </g>
  <g font-family="Cairo, Arial" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="87" y="219">-٠,٤</text>
    <text x="129" y="219">-٠,٣</text>
    <text x="171" y="219">-٠,٢</text>
    <text x="213" y="219">-٠,١</text>
    <text x="297" y="219">٠,١</text>
    <text x="339" y="219">٠,٢</text>
    <text x="381" y="219">٠,٣</text>
    <text x="423" y="219">٠,٤</text>
  </g>
  <g font-family="Cairo, Arial" font-size="12" font-weight="bold" fill="#334155" text-anchor="start">
    <text x="268" y="39">١</text>
    <text x="268" y="71">٠,٨</text>
    <text x="268" y="103">٠,٦</text>
    <text x="268" y="135">٠,٤</text>
    <text x="268" y="167">٠,٢</text>
    <text x="268" y="231">-٠,٢</text>
    <text x="268" y="263">-٠,٤</text>
    <text x="268" y="295">-٠,٦</text>
  </g>
  <!-- Right triangle: (-0.1, 0.2)=(213, 163), (-0.1, 0.8)=(213, 67), (-0.4, 0.2)=(87, 163) -->
  <polygon points="213,67 213,163 87,163" fill="#EFF6FF" fill-opacity="0.7" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <rect x="197" y="147" width="16" height="16" fill="#0F172A"/>
</svg>`;

// Q5 (Page 6): Circle with horizontal diameter ٨٥ م
const Q5_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="260" viewBox="0 0 300 260">
  <rect width="300" height="260" fill="#ffffff"/>
  <circle cx="150" cy="130" r="102" fill="none" stroke="#0F172A" stroke-width="2.8"/>
  <line x1="48" y1="130" x2="252" y2="130" stroke="#0F172A" stroke-width="2.4"/>
  <circle cx="150" cy="130" r="4.5" fill="#0F172A"/>
  <text x="150" y="114" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">٨٥ م</text>
</svg>`;

// Q8 (Page 9): Square with diagonal from bottom-left to top-right and angle م at top-right below diagonal
const Q8_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="260" viewBox="0 0 280 260">
  <rect width="280" height="260" fill="#ffffff"/>
  <rect x="45" y="35" width="190" height="190" fill="none" stroke="#0F172A" stroke-width="2.8"/>
  <line x1="45" y1="225" x2="235" y2="35" stroke="#0F172A" stroke-width="2.6"/>
  <text x="214" y="88" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">م</text>
</svg>`;

// Q9 (Page 10): Bar chart for يوم ١..٤ (2, 4, 5, 6)
const Q9_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="290" viewBox="0 0 500 290">
  <rect width="500" height="290" fill="#ffffff"/>
  <rect x="14" y="14" width="472" height="262" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- y=0 at 228, y=6 at 48 (step 30px per unit) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="68" y1="48" x2="452" y2="48"/>
    <line x1="68" y1="78" x2="452" y2="78"/>
    <line x1="68" y1="108" x2="452" y2="108"/>
    <line x1="68" y1="138" x2="452" y2="138"/>
    <line x1="68" y1="168" x2="452" y2="168"/>
    <line x1="68" y1="198" x2="452" y2="198"/>
  </g>
  <line x1="68" y1="228" x2="452" y2="228" stroke="#CBD5E1" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="58" y="53">٦</text>
    <text x="58" y="83">٥</text>
    <text x="58" y="113">٤</text>
    <text x="58" y="143">٣</text>
    <text x="58" y="173">٢</text>
    <text x="58" y="203">١</text>
    <text x="58" y="233">٠</text>
  </g>
  <rect x="98" y="168" width="32" height="60" fill="#3B72C4"/>
  <rect x="194" y="108" width="32" height="120" fill="#3B72C4"/>
  <rect x="290" y="78" width="32" height="150" fill="#3B72C4"/>
  <rect x="386" y="48" width="32" height="180" fill="#3B72C4"/>
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="114" y="256">يوم ١</text>
    <text x="210" y="256">يوم ٢</text>
    <text x="306" y="256">يوم ٣</text>
    <text x="402" y="256">يوم ٤</text>
  </g>
</svg>`;

// Q10 (Page 11): Triangle with left base extension, exterior 130°, inner parallel segment, angle س
const Q10_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="250" viewBox="0 0 420 250">
  <rect width="420" height="250" fill="#ffffff"/>
  <!-- Extended base -->
  <line x1="35" y1="204" x2="365" y2="204" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Triangle sides -->
  <line x1="190" y1="204" x2="275" y2="42" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="275" y1="42" x2="365" y2="204" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Inner parallel segment at y=123: x_left = 190 + (85*0.5) = 232.5, x_right = 365 - 45 = 320 -->
  <line x1="232.5" y1="123" x2="320" y2="123" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Parallel chevrons pointing right -->
  <polyline points="271,116 281,123 271,130" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <polyline points="271,197 281,204 271,211" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Labels -->
  <text x="168" y="192" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="end">١٣٠°</text>
  <text x="266" y="112" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q11 (Page 12): Table of days & number of cars (اليوم | عدد السيارات)
const Q11_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="315" viewBox="0 0 420 315">
  <rect width="420" height="315" fill="#ffffff"/>
  <rect x="20" y="16" width="380" height="38" fill="#4A86C5"/>
  <rect x="20" y="54" width="380" height="35" fill="#D9E7F4"/>
  <rect x="20" y="89" width="380" height="35" fill="#FFFFFF"/>
  <rect x="20" y="124" width="380" height="35" fill="#D9E7F4"/>
  <rect x="20" y="159" width="380" height="35" fill="#FFFFFF"/>
  <rect x="20" y="194" width="380" height="35" fill="#D9E7F4"/>
  <rect x="20" y="229" width="380" height="35" fill="#FFFFFF"/>
  <rect x="20" y="264" width="380" height="35" fill="#D9E7F4"/>
  <rect x="20" y="16" width="380" height="283" fill="none" stroke="#64748B" stroke-width="1.5"/>
  <line x1="210" y1="16" x2="210" y2="299" stroke="#94A3B8" stroke-width="1.4"/>
  <g stroke="#CBD5E1" stroke-width="1.2">
    <line x1="20" y1="54" x2="400" y2="54"/>
    <line x1="20" y1="89" x2="400" y2="89"/>
    <line x1="20" y1="124" x2="400" y2="124"/>
    <line x1="20" y1="159" x2="400" y2="159"/>
    <line x1="20" y1="194" x2="400" y2="194"/>
    <line x1="20" y1="229" x2="400" y2="229"/>
    <line x1="20" y1="264" x2="400" y2="264"/>
  </g>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    <text x="305" y="42">اليوم</text>
    <text x="115" y="42">عدد السيارات</text>
  </g>
  <g font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="305" y="78">السبت</text><text x="115" y="78">٢٠٠</text>
    <text x="305" y="113">الأحد</text><text x="115" y="113">٤٥٠</text>
    <text x="305" y="148">الأثنين</text><text x="115" y="148">٤٠٠</text>
    <text x="305" y="183">الثلاثاء</text><text x="115" y="183">٣٥٠</text>
    <text x="305" y="218">الأربعاء</text><text x="115" y="218">٥٠٠</text>
    <text x="305" y="253">الخميس</text><text x="115" y="253">٣٠٠</text>
    <text x="305" y="288">الجمعة</text><text x="115" y="288">١٠٠</text>
  </g>
</svg>`;

// Q13 (Page 14): Rectangle divided by white inscribed triangle with two orange side triangles, height = ٦ سم
const Q13_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="230" viewBox="0 0 380 230">
  <rect width="380" height="230" fill="#ffffff"/>
  <rect x="52" y="45" width="240" height="140" fill="#F59E0B" stroke="#0F172A" stroke-width="2.6"/>
  <polygon points="172,45 52,185 292,185" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Equal tick marks -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="112" y1="36" x2="112" y2="54"/>
    <line x1="232" y1="36" x2="232" y2="54"/>
    <line x1="43" y1="115" x2="61" y2="115"/>
    <line x1="283" y1="115" x2="301" y2="115"/>
  </g>
  <text x="308" y="102" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="start">٦ سم</text>
</svg>`;

// Q14 (Page 15): Dual line chart (الكهرباء solid blue, الإنترنت dotted orange)
const Q14_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="310" viewBox="0 0 560 310">
  <rect width="560" height="310" fill="#ffffff"/>
  <rect x="14" y="14" width="532" height="282" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- y=0 at 245, y=600 at 35 -> 0.35px per unit (step 35px per 100) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="64" y1="35" x2="430" y2="35"/>
    <line x1="64" y1="70" x2="430" y2="70"/>
    <line x1="64" y1="105" x2="430" y2="105"/>
    <line x1="64" y1="140" x2="430" y2="140"/>
    <line x1="64" y1="175" x2="430" y2="175"/>
    <line x1="64" y1="210" x2="430" y2="210"/>
  </g>
  <line x1="64" y1="245" x2="430" y2="245" stroke="#CBD5E1" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="55" y="40">٦٠٠</text>
    <text x="55" y="75">٥٠٠</text>
    <text x="55" y="110">٤٠٠</text>
    <text x="55" y="145">٣٠٠</text>
    <text x="55" y="180">٢٠٠</text>
    <text x="55" y="215">١٠٠</text>
    <text x="55" y="250">٠</text>
  </g>
  <!-- x positions: 94, 155, 216, 277, 338, 399 -->
  <!-- الكهرباء: 400(105), 500(70), 200(175), 300(140), 200(175), 200(175) -->
  <polyline points="94,105 155,70 216,175 277,140 338,175 399,175" fill="none" stroke="#3B72C4" stroke-width="3"/>
  <g fill="#3B72C4">
    <rect x="89" y="100" width="10" height="10"/>
    <rect x="150" y="65" width="10" height="10"/>
    <rect x="211" y="170" width="10" height="10"/>
    <rect x="272" y="135" width="10" height="10"/>
    <rect x="333" y="170" width="10" height="10"/>
    <rect x="394" y="170" width="10" height="10"/>
  </g>
  <!-- الإنترنت: 300(140), 200(175), 150(192.5), 100(210), 100(210), 100(210) -->
  <polyline points="94,140 155,175 216,192.5 277,210 338,210 399,210" fill="none" stroke="#EA7A33" stroke-width="3" stroke-dasharray="4,5"/>
  <g fill="#EA7A33">
    <rect x="89" y="135" width="10" height="10"/>
    <rect x="150" y="170" width="10" height="10"/>
    <rect x="211" y="187.5" width="10" height="10"/>
    <rect x="272" y="205" width="10" height="10"/>
    <rect x="333" y="205" width="10" height="10"/>
    <rect x="394" y="205" width="10" height="10"/>
  </g>
  <!-- X-axis labels -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="94" y="270">محرم</text>
    <text x="155" y="270">صفر</text>
    <text x="216" y="270">ربيع ١</text>
    <text x="277" y="270">ربيع ٢</text>
    <text x="338" y="270">جمادي</text>
    <text x="338" y="286">١</text>
    <text x="399" y="270">جمادي</text>
    <text x="399" y="286">٢</text>
  </g>
  <!-- Legend -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155">
    <line x1="446" y1="130" x2="482" y2="130" stroke="#3B72C4" stroke-width="3"/>
    <rect x="459" y="125" width="10" height="10" fill="#3B72C4"/>
    <text x="490" y="135" text-anchor="start">الكهرباء</text>
    <line x1="446" y1="168" x2="482" y2="168" stroke="#EA7A33" stroke-width="3" stroke-dasharray="4,5"/>
    <rect x="459" y="163" width="10" height="10" fill="#EA7A33"/>
    <text x="490" y="173" text-anchor="start">الإنترنت</text>
  </g>
</svg>`;

// Q15 (Page 16): Parallel lines with right triangle vertex on top line, 40° at top-right, س at bottom-left
const Q15_CLEAN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="230" viewBox="0 0 420 230">
  <rect width="420" height="230" fill="#ffffff"/>
  <line x1="55" y1="54" x2="385" y2="54" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="45" y1="184" x2="355" y2="184" stroke="#0F172A" stroke-width="2.6"/>
  <polyline points="100,47 112,54 100,61" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <polyline points="90,177 102,184 90,191" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Top vertex (200, 54), left leg to (115, 184), right leg to (330, 184) -->
  <line x1="200" y1="54" x2="115" y2="184" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="200" y1="54" x2="330" y2="184" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Right angle marker -->
  <polygon points="200,54 188,72 206,84 218,66" fill="#FDBA74" stroke="#0F172A" stroke-width="1.8"/>
  <text x="242" y="82" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="start">٤٠°</text>
  <text x="110" y="168" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="end">س</text>
</svg>`;

// Q19 & Q20 (Pages 20 & 21): Bar chart of age groups (20, 52, 88, 100, 70, 70)
const Q19_20_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="320" viewBox="0 0 560 320">
  <rect width="560" height="320" fill="#ffffff"/>
  <rect x="14" y="14" width="532" height="292" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- y=0 at 236, y=110 at 38 -> 1.8px per unit (step 18px per 10) -->
  <g stroke="#E2E8F0" stroke-width="1.1">
    <line x1="62" y1="38" x2="526" y2="38"/>
    <line x1="62" y1="56" x2="526" y2="56"/>
    <line x1="62" y1="74" x2="526" y2="74"/>
    <line x1="62" y1="92" x2="526" y2="92"/>
    <line x1="62" y1="110" x2="526" y2="110"/>
    <line x1="62" y1="128" x2="526" y2="128"/>
    <line x1="62" y1="146" x2="526" y2="146"/>
    <line x1="62" y1="164" x2="526" y2="164"/>
    <line x1="62" y1="182" x2="526" y2="182"/>
    <line x1="62" y1="200" x2="526" y2="200"/>
    <line x1="62" y1="218" x2="526" y2="218"/>
  </g>
  <line x1="62" y1="236" x2="526" y2="236" stroke="#CBD5E1" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="54" y="42">١١٠</text>
    <text x="54" y="60">١٠٠</text>
    <text x="54" y="78">٩٠</text>
    <text x="54" y="96">٨٠</text>
    <text x="54" y="114">٧٠</text>
    <text x="54" y="132">٦٠</text>
    <text x="54" y="150">٥٠</text>
    <text x="54" y="168">٤٠</text>
    <text x="54" y="186">٣٠</text>
    <text x="54" y="204">٢٠</text>
    <text x="54" y="222">١٠</text>
    <text x="54" y="240">٠</text>
  </g>
  <!-- Bars: 20(h=36,y=200), 52(h=93.6,y=142.4), 88(h=158.4,y=77.6), 100(h=180,y=56), 70(h=126,y=110), 70(h=126,y=110) -->
  <g fill="#3B72C4">
    <rect x="92" y="200" width="22" height="36"/>
    <rect x="169" y="142.4" width="22" height="93.6"/>
    <rect x="246" y="77.6" width="22" height="158.4"/>
    <rect x="323" y="56" width="22" height="180"/>
    <rect x="400" y="110" width="22" height="126"/>
    <rect x="477" y="110" width="22" height="126"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="103" y="191">٢٠</text>
    <text x="180" y="133">٥٢</text>
    <text x="257" y="68">٨٨</text>
    <text x="334" y="48">١٠٠</text>
    <text x="411" y="101">٧٠</text>
    <text x="488" y="101">٧٠</text>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="103" y="260">١٠ سنوات</text><text x="103" y="278">وأقل</text>
    <text x="180" y="260">من ١١ إلى</text><text x="180" y="278">١٥</text>
    <text x="257" y="260">من ١٦ إلى</text><text x="257" y="278">٢٠</text>
    <text x="334" y="260">من ٢١ إلى</text><text x="334" y="278">٢٥</text>
    <text x="411" y="260">من ٢٦ إلى</text><text x="411" y="278">٣٠</text>
    <text x="488" y="260">من ٣١ إلى</text><text x="488" y="278">٣٥</text>
  </g>
</svg>`;

// Q26 (Page 27): Square on left + circle on right sharing vertical diameter with center dot
const Q26_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <rect x="64" y="35" width="180" height="180" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <circle cx="244" cy="125" r="90" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <circle cx="244" cy="125" r="4" fill="#0F172A"/>
</svg>`;

// Q28 (Page 29): Diamond/quadrilateral with top أ, bottom ب, left ٦٠, right ٦٠
const Q28_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="260" viewBox="0 0 320 260">
  <rect width="320" height="260" fill="#ffffff"/>
  <polygon points="160,30 265,130 160,230 55,130" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="160" y="72" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">أ</text>
  <text x="160" y="205" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">ب</text>
  <text x="95" y="138" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٦٠</text>
  <text x="225" y="138" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٦٠</text>
</svg>`;

// Q33 (Page 34): Rectangle with circle inscribed at the left end touching top, bottom, and left sides
const Q33_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="220" viewBox="0 0 380 220">
  <rect width="380" height="220" fill="#ffffff"/>
  <rect x="45" y="38" width="290" height="144" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <circle cx="117" cy="110" r="72" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <circle cx="117" cy="110" r="4" fill="#0F172A"/>
</svg>`;

// Q36 (Page 37): Table of 4 days with decimals (١,٥ | ٢,٦ | -١,٧ | -٢,١)
const Q36_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="200" viewBox="0 0 420 200">
  <rect width="420" height="200" fill="#ffffff"/>
  <rect x="20" y="16" width="380" height="42" fill="#FFFFFF"/>
  <rect x="20" y="58" width="380" height="42" fill="#D9E7F4"/>
  <rect x="20" y="100" width="380" height="42" fill="#FFFFFF"/>
  <rect x="20" y="142" width="380" height="42" fill="#D9E7F4"/>
  <rect x="20" y="16" width="380" height="168" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
  <line x1="210" y1="16" x2="210" y2="184" stroke="#94A3B8" stroke-width="1.4"/>
  <g stroke="#CBD5E1" stroke-width="1.2">
    <line x1="20" y1="58" x2="400" y2="58"/>
    <line x1="20" y1="100" x2="400" y2="100"/>
    <line x1="20" y1="142" x2="400" y2="142"/>
  </g>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="305" y="44">اليوم الأول</text><text x="115" y="44">١,٥</text>
    <text x="305" y="86">اليوم الثاني</text><text x="115" y="86">٢,٦</text>
    <text x="305" y="128">اليوم الثالث</text><text x="115" y="128">-١,٧</text>
    <text x="305" y="170">اليوم الرابع</text><text x="115" y="170">-٢,١</text>
  </g>
</svg>`;

// Q39 (Page 40): Two intersecting lines with ١٢٠° below and (س + ١٢) on the right
const Q39_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220">
  <rect width="360" height="220" fill="#ffffff"/>
  <line x1="55" y1="175" x2="280" y2="35" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="55" y1="55" x2="315" y2="155" stroke="#0F172A" stroke-width="2.6"/>
  <text x="172" y="152" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">١٢٠°</text>
  <text x="255" y="114" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">(س + ١٢)</text>
</svg>`;

// Q40 (Page 41): Triangle on horizontal line with exterior ٨٠°, top angle ٥٠°, and 3 angles س on bottom-left
const Q40_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="250" viewBox="0 0 440 250">
  <rect width="440" height="250" fill="#ffffff"/>
  <defs>
    <marker id="arr40" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F172A"/>
    </marker>
  </defs>
  <!-- Horizontal ray from x=400 left to x=60 (arrow) -->
  <line x1="400" y1="150" x2="62" y2="150" stroke="#0F172A" stroke-width="2.6" marker-end="url(#arr40)"/>
  <!-- Triangle right side from (278, 150) up to (278, 36) -->
  <line x1="278" y1="150" x2="278" y2="36" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Left side from (278, 36) through (140, 150) continuing down-left to (72, 206) -->
  <line x1="278" y1="36" x2="72" y2="206" stroke="#0F172A" stroke-width="2.6" marker-end="url(#arr40)"/>
  <!-- Two additional rays from (140, 150) down-left/down -->
  <line x1="140" y1="150" x2="122" y2="225" stroke="#0F172A" stroke-width="2.4" marker-end="url(#arr40)"/>
  <line x1="140" y1="150" x2="178" y2="232" stroke="#0F172A" stroke-width="2.4" marker-end="url(#arr40)"/>
  <!-- Angle labels -->
  <text x="262" y="88" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٥٠°</text>
  <text x="302" y="138" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٨٠°</text>
  <text x="108" y="169" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <text x="122" y="196" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <text x="150" y="206" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q41 (Page 42): Table of traffic violations (الأسبوع | المخالفات)
const Q41_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="225" viewBox="0 0 420 225">
  <rect width="420" height="225" fill="#ffffff"/>
  <rect x="20" y="16" width="380" height="38" fill="#FFFFFF"/>
  <rect x="20" y="54" width="380" height="38" fill="#D9E7F4"/>
  <rect x="20" y="92" width="380" height="38" fill="#FFFFFF"/>
  <rect x="20" y="130" width="380" height="38" fill="#D9E7F4"/>
  <rect x="20" y="168" width="380" height="38" fill="#FFFFFF"/>
  <rect x="20" y="16" width="380" height="190" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
  <line x1="210" y1="16" x2="210" y2="206" stroke="#94A3B8" stroke-width="1.4"/>
  <g stroke="#CBD5E1" stroke-width="1.2">
    <line x1="20" y1="54" x2="400" y2="54"/>
    <line x1="20" y1="92" x2="400" y2="92"/>
    <line x1="20" y1="130" x2="400" y2="130"/>
    <line x1="20" y1="168" x2="400" y2="168"/>
  </g>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#1E3A8A" text-anchor="middle">
    <text x="305" y="42">الأسبوع</text>
    <text x="115" y="42">المخالفات</text>
  </g>
  <g font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="305" y="80">اليوم الأول</text><text x="115" y="80">٠</text>
    <text x="305" y="118">اليوم الثاني</text><text x="115" y="118">٠</text>
    <text x="305" y="156">اليوم الثالث</text><text x="115" y="156">١٣</text>
    <text x="305" y="194">اليوم الرابع</text><text x="115" y="194">٩</text>
  </g>
</svg>`;

// Q45 (Page 46): Large square containing inscribed circle containing inscribed small square with diagonal + center dot
const Q45_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="260" viewBox="0 0 280 260">
  <rect width="280" height="260" fill="#ffffff"/>
  <rect x="45" y="35" width="190" height="190" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <circle cx="140" cy="130" r="95" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Inscribed square inside circle of radius 95: half-side = 95/sqrt(2) = 67.175 -->
  <rect x="72.82" y="62.82" width="134.35" height="134.35" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="72.82" y1="197.18" x2="207.18" y2="62.82" stroke="#0F172A" stroke-width="2.4"/>
  <circle cx="140" cy="130" r="4" fill="#0F172A"/>
</svg>`;

// Q46 (Page 47): Rectangular prism (١٢ سم × ٤ سم × ٦ سم) on left and cube (٢ سم) on right
const Q46_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="240" viewBox="0 0 520 240">
  <rect width="520" height="240" fill="#ffffff"/>
  <!-- Left rectangular prism -->
  <polygon points="55,75 185,75 230,45 100,45" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <rect x="55" y="75" width="130" height="90" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <polygon points="185,75 230,45 230,135 185,165" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <text x="120" y="194" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">١٢ سم</text>
  <text x="220" y="166" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="start">٤ سم</text>
  <text x="275" y="62" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٦ سم</text>
  <!-- Right cube -->
  <polygon points="335,75 420,75 455,48 370,48" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <rect x="335" y="75" width="85" height="90" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <polygon points="420,75 455,48 455,138 420,165" fill="#ffffff" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <text x="378" y="194" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٢ سم</text>
</svg>`;

// Q48 (Page 49): Quadrilateral with parallel top & bottom sides, inner parallel diagonal, top-left ١٠٠°, equal ticks, angle ص at top-right
const Q48_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="430" height="230" viewBox="0 0 430 230">
  <rect width="430" height="230" fill="#ffffff"/>
  <!-- Vertices: top-left (75, 45), bottom-left (45, 175), top-right (385, 45), bottom-right (230, 175) -->
  <!-- Inner point on top side: (190, 45) -->
  <polygon points="75,45 385,45 230,175 45,175" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="45" y1="175" x2="190" y2="45" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Parallel arrows pointing right on top & bottom -->
  <polyline points="274,38 286,45 274,52" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <polyline points="130,168 142,175 130,182" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Parallel arrows pointing down-left on inner diagonal and right side -->
  <polyline points="122,95 117,110 132,106" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <polyline points="312,95 307,110 322,106" fill="none" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Equal tick marks on left side (75,45)-(45,175) and top-left segment (75,45)-(190,45) -->
  <line x1="51" y1="108" x2="69" y2="112" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="128" y1="36" x2="128" y2="54" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Angle labels -->
  <text x="96" y="75" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠٠°</text>
  <text x="345" y="70" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
</svg>`;

export async function buildGroup27QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    q1Fig,
    q3Fig,
    q4Fig,
    q5Fig,
    q8Fig,
    q9Fig,
    q10Fig,
    q11Fig,
    q13Fig,
    q14Fig,
    q15Fig,
    q19_20Fig,
    q26Fig,
    q28Fig,
    q33Fig,
    q36Fig,
    q39Fig,
    q40Fig,
    q41Fig,
    q45Fig,
    q46Fig,
    q48Fig,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q1_SVG),
    svgStringToPngDataUrl(Q3_SVG),
    svgStringToPngDataUrl(Q4_SVG),
    svgStringToPngDataUrl(Q5_SVG),
    svgStringToPngDataUrl(Q8_SVG),
    svgStringToPngDataUrl(Q9_SVG),
    svgStringToPngDataUrl(Q10_SVG),
    svgStringToPngDataUrl(Q11_SVG),
    svgStringToPngDataUrl(Q13_SVG),
    svgStringToPngDataUrl(Q14_SVG),
    svgStringToPngDataUrl(Q15_CLEAN_SVG),
    svgStringToPngDataUrl(Q19_20_SVG),
    svgStringToPngDataUrl(Q26_SVG),
    svgStringToPngDataUrl(Q28_SVG),
    svgStringToPngDataUrl(Q33_SVG),
    svgStringToPngDataUrl(Q36_SVG),
    svgStringToPngDataUrl(Q39_SVG),
    svgStringToPngDataUrl(Q40_SVG),
    svgStringToPngDataUrl(Q41_SVG),
    svgStringToPngDataUrl(Q45_SVG),
    svgStringToPngDataUrl(Q46_SVG),
    svgStringToPngDataUrl(Q48_SVG),
  ]);

  return [
    {
      id: 'g27-q1',
      pageNumber: 2,
      questionNumber: '١',
      questionText: 'أوجد الفرق بين اليوم الثالث والسادس؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q1Fig,
      choices: ['٥', '٦', '٧', '٨'],
      correctChoiceIndex: 3,
      detailedExplanation: 'من الرسم البياني:\nقيمة اليوم الثالث = ٤٢، وقيمة اليوم السادس = ٥٠.\nالفرق بينهما = ٥٠ - ٤٢ = ٨.',
      points: 1,
    },
    {
      id: 'g27-q2',
      pageNumber: 3,
      questionNumber: '٢',
      questionText: 'قطار يحمل عدد من الركاب ويتوقف عند ٣ محطات، المحطة الأولى ينزل ربع الركاب وفي المحطة الثانية ينزل ربع الركاب وفي المحطة الثالثة ينزل ربع الركاب ويبقى في القطار ٢٧ راكب، كم عدد الركاب في القطار قبل توقفه في المحطة الأولى؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٤', '٤٨', '٥٦', '٦٤'],
      correctChoiceIndex: 3,
      detailedExplanation: 'في كل محطة ينزل كسر{١}{٤} الركاب فيبقى كسر{٣}{٤} الركاب.\nبتجريب الخيار ٦٤:\nبعد المحطة الأولى: ٦٤ - ١٦ = ٤٨ راكباً.\nبعد المحطة الثانية: ٤٨ - ١٢ = ٣٦ راكباً.\nبعد المحطة الثالثة: ٣٦ - ٩ = ٢٧ راكباً.\nإذاً العدد الأصلي = ٦٤ راكباً.',
      points: 1,
    },
    {
      id: 'g27-q3',
      pageNumber: 4,
      questionNumber: '٣',
      questionText: 'أوجد محيط الشكل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q3Fig,
      choices: ['٤', '٤ جذر{٢}', '٨', '١٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'الأضلاع الخارجية الأربعة متطابقة وطول كل منها = ٢ سم.\nمحيط الشكل = ٢ + ٢ + ٢ + ٢ = ٨ سم.',
      points: 1,
    },
    {
      id: 'g27-q4',
      pageNumber: 5,
      questionNumber: '٤',
      questionText: 'أوجد مساحة المثلث؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q4Fig,
      choices: ['٠,٠٦', '٠,٩', '٠,١٨', '٠,٠٩'],
      correctChoiceIndex: 3,
      detailedExplanation: 'طول القاعدة = ٠,٤ - ٠,١ = ٠,٣.\nطول الارتفاع = ٠,٨ - ٠,٢ = ٠,٦.\nمساحة المثلث = كسر{١}{٢} × ٠,٣ × ٠,٦ = ٠,٣ × ٠,٣ = ٠,٠٩.',
      points: 1,
    },
    {
      id: 'g27-q5',
      pageNumber: 6,
      questionNumber: '٥',
      questionText: 'الشكل المجاور مضمار دار شخص دورتين فيه، ما المسافة التي قطعها؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q5Fig,
      choices: ['٨٥ ط', '١٥٠ ط', '١٦٠ ط', '١٧٠ ط'],
      correctChoiceIndex: 3,
      detailedExplanation: 'محيط الدائرة = طول القطر × ط = ٨٥ ط م.\nالمسافة المقطوعة في دورتين = ٢ × ٨٥ ط = ١٧٠ ط م.',
      points: 1,
    },
    {
      id: 'g27-q6',
      pageNumber: 7,
      questionNumber: '٦',
      questionText: 'سلك طوله ٦ سم تم تشكيله على شكل مثلث متطابق الأضلاع، ما طول ضلع المثلث؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٣', '٤', '٦'],
      correctChoiceIndex: 0,
      detailedExplanation: 'أضلاع المثلث المتطابق الأضلاع الثلاثة متساوية:\nطول الضلع = كسر{٦}{٣} = ٢ سم.',
      points: 1,
    },
    {
      id: 'g27-q7',
      pageNumber: 8,
      questionNumber: '٧',
      questionText: 'سلك طوله ٢٠ سم تم تشكيله على شكل مربع، ما طول ضلع المربع؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٤', '٥', '٦'],
      correctChoiceIndex: 2,
      detailedExplanation: 'أضلاع المربع الأربعة متساوية:\nطول الضلع = كسر{٢٠}{٤} = ٥ سم.',
      points: 1,
    },
    {
      id: 'g27-q8',
      pageNumber: 9,
      questionNumber: '٨',
      questionText: 'إذا كان الشكل مربع، ما قياس زاوية م؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q8Fig,
      choices: ['٣٠', '٤٥', '٦٠', '٩٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'زوايا المربع قائمة (٩٠°)، والقطر ينصف زاوية الرأس إلى نصفين متساويين:\nقياس زاوية م = كسر{٩٠°}{٢} = ٤٥°.',
      points: 1,
    },
    {
      id: 'g27-q9',
      pageNumber: 10,
      questionNumber: '٩',
      questionText: 'ما متوسط إنتاج أول يومين؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q9Fig,
      choices: ['٢', '٣', '٤', '٥'],
      correctChoiceIndex: 1,
      detailedExplanation: 'إنتاج اليوم الأول = ٢، وإنتاج اليوم الثاني = ٤.\nالمتوسط = كسر{٢ + ٤}{٢} = كسر{٦}{٢} = ٣.',
      points: 1,
    },
    {
      id: 'g27-q10',
      pageNumber: 11,
      questionNumber: '١٠',
      questionText: 'أوجد قياس زاوية س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q10Fig,
      choices: ['٥٠', '٨٠', '١٣٠', '١٥٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الزاوية الداخلية المجاورة للزاوية ١٣٠° على الخط المستقيم = ١٨٠° - ١٣٠° = ٥٠°.\nوبما أن الضلعين متوازيان، فإن س = ٥٠° بالتناظر.',
      points: 1,
    },
    {
      id: 'g27-q11',
      pageNumber: 12,
      questionNumber: '١١',
      questionText: 'إذا كان معدل انسياب السيارات في الطريق يوم الخميس ٤ ساعات ما معدل الانسياب يوم الأثنين؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q11Fig,
      choices: ['٢', '٣', '٣,٥', '٥,٣'],
      correctChoiceIndex: 1,
      detailedExplanation: 'العلاقة عكسية بين عدد السيارات ومعدل الانسياب:\nيوم الخميس ٣٠٠ سيارة يقابلها ٤ ساعات، ويوم الأثنين ٤٠٠ سيارة.\nمعدل الانسياب يوم الأثنين = كسر{٣٠٠ × ٤}{٤٠٠} = ٣ ساعات.',
      points: 1,
    },
    {
      id: 'g27-q12',
      pageNumber: 13,
      questionNumber: '١٢',
      questionText: 'يجلس محمد في مسرح كراسيه على هيئة صفوف وأعمدة يجلس يمين محمد ٦ أشخاص ويساره ٨ أشخاص وأمامه ٩ صفوف وخلفه ١١ صف، ما عدد المقاعد في المسرح؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٨٠', '٣٠٠', '٣١٥', '٣٣٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'عدد الأعمدة = ٦ + ١ + ٨ = ١٥ عموداً.\nعدد الصفوف = ٩ + ١ + ١١ = ٢١ صفاً.\nعدد المقاعد الكلي = ١٥ × ٢١ = ٣١٥ مقعداً.',
      points: 1,
    },
    {
      id: 'g27-q13',
      pageNumber: 14,
      questionNumber: '١٣',
      questionText: 'أوجد مساحة الجزء المظلل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q13Fig,
      choices: ['٣', '٦', '٣٦', '٧٢'],
      correctChoiceIndex: 2,
      detailedExplanation: 'من علامات التساوي: عرض المستطيل = ٦ سم، وطوله = ٦ + ٦ = ١٢ سم.\nمساحة المثلثين المظللين تساوي نصف مساحة المستطيل:\nالمساحة المظللة = ٢ × (كسر{١}{٢} × ٦ × ٦) = ٣٦ سم^{٢}.',
      points: 1,
    },
    {
      id: 'g27-q14',
      pageNumber: 15,
      questionNumber: '١٤',
      questionText: 'ما هو المنوال لقيم فواتير الإنترنت؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q14Fig,
      choices: ['٣٠٠', '٢٥٠', '١٥٠', '١٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'المنوال هو القيمة الأكثر تكراراً في خط فواتير الإنترنت (الخط المنقط):\nالقيم هي ٣٠٠، ٢٠٠، ١٥٠، ١٠٠، ١٠٠، ١٠٠.\nالقيمة الأكثر تكراراً هي ١٠٠.',
      points: 1,
    },
    {
      id: 'g27-q15',
      pageNumber: 16,
      questionNumber: '١٥',
      questionText: 'قارن بين: القيمة الأولى: ١٣٠° | القيمة الثانية: س',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q15Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'على المستقيم العلوي مجموع الزوايا = ١٨٠°:\nالزاوية اليسرى = ١٨٠° - (٩٠° + ٤٠°) = ٥٠°.\nوبالتوازي مع المستقيم السفلي: س + ٥٠° = ١٨٠° (زاويتان متحالفتان) ← س = ١٣٠°.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g27-q16',
      pageNumber: 17,
      questionNumber: '١٦',
      questionText: 'يعمل محمد ٦ ساعات كل يوم، ويعمل خالد ٧ ساعات كل يوم ما عدا يوم الجمعة، قارن بين: القيمة الأولى: عدد ساعات عمل محمد في الأسبوع | القيمة الثانية: عدد ساعات عمل خالد في الأسبوع',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'القيمة الأولى (محمد): ٦ ساعات × ٧ أيام = ٤٢ ساعة.\nالقيمة الثانية (خالد): ٧ ساعات × ٦ أيام = ٤٢ ساعة.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g27-q17',
      pageNumber: 18,
      questionNumber: '١٧',
      questionText: 'قارن بين: القيمة الأولى: ٨^{١٠} | القيمة الثانية: (٣^{٤})^{٥}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نبسط القيمة الثانية:\n(٣^{٤})^{٥} = ٣^{٢٠} = (٣^{٢})^{١٠} = ٩^{١٠}.\nبمقارنة ٨^{١٠} مع ٩^{١٠} (نفس الأس ١٠ والأساس ٩ > ٨):\nالقيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g27-q18',
      pageNumber: 19,
      questionNumber: '١٨',
      questionText: 'أوجد الحد السادس في المتتابعة: ٣٥، ٣٨، ٤١، ٤٤، ...',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥٠', '٥٣', '٦٠', '٦٣'],
      correctChoiceIndex: 0,
      detailedExplanation: 'النمط يزيد بمقدار ٣ في كل حد:\nالحد الرابع = ٤٤\nالحد الخامس = ٤٤ + ٣ = ٤٧\nالحد السادس = ٤٧ + ٣ = ٥٠.',
      points: 1,
    },
    {
      id: 'g27-q19',
      pageNumber: 20,
      questionNumber: '١٩',
      questionText: 'ما الفئة العمرية التي تمثل مع فئة ١١ إلى ١٥ ٣٤ % من الإجمالي تقريباً؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q19_20Fig,
      choices: ['١٠ سنوات واقل', 'من ١٦ إلى ٢٠', 'من ٢١ إلى ٢٥', 'من ٣١ إلى ٣٥'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الإجمالي الكلي = ٢٠ + ٥٢ + ٨٨ + ١٠٠ + ٧٠ + ٧٠ = ٤٠٠.\nنسبة فئة ١١ إلى ١٥ = كسر{٥٢}{٤٠٠} × ١٠٠% = ١٣%.\nالمتبقي للوصول إلى ٣٤% ≈ ٢١%.\nنسبة فئة ١٦ إلى ٢٠ = كسر{٨٨}{٤٠٠} × ١٠٠% = ٢٢% (وهي الأقرب، ومجموعهما ١٣% + ٢٢% = ٣٥% ≈ ٣٤%).',
      points: 1,
    },
    {
      id: 'g27-q20',
      pageNumber: 21,
      questionNumber: '٢٠',
      questionText: 'ما النسبة المئوية للفئة العمرية من ١ إلى ٢٥؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q19_20Fig,
      choices: ['٥٠ %', '٥٥ %', '٦٠ %', '٦٥ %'],
      correctChoiceIndex: 3,
      detailedExplanation: 'مجموع الفئة من ١ إلى ٢٥ = ٢٠ + ٥٢ + ٨٨ + ١٠٠ = ٢٦٠.\nالإجمالي الكلي = ٤٠٠.\nالنسبة المئوية = كسر{٢٦٠}{٤٠٠} × ١٠٠% = كسر{٢٦٠}{٤}% = ٦٥%.',
      points: 1,
    },
    {
      id: 'g27-q21',
      pageNumber: 22,
      questionNumber: '٢١',
      questionText: 'إذا كان جذر[٣]{س} = جذر{كسر{٩}{٤}} ، أوجد قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{٨١}{١٦}', 'كسر{٨}{٢٧}', 'كسر{٢٧}{٨}', 'كسر{٣}{٢}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نحسب الطرف الأيسر: جذر{كسر{٩}{٤}} = كسر{٣}{٢}.\nإذاً جذر[٣]{س} = كسر{٣}{٢}.\nبتكعيب الطرفين: س = (كسر{٣}{٢})^{٣} = كسر{٢٧}{٨}.',
      points: 1,
    },
    {
      id: 'g27-q22',
      pageNumber: 23,
      questionNumber: '٢٢',
      questionText: 'إذا كان الطباخ يطبخ ٤٠ وجبة في ٤٨ دقيقة، كم وجبة يطبخ في الساعة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥٠', '٥٢', '٦٠', '٦٢'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الساعة = ٦٠ دقيقة.\nبالتناسب الطردي:\nعدد الوجبات = كسر{٤٠ × ٦٠}{٤٨} = ٥٠ وجبة.',
      points: 1,
    },
    {
      id: 'g27-q23',
      pageNumber: 24,
      questionNumber: '٢٣',
      questionText: 'مدرسة فيها خمس مسارات وكل مسار به ٤ فصول وكل فصل به ٥ طلاب، كم إجمالي عدد الطلاب المدرسة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٩', '٢٥', '٧٥', '١٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'إجمالي عدد الطلاب = ٥ × ٤ × ٥ = ١٠٠ طالب.',
      points: 1,
    },
    {
      id: 'g27-q24',
      pageNumber: 25,
      questionNumber: '٢٤',
      questionText: 'قارن بين: القيمة الأولى: ٤٢ سم^{٣} | القيمة الثانية: ٤٠٠ ملليلتر',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'كل ١ سم^{٣} = ١ ملليلتر.\nإذاً القيمة الأولى = ٤٢ ملليلتر، والقيمة الثانية = ٤٠٠ ملليلتر.\nوبما أن ٤٠٠ > ٤٢، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g27-q25',
      pageNumber: 26,
      questionNumber: '٢٥',
      questionText: 'قارن بين: القيمة الأولى: كسر{٥^{٣} - ٣^{٣}}{٢} | القيمة الثانية: ٤٩',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'القيمة الأولى = كسر{١٢٥ - ٢٧}{٢} = كسر{٩٨}{٢} = ٤٩.\nبمقارنتها مع القيمة الثانية (٤٩)، فإن القيمتين متساويتان.',
      points: 1,
    },
    {
      id: 'g27-q26',
      pageNumber: 27,
      questionNumber: '٢٦',
      questionText: 'إذا كان مساحة الدائرة = ١٦ ط، كم مساحة المربع؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q26Fig,
      choices: ['١٦', '٣٦', '٤٨', '٦٤'],
      correctChoiceIndex: 3,
      detailedExplanation: 'مساحة الدائرة = ط نق^{٢} = ١٦ ط ← نق^{٢} = ١٦ ← نق = ٤.\nطول ضلع المربع = قطر الدائرة = ٢ × ٤ = ٨.\nمساحة المربع = ٨ × ٨ = ٦٤.',
      points: 1,
    },
    {
      id: 'g27-q27',
      pageNumber: 28,
      questionNumber: '٢٧',
      questionText: 'كم عدد مكون من رقمين يمكن تكوينه من الأرقام {٢، ٤، ٥، ٦، ٩}، إذا سُمح بالتكرار؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥', '١٠', '٢٠', '٢٥'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بما أنه يُسمح بالتكرار:\nعدد طرق اختيار خانة الآحاد = ٥، وعدد طرق اختيار خانة العشرات = ٥.\nعدد الأعداد الممكنة = ٥ × ٥ = ٢٥ عدداً.',
      points: 1,
    },
    {
      id: 'g27-q28',
      pageNumber: 29,
      questionNumber: '٢٨',
      questionText: 'ما مجموع قياس الزاويتين أ، ب؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q28Fig,
      choices: ['١٢٠', '١٨٠', '٢٠٠', '٢٤٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'مجموع قياسات زوايا الشكل الرباعي = ٣٦٠°.\nأ + ب + ٦٠° + ٦٠° = ٣٦٠° ← أ + ب = ٣٦٠° - ١٢٠° = ٢٤٠°.',
      points: 1,
    },
    {
      id: 'g27-q29',
      pageNumber: 30,
      questionNumber: '٢٩',
      questionText: 'إذا كان س = ٣ ص، ص = ٤ ل، ما قيمة ٤٨ ل بدلالة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠ س', '١٦ س', '١٢ س', '٤ س'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نعوض ص = ٤ ل في المعادلة الأولى:\nس = ٣ × (٤ ل) = ١٢ ل.\nبضرب الطرفين في ٤:\n٤ س = ٤٨ ل.\nإذاً ٤٨ ل = ٤ س.',
      points: 1,
    },
    {
      id: 'g27-q30',
      pageNumber: 31,
      questionNumber: '٣٠',
      questionText: 'إذا كان ١٣^{س} × ١٣^{ص} = ١٣^{١٤} ، ما المتوسط الحسابي للعددين س، ص؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥', '٧', '١٣', '١٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'عند الضرب والأساسات متساوية نجمع الأسس:\n١٣^{س + ص} = ١٣^{١٤} ← س + ص = ١٤.\nالمتوسط الحسابي = كسر{س + ص}{٢} = كسر{١٤}{٢} = ٧.',
      points: 1,
    },
    {
      id: 'g27-q31',
      pageNumber: 32,
      questionNumber: '٣١',
      questionText: 'قارن بين: القيمة الأولى: كسر{١٦}{٤} | القيمة الثانية: ٢ × ٢',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'القيمة الأولى = كسر{١٦}{٤} = ٤.\nالقيمة الثانية = ٢ × ٢ = ٤.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g27-q32',
      pageNumber: 33,
      questionNumber: '٣٢',
      questionText: 'إذا كان س من مضاعفات العدد ١٤، ص من مضاعفات العدد ١٥، فإن العدد كسر{١}{٣٥} س ص من مضاعفات العدد .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤', '٥', '٦', '٩'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نضع س = ١٤ م، ص = ١٥ ك (حيث م، ك أعداد صحيحة):\nكسر{١}{٣٥} × ١٤ × ١٥ × م × ك = كسر{١}{٣٥} × ٢١٠ م ك = ٦ م ك.\nإذاً المقدار من مضاعفات العدد ٦.',
      points: 1,
    },
    {
      id: 'g27-q33',
      pageNumber: 34,
      questionNumber: '٣٣',
      questionText: 'إذا كان محيط المستطيل = ٦٨ سم، وطول أحد أضلاعه = ٢٠ سم، فكم سنتيمترًا محيط الدائرة؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q33Fig,
      choices: ['٤٩ ط', '٢٨ ط', '١٤ ط', '٧ ط'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نصف محيط المستطيل (الطول + العرض) = كسر{٦٨}{٢} = ٣٤ سم.\nالعرض = ٣٤ - ٢٠ = ١٤ سم، وهو يساوي قطر الدائرة.\nمحيط الدائرة = القطر × ط = ١٤ ط سم.',
      points: 1,
    },
    {
      id: 'g27-q34',
      pageNumber: 35,
      questionNumber: '٣٤',
      questionText: 'إذا كان سعر الدقيقة الأولى ٤ ريال وتحسب أي دقيقة أو جزء من الدقيقة بعدها بـ ٢ ريال، ما سعر مكالمة مدتها ساعة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٠', '١٢٢', '١٢٤', '١٢٨'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مدة المكالمة = ٦٠ دقيقة.\nسعر الدقيقة الأولى = ٤ ريالات.\nعدد الدقائق المتبقية = ٥٩ دقيقة × ٢ ريال = ١١٨ ريالاً.\nالسعر الإجمالي = ٤ + ١١٨ = ١٢٢ ريالاً.',
      points: 1,
    },
    {
      id: 'g27-q35',
      pageNumber: 36,
      questionNumber: '٣٥',
      questionText: 'إذا كان ١٢^{س} = ٣ فإن ٢^{٢ س} = .......',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣^{س - ١}', '٣^{١ - س}', '٣^{٢ س}', '٣^{٢ س - ١}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نحلل الأساس ١٢ = ٤ × ٣ = ٢^{٢} × ٣:\n١٢^{س} = ٢^{٢ س} × ٣^{س} = ٣.\nبقسمة الطرفين على ٣^{س}:\n٢^{٢ س} = كسر{٣^{١}}{٣^{س}} = ٣^{١ - س}.',
      points: 1,
    },
    {
      id: 'g27-q36',
      pageNumber: 37,
      questionNumber: '٣٦',
      questionText: 'أوجد المتوسط في الثلاثة أيام الأولى؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q36Fig,
      choices: ['٨', '٠,٨', '٢,٤', '٢,٦'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مجموع الأيام الثلاثة الأولى = ١,٥ + ٢,٦ + (-١,٧) = ٤,١ - ١,٧ = ٢,٤.\nالمتوسط = كسر{٢,٤}{٣} = ٠,٨.',
      points: 1,
    },
    {
      id: 'g27-q37',
      pageNumber: 38,
      questionNumber: '٣٧',
      questionText: 'عند رمي مكعب الأرقام، ما احتمال ظهور عدد فردي؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{١}{٢}', 'كسر{١}{٣}', 'كسر{٢}{٣}', 'كسر{١}{٦}'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الأرقام على المكعب {١، ٢، ٣، ٤، ٥، ٦}، والأعداد الفردية منها {١، ٣، ٥} (٣ أعداد).\nالاحتمال = كسر{٣}{٦} = كسر{١}{٢}.',
      points: 1,
    },
    {
      id: 'g27-q38',
      pageNumber: 39,
      questionNumber: '٣٨',
      questionText: '(-٢)^{٢} × (-٢)^{٣} - (-٣)^{٤} ÷ (-٣)^{٣}',
      hasFigure: false,
      figureType: 'none',
      choices: ['-٢٩', '٢٩', '-٣٥', '٣٥'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الحد الأول: (-٢)^{٢} × (-٢)^{٣} = (-٢)^{٥} = -٣٢.\nالحد الثاني: (-٣)^{٤} ÷ (-٣)^{٣} = (-٣)^{١} = -٣.\nالناتج = -٣٢ - (-٣) = -٣٢ + ٣ = -٢٩.',
      points: 1,
    },
    {
      id: 'g27-q39',
      pageNumber: 40,
      questionNumber: '٣٩',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q39Fig,
      choices: ['٤٠', '٤٨', '٥٠', '٥٢'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الزاويتان متجاورتان على خط مستقيم (متكاملتان ومجموعهما ١٨٠°):\n١٢٠ + (س + ١٢) = ١٨٠ ← س + ١٣٢ = ١٨٠ ← س = ١٨٠ - ١٣٢ = ٤٨.',
      points: 1,
    },
    {
      id: 'g27-q40',
      pageNumber: 41,
      questionNumber: '٤٠',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q40Fig,
      choices: ['٦٠', '٣٠', '٤٥', '٥٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الزاوية الداخلية المجاورة للزاوية ٨٠° = ١٨٠° - ٨٠° = ١٠٠°.\nالزاوية الداخلية اليسرى في المثلث = ١٨٠° - (١٠٠° + ٥٠°) = ٣٠°.\nوبالتقابل بالرأس مع س ← س = ٣٠°.',
      points: 1,
    },
    {
      id: 'g27-q41',
      pageNumber: 42,
      questionNumber: '٤١',
      questionText: 'ما متوسط عدد المخالفات بعد تركيب ساهر في الرياض؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q41Fig,
      choices: ['٤', '٤,٥', '٥', '٥,٥'],
      correctChoiceIndex: 3,
      detailedExplanation: 'مجموع المخالفات = ٠ + ٠ + ١٣ + ٩ = ٢٢.\nعدد الأيام = ٤.\nالمتوسط = كسر{٢٢}{٤} = ٥,٥.',
      points: 1,
    },
    {
      id: 'g27-q42',
      pageNumber: 43,
      questionNumber: '٤٢',
      questionText: 'سار أحمد مسافة ما في اتجاه الشرق وفي نفس اللحظة سار سعد ١٢ كم في اتجاه الجنوب، فإذا كان طول القطعة المستقيمة بين احمد وسعد = ١٥ كم، ما مجموع مسافتيهما؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١١', '١٥', '٢١', '٣٦'],
      correctChoiceIndex: 2,
      detailedExplanation: 'يتكون مثلث قائم الزاوية وتره ١٥ كم وأحد ضلعيه ١٢ كم.\nمسافة أحمد = جذر{١٥^{٢} - ١٢^{٢}} = جذر{٢٢٥ - ١٤٤} = جذر{٨١} = ٩ كم (من ثلاثية فيثاغورس ٩، ١٢، ١٥).\nمجموع مسافتيهما = ٩ + ١٢ = ٢١ كم.',
      points: 1,
    },
    {
      id: 'g27-q43',
      pageNumber: 44,
      questionNumber: '٤٣',
      questionText: 'إذا كان (٢ ص - س) × (٢ س - ص) = م أوجد قيمة (س - ٢ ص) × (٦ س - ٣ ص)؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['-٢ م', '-٣ م', '٢ م', '٣ م'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نلاحظ أن: (س - ٢ ص) = -(٢ ص - س)، و (٦ س - ٣ ص) = ٣ (٢ س - ص).\nبالتعويض:\n-(٢ ص - س) × ٣ (٢ س - ص) = -٣ [(٢ ص - س) × (٢ س - ص)] = -٣ م.',
      points: 1,
    },
    {
      id: 'g27-q44',
      pageNumber: 45,
      questionNumber: '٤٤',
      questionText: 'إذا كان الزاويتان (٦ س)، (٤ س - ٢٠) متكاملتان، ما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '٢٢', '٢٤', '٢٥'],
      correctChoiceIndex: 0,
      detailedExplanation: 'مجموع الزاويتين المتكاملتين = ١٨٠°:\n٦ س + ٤ س - ٢٠ = ١٨٠ ← ١٠ س = ٢٠٠ ← س = ٢٠.',
      points: 1,
    },
    {
      id: 'g27-q45',
      pageNumber: 46,
      questionNumber: '٤٥',
      questionText: 'قارن بين: القيمة الأولى: مساحة المربع الصغير | القيمة الثانية: كسر{١}{٢} مساحة المربع الكبير',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q45Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نفرض طول ضلع المربع الكبير = ل (وهو يساوي قطر الدائرة وقطر المربع الصغير).\nالقيمة الأولى (مساحة المربع الصغير بدلالة قطره) = كسر{١}{٢} ل^{٢}.\nالقيمة الثانية (نصف مساحة المربع الكبير) = كسر{١}{٢} ل^{٢}.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g27-q46',
      pageNumber: 47,
      questionNumber: '٤٦',
      questionText: 'قارن بين: القيمة الأولى: حجم المكعب | القيمة الثانية: ثلث حجم متوازي المستطيلات',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q46Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'القيمة الأولى (حجم المكعب) = ٢ × ٢ × ٢ = ٨ سم^{٣}.\nالقيمة الثانية (ثلث حجم متوازي المستطيلات) = كسر{١}{٣} × ١٢ × ٤ × ٦ = ٤ × ٤ × ٦ = ٩٦ سم^{٣}.\nإذاً القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g27-q47',
      pageNumber: 48,
      questionNumber: '٤٧',
      questionText: 'وزن خزان وهو مملوء إلى الربع = ٢٠٠ فإذا ملأ إلى الثلاثة أرباع أصبح وزنه = ٣٠٠، فما وزن الخزان وهو فارغ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٥٠', '٢٠٠', '٢٥٠', '٣٠٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الفرق بين الثلاثة أرباع والربع = ربعان من الماء = ٣٠٠ - ٢٠٠ = ١٠٠.\nإذاً وزن ربع الخزان من الماء = كسر{١٠٠}{٢} = ٥٠.\nوزن الخزان وهو فارغ = ٢٠٠ - ٥٠ = ١٥٠.',
      points: 1,
    },
    {
      id: 'g27-q48',
      pageNumber: 49,
      questionNumber: '٤٨',
      questionText: 'قارن بين: القيمة الأولى: ص | القيمة الثانية: ٤٠°',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q48Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'في المثلث المتطابق الضلعين على اليسار: زاوية الرأس = ١٠٠°.\nكل من زاويتي القاعدة = كسر{١٨٠° - ١٠٠°}{٢} = ٤٠°.\nوبالتوازي مع الضلع الأيمن، فإن زاوية ص = ٤٠° بالتناظر.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
  ];
}
