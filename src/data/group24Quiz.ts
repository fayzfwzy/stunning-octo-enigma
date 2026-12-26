import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q2 (Page 3): Stem/bar chart showing annual employee change (+70, +30, -40, +50, +30, -20) from 1434 to 1439
const Q2_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="330" viewBox="0 0 540 330">
  <rect width="540" height="330" fill="#ffffff"/>
  <!-- Axes -->
  <line x1="115" y1="22" x2="115" y2="305" stroke="#0F172A" stroke-width="2.2"/>
  <polygon points="115,14 109,26 121,26" fill="#0F172A"/>
  <polygon points="115,313 109,301 121,301" fill="#0F172A"/>
  <line x1="115" y1="196" x2="450" y2="196" stroke="#0F172A" stroke-width="2.2"/>
  <polygon points="458,196 446,190 446,202" fill="#0F172A"/>
  <!-- Dashed horizontal grid lines (20px per 10 units) -->
  <g stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4">
    <line x1="115" y1="56" x2="435" y2="56"/>
    <line x1="115" y1="76" x2="435" y2="76"/>
    <line x1="115" y1="96" x2="435" y2="96"/>
    <line x1="115" y1="116" x2="435" y2="116"/>
    <line x1="115" y1="136" x2="435" y2="136"/>
    <line x1="115" y1="156" x2="435" y2="156"/>
    <line x1="115" y1="176" x2="435" y2="176"/>
    <line x1="115" y1="216" x2="435" y2="216"/>
    <line x1="115" y1="236" x2="435" y2="236"/>
    <line x1="115" y1="256" x2="435" y2="256"/>
    <line x1="115" y1="276" x2="435" y2="276"/>
  </g>
  <!-- Y-Axis Labels -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="end">
    <text x="103" y="61">٧٠</text>
    <text x="103" y="81">٦٠</text>
    <text x="103" y="101">٥٠</text>
    <text x="103" y="121">٤٠</text>
    <text x="103" y="141">٣٠</text>
    <text x="103" y="161">٢٠</text>
    <text x="103" y="181">١٠</text>
    <text x="103" y="221">-١٠</text>
    <text x="103" y="241">-٢٠</text>
    <text x="103" y="261">-٣٠</text>
    <text x="103" y="281">-٤٠</text>
  </g>
  <text x="40" y="168" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle" transform="rotate(-90 40 168)">التغير في عدد الموظفين</text>
  <text x="495" y="201" font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">السنوات</text>
  <!-- Stems / Bars -->
  <g stroke="#B91C1C" stroke-width="3.5" stroke-linecap="round">
    <line x1="158" y1="196" x2="158" y2="236"/>
    <line x1="208" y1="196" x2="208" y2="56"/>
    <line x1="258" y1="196" x2="258" y2="136"/>
    <line x1="308" y1="196" x2="308" y2="276"/>
    <line x1="358" y1="196" x2="358" y2="96"/>
    <line x1="408" y1="196" x2="408" y2="136"/>
  </g>
  <!-- Year Labels -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="158" y="190">١٤٣٤</text>
    <text x="208" y="213">١٤٣٥</text>
    <text x="258" y="213">١٤٣٦</text>
    <text x="308" y="190">١٤٣٧</text>
    <text x="358" y="213">١٤٣٨</text>
    <text x="408" y="213">١٤٣٩</text>
  </g>
</svg>`;

// Q3 (Page 4): Table of graduates by year and sector (Agricultural, Industrial, Engineering)
const Q3_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="560" height="248" viewBox="0 0 560 248">
  <rect width="560" height="248" fill="#ffffff"/>
  <!-- Header row -->
  <rect x="16" y="16" width="528" height="40" fill="#3B82C4"/>
  <!-- Alternating rows -->
  <rect x="16" y="56" width="528" height="36" fill="#EBF3FA"/>
  <rect x="16" y="92" width="528" height="36" fill="#FFFFFF"/>
  <rect x="16" y="128" width="528" height="36" fill="#EBF3FA"/>
  <rect x="16" y="164" width="528" height="36" fill="#FFFFFF"/>
  <rect x="16" y="200" width="528" height="36" fill="#EBF3FA"/>
  <!-- Grid borders -->
  <rect x="16" y="16" width="528" height="220" fill="none" stroke="#94A3B8" stroke-width="1.5"/>
  <g stroke="#CBD5E1" stroke-width="1.2">
    <line x1="148" y1="16" x2="148" y2="236"/>
    <line x1="280" y1="16" x2="280" y2="236"/>
    <line x1="412" y1="16" x2="412" y2="236"/>
    <line x1="16" y1="56" x2="544" y2="56"/>
    <line x1="16" y1="92" x2="544" y2="92"/>
    <line x1="16" y1="128" x2="544" y2="128"/>
    <line x1="16" y1="164" x2="544" y2="164"/>
    <line x1="16" y1="200" x2="544" y2="200"/>
  </g>
  <!-- Headers (RTL: Year rightmost, Engineering leftmost) -->
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">
    <text x="478" y="42">العام</text>
    <text x="346" y="42">المهن الزراعية</text>
    <text x="214" y="42">المهن الصناعية</text>
    <text x="82" y="42">المهن الهندسية</text>
  </g>
  <!-- Rows -->
  <g font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="478" y="80">٢٠١٠</text><text x="346" y="80">٦٧٨</text><text x="214" y="80">٢٨٢٥</text><text x="82" y="80">٣١٥٧</text>
    <text x="478" y="116">٢٠١١</text><text x="346" y="116">٥٠٠</text><text x="214" y="116">٣٠٠٠</text><text x="82" y="116">٣٥٠٠</text>
    <text x="478" y="152">٢٠١٢</text><text x="346" y="152">١٠٠٠</text><text x="214" y="152">٥٠٠٠</text><text x="82" y="152">٤٠٠٠</text>
    <text x="478" y="188">٢٠١٣</text><text x="346" y="188">٩٠٠</text><text x="214" y="188">٣١٠٠</text><text x="82" y="188">٤٥٠٠</text>
    <text x="478" y="224">٢٠١٤</text><text x="346" y="224">١٠٤٣</text><text x="214" y="224">٣٢٧٩</text><text x="82" y="224">٥١٧٨</text>
  </g>
</svg>`;

// Q7 (Page 8): Square with white semicircle at bottom, upper region shaded orange
const Q7_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="280" viewBox="0 0 300 280">
  <rect width="300" height="280" fill="#ffffff"/>
  <rect x="55" y="40" width="190" height="190" fill="#F59E0B" stroke="#0F172A" stroke-width="2.6"/>
  <path d="M 55 230 A 95 95 0 0 1 245 230 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
  <circle cx="150" cy="230" r="6" fill="#0F172A"/>
</svg>`;

// Q9 (Page 10): Right-like triangle with sides 10 cm, 12 cm, and base جذر{س}
const Q9_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <polygon points="245,35 245,175 65,175" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="128" y="95" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">١٢ سم</text>
  <text x="290" y="112" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠ سم</text>
  <!-- Mirrored RTL radical symbol for جذر{س} -->
  <polyline points="196,204 191,199 184,225 174,187 142,187" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <text x="158" y="216" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q13 (Page 14): Bar chart of university students by degree (Diploma 10%, Bachelor 20%, Master [unlabeled 25%], PhD 45%)
const Q13_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="460" height="270" viewBox="0 0 460 270">
  <rect width="460" height="270" fill="#ffffff"/>
  <rect x="16" y="12" width="428" height="246" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="45" y1="45" x2="415" y2="45"/>
    <line x1="45" y1="75" x2="415" y2="75"/>
    <line x1="45" y1="105" x2="415" y2="105"/>
    <line x1="45" y1="135" x2="415" y2="135"/>
    <line x1="45" y1="165" x2="415" y2="165"/>
    <line x1="45" y1="195" x2="415" y2="195" stroke="#64748B" stroke-width="1.5"/>
  </g>
  <!-- Bars (scale: 50% -> 150px, so 3px per 1%) -->
  <rect x="85" y="165" width="30" height="30" fill="#3B82C4"/>
  <rect x="170" y="135" width="30" height="60" fill="#3B82C4"/>
  <rect x="255" y="120" width="30" height="75" fill="#3B82C4"/>
  <rect x="340" y="60" width="30" height="135" fill="#3B82C4"/>
  <!-- Value labels (Master intentionally omitted as in original) -->
  <g font-family="Arial" font-size="16" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="100" y="153">10%</text>
    <text x="185" y="123">20%</text>
    <text x="355" y="42">45%</text>
  </g>
  <!-- X-axis category labels -->
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="100" y="226" transform="rotate(-35 100 226)">دبلوم</text>
    <text x="185" y="226" transform="rotate(-35 185 226)">بكالريوس</text>
    <text x="270" y="226" transform="rotate(-35 270 226)">ماجستير</text>
    <text x="355" y="226" transform="rotate(-35 355 226)">دكتوراه</text>
  </g>
</svg>`;

// Q15 (Page 16): Triangle أ ب ج with altitude to bisected base ب ج
const Q15_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="240" viewBox="0 0 380 240">
  <rect width="380" height="240" fill="#ffffff"/>
  <polygon points="190,45 305,195 75,195" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="190" y1="45" x2="190" y2="195" stroke="#0F172A" stroke-width="2.2"/>
  <rect x="172" y="177" width="18" height="18" fill="#F59E0B" fill-opacity="0.45" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Equal halves ticks on ب ج -->
  <line x1="128" y1="186" x2="128" y2="204" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="135" y1="186" x2="135" y2="204" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="245" y1="186" x2="245" y2="204" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="252" y1="186" x2="252" y2="204" stroke="#0F172A" stroke-width="2.2"/>
  <text x="206" y="48" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A">أ</text>
  <text x="322" y="205" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A">ب</text>
  <text x="54" y="208" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A">ج</text>
</svg>`;

// Q22 (Page 23): Pie chart with 90° top-right quadrant labeled الأحياء
const Q22_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="260" viewBox="0 0 280 260">
  <rect width="280" height="260" fill="#ffffff"/>
  <circle cx="140" cy="130" r="95" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="140" y1="35" x2="140" y2="130" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="140" y1="130" x2="235" y2="130" stroke="#0F172A" stroke-width="2.4"/>
  <rect x="140" y="112" width="18" height="18" fill="#F59E0B" fill-opacity="0.45" stroke="#0F172A" stroke-width="1.8"/>
  <circle cx="140" cy="130" r="3.5" fill="#0F172A"/>
  <text x="184" y="96" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">الأحياء</text>
</svg>`;

// Q23 (Page 24): Pie chart with sectors 35%, 125°, 10%, س, ٤س
const Q23_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="290" height="270" viewBox="0 0 290 270">
  <rect width="290" height="270" fill="#ffffff"/>
  <circle cx="145" cy="135" r="96" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Radii from center (145,135): angles in SVG degrees (0=right, 90=down, -90=up) -->
  <!-- -75 deg (top), +51 deg (bottom-right), +176 deg (left), +205 deg (left-top), +241 deg (top-left) -->
  <line x1="145" y1="135" x2="170" y2="42" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="145" y1="135" x2="205" y2="210" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="145" y1="135" x2="62" y2="184" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="145" y1="135" x2="51" y2="112" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="145" y1="135" x2="72" y2="73" stroke="#0F172A" stroke-width="2.2"/>
  <text x="195" y="138" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">٣٥٪</text>
  <text x="136" y="196" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">١٢٥°</text>
  <text x="86" y="150" font-family="Cairo, Arial" font-size="17" font-weight="bold" fill="#0F172A" text-anchor="middle">١٠٪</text>
  <text x="90" y="110" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <text x="122" y="82" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">٤س</text>
</svg>`;

// Q24 (Page 25): Equilateral triangle on Cartesian axes with vertex أ in first quadrant
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="260" viewBox="0 0 340 260">
  <rect width="340" height="260" fill="#ffffff"/>
  <!-- Axes -->
  <line x1="35" y1="185" x2="295" y2="185" stroke="#0F172A" stroke-width="2.4"/>
  <polygon points="305,185 292,179 292,191" fill="#0F172A"/>
  <polygon points="25,185 38,179 38,191" fill="#0F172A"/>
  <line x1="95" y1="35" x2="95" y2="232" stroke="#0F172A" stroke-width="2.4"/>
  <polygon points="95,25 89,38 101,38" fill="#0F172A"/>
  <polygon points="95,242 89,229 101,229" fill="#0F172A"/>
  <!-- Equilateral triangle from (95,185) to (225,185), apex (160,72.4) -->
  <polygon points="95,185 225,185 160,72.4" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <text x="74" y="42" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A">ص</text>
  <text x="308" y="210" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A">س</text>
  <text x="172" y="75" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A">أ</text>
</svg>`;

// Q25 (Page 26): Bar chart of shares over days of the week (100, 500, 400, 200, 300, 200, 400)
const Q25_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="290" viewBox="0 0 540 290">
  <rect width="540" height="290" fill="#ffffff"/>
  <rect x="14" y="10" width="512" height="270" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <!-- Grid lines y=35 (600) to y=215 (0), 30px per 100 -->
  <g stroke="#E2E8F0" stroke-width="1.1">
    <line x1="65" y1="35" x2="505" y2="35"/>
    <line x1="65" y1="65" x2="505" y2="65"/>
    <line x1="65" y1="95" x2="505" y2="95"/>
    <line x1="65" y1="125" x2="505" y2="125"/>
    <line x1="65" y1="155" x2="505" y2="155"/>
    <line x1="65" y1="185" x2="505" y2="185"/>
    <line x1="65" y1="215" x2="505" y2="215" stroke="#64748B" stroke-width="1.5"/>
  </g>
  <g font-family="Arial" font-size="13" fill="#334155" text-anchor="end">
    <text x="56" y="40">600</text>
    <text x="56" y="70">500</text>
    <text x="56" y="100">400</text>
    <text x="56" y="130">300</text>
    <text x="56" y="160">200</text>
    <text x="56" y="190">100</text>
    <text x="56" y="220">0</text>
  </g>
  <!-- Bars: height = val * 0.3 -->
  <rect x="88" y="185" width="18" height="30" fill="#3B82C4"/>
  <rect x="150" y="65" width="18" height="150" fill="#3B82C4"/>
  <rect x="212" y="95" width="18" height="120" fill="#3B82C4"/>
  <rect x="274" y="155" width="18" height="60" fill="#3B82C4"/>
  <rect x="336" y="125" width="18" height="90" fill="#3B82C4"/>
  <rect x="398" y="155" width="18" height="60" fill="#3B82C4"/>
  <rect x="460" y="95" width="18" height="120" fill="#3B82C4"/>
  <g font-family="Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="97" y="177">100</text>
    <text x="159" y="57">500</text>
    <text x="221" y="87">400</text>
    <text x="283" y="147">200</text>
    <text x="345" y="117">300</text>
    <text x="407" y="147">200</text>
    <text x="469" y="87">400</text>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="97" y="242" transform="rotate(-40 97 242)">السبت</text>
    <text x="159" y="242" transform="rotate(-40 159 242)">الأحد</text>
    <text x="221" y="242" transform="rotate(-40 221 242)">الاثنين</text>
    <text x="283" y="242" transform="rotate(-40 283 242)">الثلاثاء</text>
    <text x="345" y="242" transform="rotate(-40 345 242)">الأربعاء</text>
    <text x="407" y="242" transform="rotate(-40 407 242)">الخميس</text>
    <text x="469" y="242" transform="rotate(-40 469 242)">الجمعة</text>
  </g>
</svg>`;

// Q30 (Page 31): 4x4 grid with 2 full shaded squares + 2 shaded half-square triangles (total = 3/16)
const Q30_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="0 0 300 300">
  <rect width="300" height="300" fill="#ffffff"/>
  <!-- Shaded regions (grid origin 30,30; cell size 60) -->
  <rect x="30" y="210" width="60" height="60" fill="#F59E0B"/>
  <rect x="150" y="210" width="60" height="60" fill="#F59E0B"/>
  <polygon points="150,150 150,210 210,210" fill="#F59E0B"/>
  <polygon points="210,210 210,270 270,270" fill="#F59E0B"/>
  <!-- 4x4 Grid lines -->
  <rect x="30" y="30" width="240" height="240" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="90" y1="30" x2="90" y2="270"/>
    <line x1="150" y1="30" x2="150" y2="270"/>
    <line x1="210" y1="30" x2="210" y2="270"/>
    <line x1="30" y1="90" x2="270" y2="90"/>
    <line x1="30" y1="150" x2="270" y2="150"/>
    <line x1="30" y1="210" x2="270" y2="210"/>
    <!-- Diagonal line splitting (row 3, col 3) and (row 4, col 4) -->
    <line x1="150" y1="150" x2="270" y2="270" stroke-width="2.4"/>
  </g>
</svg>`;

// Q32 (Page 33): Juice pie chart (top half labeled برتقال, bottom right 90°, bottom left split)
const Q32_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="260" viewBox="0 0 280 260">
  <rect width="280" height="260" fill="#ffffff"/>
  <circle cx="140" cy="130" r="95" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="45" y1="130" x2="235" y2="130" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="140" y1="130" x2="140" y2="225" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="140" y1="130" x2="73" y2="197" stroke="#0F172A" stroke-width="2.4"/>
  <rect x="140" y="130" width="18" height="18" fill="#F59E0B" fill-opacity="0.45" stroke="#0F172A" stroke-width="1.8"/>
  <text x="140" y="96" font-family="Cairo, Arial" font-size="24" font-weight="bold" fill="#0F172A" text-anchor="middle">برتقال</text>
</svg>`;

// Q34 (Page 35): Bar chart across days of week (10, 30, 40, 55, 40, 22.5, 10)
const Q34_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="290" viewBox="0 0 540 290">
  <rect width="540" height="290" fill="#ffffff"/>
  <rect x="14" y="10" width="512" height="270" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
  <!-- Grid lines y=35 (60) to y=215 (0), 3px per unit -->
  <g stroke="#E2E8F0" stroke-width="1.1">
    <line x1="65" y1="35" x2="505" y2="35"/>
    <line x1="65" y1="65" x2="505" y2="65"/>
    <line x1="65" y1="95" x2="505" y2="95"/>
    <line x1="65" y1="125" x2="505" y2="125"/>
    <line x1="65" y1="155" x2="505" y2="155"/>
    <line x1="65" y1="185" x2="505" y2="185"/>
    <line x1="65" y1="215" x2="505" y2="215" stroke="#64748B" stroke-width="1.5"/>
  </g>
  <g font-family="Arial" font-size="13" fill="#334155" text-anchor="end">
    <text x="56" y="40">60</text>
    <text x="56" y="70">50</text>
    <text x="56" y="100">40</text>
    <text x="56" y="130">30</text>
    <text x="56" y="160">20</text>
    <text x="56" y="190">10</text>
    <text x="56" y="220">0</text>
  </g>
  <!-- Bars: height = val * 3 -->
  <rect x="88" y="185" width="18" height="30" fill="#3B82C4"/>
  <rect x="150" y="125" width="18" height="90" fill="#3B82C4"/>
  <rect x="212" y="95" width="18" height="120" fill="#3B82C4"/>
  <rect x="274" y="50" width="18" height="165" fill="#3B82C4"/>
  <rect x="336" y="95" width="18" height="120" fill="#3B82C4"/>
  <rect x="398" y="147.5" width="18" height="67.5" fill="#3B82C4"/>
  <rect x="460" y="185" width="18" height="30" fill="#3B82C4"/>
  <g font-family="Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="97" y="177">10</text>
    <text x="159" y="117">30</text>
    <text x="221" y="87">40</text>
    <text x="283" y="42">55</text>
    <text x="345" y="87">40</text>
    <text x="407" y="139">22.5</text>
    <text x="469" y="177">10</text>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#334155" text-anchor="middle">
    <text x="97" y="242" transform="rotate(-40 97 242)">السبت</text>
    <text x="159" y="242" transform="rotate(-40 159 242)">الأحد</text>
    <text x="221" y="242" transform="rotate(-40 221 242)">الاثنين</text>
    <text x="283" y="242" transform="rotate(-40 283 242)">الثلاثاء</text>
    <text x="345" y="242" transform="rotate(-40 345 242)">الأربعاء</text>
    <text x="407" y="242" transform="rotate(-40 407 242)">الخميس</text>
    <text x="469" y="242" transform="rotate(-40 469 242)">الجمعة</text>
  </g>
</svg>`;

// Q38 (Page 39): Rhombus أ ب ج د on perpendicular coordinate axes
const Q38_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="270" viewBox="0 0 320 270">
  <rect width="320" height="270" fill="#ffffff"/>
  <line x1="160" y1="25" x2="160" y2="245" stroke="#0F172A" stroke-width="2.6"/>
  <polygon points="160,15 153,29 167,29" fill="#0F172A"/>
  <polygon points="160,255 153,241 167,241" fill="#0F172A"/>
  <line x1="40" y1="135" x2="280" y2="135" stroke="#0F172A" stroke-width="2.6"/>
  <polygon points="30,135 44,128 44,142" fill="#0F172A"/>
  <polygon points="290,135 276,128 276,142" fill="#0F172A"/>
  <polygon points="160,48 228,135 160,222 92,135" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
  <text x="142" y="55" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">أ</text>
  <text x="234" y="160" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">ب</text>
  <text x="142" y="232" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">ج</text>
  <text x="76" y="160" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">د</text>
</svg>`;

// Q40 (Page 41): Equilateral triangle أ ب ج between two parallel lines (ب ج on top line, س أ ص on bottom line)
const Q40_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="260" viewBox="0 0 420 260">
  <rect width="420" height="260" fill="#ffffff"/>
  <!-- Parallel horizontal lines -->
  <line x1="45" y1="55" x2="375" y2="55" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="45" y1="205" x2="375" y2="205" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Parallel arrows pointing right -->
  <polyline points="72,47 84,55 72,63" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <polyline points="122,197 134,205 122,213" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Equilateral triangle ب (120,55), ج (300,55), أ (210,205) -->
  <polygon points="120,55 300,55 210,205" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Equal side ticks -->
  <line x1="210" y1="47" x2="210" y2="63" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="158" y1="133" x2="172" y2="125" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="248" y1="125" x2="262" y2="133" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Ticks on س and ص -->
  <line x1="88" y1="191" x2="88" y2="219" stroke="#0F172A" stroke-width="2.2"/>
  <line x1="335" y1="191" x2="335" y2="219" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Labels -->
  <text x="120" y="38" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">ب</text>
  <text x="300" y="38" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">ج</text>
  <text x="210" y="236" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">أ</text>
  <text x="88" y="242" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <text x="335" y="242" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">ص</text>
</svg>`;

export async function buildGroup24QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    q2Fig,
    q3Fig,
    q7Fig,
    q9Fig,
    q13Fig,
    q15Fig,
    q22Fig,
    q23Fig,
    q24Fig,
    q25Fig,
    q30Fig,
    q32Fig,
    q34Fig,
    q38Fig,
    q40Fig,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q2_SVG, 540, 330),
    svgStringToPngDataUrl(Q3_SVG, 560, 248),
    svgStringToPngDataUrl(Q7_SVG, 300, 280),
    svgStringToPngDataUrl(Q9_SVG, 380, 250),
    svgStringToPngDataUrl(Q13_SVG, 460, 270),
    svgStringToPngDataUrl(Q15_SVG, 380, 240),
    svgStringToPngDataUrl(Q22_SVG, 280, 260),
    svgStringToPngDataUrl(Q23_SVG, 290, 270),
    svgStringToPngDataUrl(Q24_SVG, 340, 260),
    svgStringToPngDataUrl(Q25_SVG, 540, 290),
    svgStringToPngDataUrl(Q30_SVG, 300, 300),
    svgStringToPngDataUrl(Q32_SVG, 280, 260),
    svgStringToPngDataUrl(Q34_SVG, 540, 290),
    svgStringToPngDataUrl(Q38_SVG, 320, 270),
    svgStringToPngDataUrl(Q40_SVG, 420, 260),
  ]);

  return [
    {
      id: 'g24-q1',
      pageNumber: 2,
      questionNumber: '١',
      questionText: 'إذا كان ١١ × ١١ = ١٢١ ، ١١١ × ١١١ = ١٢٣٢١ ، ١١١١ × ١١١١ = ١٢٣٤٣٢١ ، ما ناتج ١١١١١ × ١١١١١ ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٣٤٥٤٣٢١', '١٢٣٤٥١٢٣٤٥', '١٢٣٤٥٦٥٤٣٢١', '١٢٣٤٥٦٧٦٥٤٣٢١'],
      correctChoiceIndex: 0,
      detailedExplanation: 'نلاحظ من النمط أن عدد الواحدات (ن) يحدد الرقم الأوسط ثم تتناقص الأرقام حتى ١.\nبما أن ١١١١١ يتكون من ٥ واحدات، فإن الناتج يصعد إلى ٥ ثم ينزل: ١٢٣٤٥٤٣٢١.',
      points: 1,
    },
    {
      id: 'g24-q2',
      pageNumber: 3,
      questionNumber: '٢',
      questionText: 'شركة عدد موظفيها ١٠٠ موظف عام ١٤٣٣ هـ، والشكل المجاور يبين الزيادة والنقص في عددهم خلال ٦ سنوات، في أي عام كان عدد الموظفين في هذه الشركة أكبر ما يمكن؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q2Fig,
      choices: ['١٤٣٦', '١٤٣٧', '١٤٣٨', '١٤٣٩'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نحسب عدد الموظفين سنة بسنة بداية من ١٠٠ موظف في ١٤٣٣ هـ:\n١٤٣٤: ١٠٠ - ٢٠ = ٨٠ موظفاً.\n١٤٣٥: ٨٠ + ٧٠ = ١٥٠ موظفاً.\n١٤٣٦: ١٥٠ + ٣٠ = ١٨٠ موظفاً.\n١٤٣٧: ١٨٠ - ٤٠ = ١٤٠ موظفاً.\n١٤٣٨: ١٤٠ + ٥٠ = ١٩٠ موظفاً.\n١٤٣٩: ١٩٠ + ٣٠ = ٢٢٠ موظفاً (وهو الأكبر).',
      points: 1,
    },
    {
      id: 'g24-q3',
      pageNumber: 4,
      questionNumber: '٣',
      questionText: 'ما العام الذي انخفضت فيه النسبة المئوية لأعداد الخريجين إلى أعداد الخريجين الكلي في المهن الصناعية؟',
      hasFigure: true,
      figureType: 'table',
      figureDataUrl: q3Fig,
      choices: ['٢٠١٠', '٢٠١١', '٢٠١٢', '٢٠١٣'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نلاحظ من عمود المهن الصناعية ارتفاع الأعداد من ٢٠١٠ (٢٨٢٥) إلى ٢٠١١ (٣٠٠٠) ثم ٢٠١٢ (٥٠٠٠ بنسبة ٥٠٪)، ثم انخفضت في عام ٢٠١٣ إلى ٣١٠٠ (بنسبة كسر{٣١٠٠}{٨٥٠٠} ≈ ٣٦,٥٪). إذاً عام الانخفاض هو ٢٠١٣.',
      points: 1,
    },
    {
      id: 'g24-q4',
      pageNumber: 5,
      questionNumber: '٤',
      questionText: 'إذا أكل محمد ٤ ساندويتشات في كل من وجبة الإفطار والغداء والعشاء وفي المقابل أكل فهد ٦ ساندويتشات في كل من وجبتي الفطور والعشاء، قارن بين: القيمة الأولى: مجموع الساندويتشات التي أكلها محمد في الثلاث وجبات | القيمة الثانية: مجموع الساندويتشات فهد في الوجبتين',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'القيمة الأولى (محمد) = ٤ × ٣ = ١٢ ساندويتش.\nالقيمة الثانية (فهد) = ٦ × ٢ = ١٢ ساندويتش.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g24-q5',
      pageNumber: 6,
      questionNumber: '٥',
      questionText: 'اشترى شخص ١٠ قطع حلوى، وسعر الواحدة ريالين، فإذا خصم له ٥٪ من اجمالي المبلغ، كم يدفع؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٠', '١٩', '١٨', '١٧'],
      correctChoiceIndex: 1,
      detailedExplanation: 'إجمالي السعر قبل الخصم = ١٠ × ٢ = ٢٠ ريالاً.\nقيمة الخصم = كسر{٥}{١٠٠} × ٢٠ = ١ ريال.\nالمبلغ المدفوع = ٢٠ - ١ = ١٩ ريالاً.',
      points: 1,
    },
    {
      id: 'g24-q6',
      pageNumber: 7,
      questionNumber: '٦',
      questionText: 'مع احمد ٣٥ ريال ٣ ورقات من فئة ٥ ريال وورقتين من فئة ١٠ ريال ويريد شراء سلعة ما، كم عدد طرق شراءه للسلعة دون ارجاع باقي له؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٧', '٨', '٩', '١٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'المبالغ الممكن دفعها بدقة دون باقٍ هي مضاعفات الـ ٥ من ٥ إلى ٣٥ ريالاً:\n٥ ، ١٠ ، ١٥ ، ٢٠ (١٠+١٠) ، ٢٥ (١٠+١٠+٥) ، ٣٠ (١٠+١٠+٥+٥) ، ٣٥ (١٠+١٠+٥+٥+٥).\nعدد الطرق الممكنة = ٧ طرق.',
      points: 1,
    },
    {
      id: 'g24-q7',
      pageNumber: 8,
      questionNumber: '٧',
      questionText: 'الشكل المجاور نصف دائرة داخل مربع، طول نصف قطر الدائرة = ٢ سم، أوجد مساحة المظلل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q7Fig,
      choices: ['١٦ - ٢ ط', '١٦ + ٢ ط', '١٦ - ط', '١٦ + ط'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بما أن نصف قطر الدائرة = ٢ سم، فإن طول ضلع المربع (القطر) = ٤ سم.\nمساحة المربع = ٤ × ٤ = ١٦ سم^{٢}.\nمساحة نصف الدائرة = كسر{١}{٢} × ط × ٢^{٢} = ٢ ط سم^{٢}.\nمساحة الجزء المظلل = ١٦ - ٢ ط.',
      points: 1,
    },
    {
      id: 'g24-q8',
      pageNumber: 9,
      questionNumber: '٨',
      questionText: 'إذا كان س عدد موجب، س × س = ٩ ، فإن س × س × س = ........',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨١', '٢٧', '-٢٧', '-٨١'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بما أن س عدد موجب و س × س = ٩، فإن س = ٣.\nإذاً س × س × س = ٣ × ٣ × ٣ = ٢٧.',
      points: 1,
    },
    {
      id: 'g24-q9',
      pageNumber: 10,
      questionNumber: '٩',
      questionText: 'إذا كان محيط المثلث = ٢٥ سم، قارن بين: القيمة الأولى: كسر{١}{٣٣} × س | القيمة الثانية: كسر{١}{٢٣} × س',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q9Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'محيط المثلث = مجموع أطوال أضلاعه = ٢٥ ← ١٠ + ١٢ + جذر{س} = ٢٥ ← جذر{س} = ٣ ← س = ٩.\nالقيمة الأولى = كسر{١}{٣٣} × ٩ = كسر{٩}{٣٣}.\nالقيمة الثانية = كسر{١}{٢٣} × ٩ = كسر{٩}{٢٣}.\nلأن البسط متساوٍ ومقام الثانية أصغر (٢٣ < ٣٣)، فإن القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g24-q10',
      pageNumber: 11,
      questionNumber: '١٠',
      questionText: 'إذا كان مساحة المربع = س، أوجد محيطه؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤ س', '٢ س', '٤ جذر{س}', '٢ جذر{س}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'طول ضلع المربع = جذر{المساحة} = جذر{س}.\nمحيط المربع = ٤ × طول الضلع = ٤ جذر{س}.',
      points: 1,
    },
    {
      id: 'g24-q11',
      pageNumber: 12,
      questionNumber: '١١',
      questionText: 'إذا كان متوسط خمسة أعداد ٩ ومتوسط ٤ أعداد منهم = ١٠ ، ما العدد الخامس؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٤', '٥', '٦'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مجموع الأعداد الخمسة = ٥ × ٩ = ٤٥.\nمجموع الأربعة أعداد = ٤ × ١٠ = ٤٠.\nالعدد الخامس = ٤٥ - ٤٠ = ٥.',
      points: 1,
    },
    {
      id: 'g24-q12',
      pageNumber: 13,
      questionNumber: '١٢',
      questionText: 'لدى نهى ٦ روابط مختلفة تريد نشرها في موقع الكتروني على صف واحد، بكم طريقة يمكن ترتيبها بشكل مختلف؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٢٠', '٢٤٠', '٣٦٠', '٧٢٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'عدد طرق ترتيب ٦ عناصر مختلفة في صف واحد = مضروب ٦:\n٦ × ٥ × ٤ × ٣ × ٢ × ١ = ٧٢٠ طريقة.',
      points: 1,
    },
    {
      id: 'g24-q13',
      pageNumber: 14,
      questionNumber: '١٣',
      questionText: 'إذا كان عدد طلاب الجامعة ٤٨٠٠ طالب، ما مجموع طلاب الماجستير والدكتوراة تقريباً؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q13Fig,
      choices: ['١٢٠٠', '٢٤٠٠', '٣٠٠٠', '٣٤٠٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'مجموع النسب في الشكل = ١٠٠٪.\nنسبة طلاب الماجستير = ١٠٠٪ - (١٠٪ + ٢٠٪ + ٤٥٪) = ٢٥٪.\nنسبة الماجستير والدكتوراة معاً = ٢٥٪ + ٤٥٪ = ٧٠٪.\nالعدد = كسر{٧٠}{١٠٠} × ٤٨٠٠ = ٣٣٦٠ ≈ ٣٤٠٠ طالب.',
      points: 1,
    },
    {
      id: 'g24-q14',
      pageNumber: 15,
      questionNumber: '١٤',
      questionText: 'مستطيل طول أحد أضلاعه = ٣ سم، والضلع الآخر مثليه، كم مساحته بالسنتيمتر المربع؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٢', '١٨', '١٦', '١٢'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الضلع الأول = ٣ سم، والضلع الآخر مثليه = ٢ × ٣ = ٦ سم.\nمساحة المستطيل = ٣ × ٦ = ١٨ سم^{٢}.',
      points: 1,
    },
    {
      id: 'g24-q15',
      pageNumber: 16,
      questionNumber: '١٥',
      questionText: 'قارن بين: القيمة الأولى: ق (أ ب̂ ج) | القيمة الثانية: ٤٠°',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q15Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 3,
      detailedExplanation: 'العمود النازل من الرأس أ ينصف القاعدة ب ج، مما يدل فقط على أن المثلث متطابق الضلعين (أ ب = أ ج) وأن ق(ب) = ق(ج)، دون تحديد قياس أي زاوية أو طول أي ضلع.\nلذلك المعطيات غير كافية للمقارنة.',
      points: 1,
    },
    {
      id: 'g24-q16',
      pageNumber: 17,
      questionNumber: '١٦',
      questionText: 'أوجد قيمة: ٣٠٠٣ × ١٠٠١',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٠٠٦٠٠٣', '٣٠٦٠٣', '٣٠٠٠٠٦٠٠٠٠٣', '٣٠٠٠٦٠٠٠٣'],
      correctChoiceIndex: 0,
      detailedExplanation: 'نوزع الضرب: ٣٠٠٣ × (١٠٠٠ + ١) = ٣٠٠٣٠٠٠ + ٣٠٠٣ = ٣٠٠٦٠٠٣.',
      points: 1,
    },
    {
      id: 'g24-q17',
      pageNumber: 18,
      questionNumber: '١٧',
      questionText: 'كسر{٣^{٢}}{٩} + ٣ = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٤', '٥', '٦'],
      correctChoiceIndex: 1,
      detailedExplanation: 'كسر{٣^{٢}}{٩} = كسر{٩}{٩} = ١.\nفيكون الناتج = ١ + ٣ = ٤.',
      points: 1,
    },
    {
      id: 'g24-q18',
      pageNumber: 19,
      questionNumber: '١٨',
      questionText: 'أوجد الحد التالي: ٢٥ ، ٢٣ ، ٢٠ ، ١٦ ، .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠', '١١', '١٢', '١٣'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نمط المتتابعة هو الطرح المتزايد بمقدار ١ في كل خطوة:\n٢٥ - ٢ = ٢٣\n٢٣ - ٣ = ٢٠\n٢٠ - ٤ = ١٦\n١٦ - ٥ = ١١.',
      points: 1,
    },
    {
      id: 'g24-q19',
      pageNumber: 20,
      questionNumber: '١٩',
      questionText: 'قارن بين: القيمة الأولى: مساحة المربع أ ب ج د | القيمة الثانية: مساحة المربع و ع د س إذا كان طول ضلعه = نصف طول ضلع المربع أ ب ج د',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بافتراض طول ضلع المربع أ ب ج د = ٤ سم، تكون مساحته = ٤ × ٤ = ١٦ سم^{٢}.\nيكون طول ضلع المربع و ع د س = ٢ سم، ومساحته = ٢ × ٢ = ٤ سم^{٢}.\nإذاً القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g24-q20',
      pageNumber: 21,
      questionNumber: '٢٠',
      questionText: 'عددان مكونان من رقمين، أحاد أحدهما يساوي عشرات العدد الآخر والعكس، والفرق بين العددين = ١٨ ، ما أحد هذين العددين؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٧٤', '٦٤', '٨٥', '٩٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بتجريب الخيارات وعكس خانات كل عدد:\n٧٤ - ٤٧ = ٢٧ (خطأ)\n٦٤ - ٤٦ = ١٨ (صحيح)\nإذاً أحد العددين هو ٦٤.',
      points: 1,
    },
    {
      id: 'g24-q21',
      pageNumber: 22,
      questionNumber: '٢١',
      questionText: 'شخص إذا عمل ١٥ يوم ينهي كسر{٥}{٧} من طباعة كتاب، في كم يوم ينهي بقية طباعة الكتاب؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦', '٧', '٨', '١٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'المتبقي من الكتاب = ١ - كسر{٥}{٧} = كسر{٢}{٧}.\nبالتناسب الطردي: كسر{٥}{٧} ← ١٥ يوم ، كسر{٢}{٧} ← س يوم.\nس = كسر{١٥ × كسر{٢}{٧}}{كسر{٥}{٧}} = كسر{١٥ × ٢}{٥} = ٦ أيام.',
      points: 1,
    },
    {
      id: 'g24-q22',
      pageNumber: 23,
      questionNumber: '٢٢',
      questionText: 'إذا كان عدد المقبولين في تخصص الاحياء = ٦٠ طالب، فإذا زادت نسبة القبول بنسبة ١٥٪، كم طالب تم قبوله بعد الزيادة؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q22Fig,
      choices: ['٩', '١٥', '٢٤', '٣٦'],
      correctChoiceIndex: 3,
      detailedExplanation: 'يمثل تخصص الأحياء ربع الدائرة (زاوية قائمة ٩٠°)، إذاً العدد الكلي للمقبولين = ٦٠ × ٤ = ٢٤٠ طالباً.\nمقدار الزيادة ١٥٪ من العدد الكلي = كسر{١٥}{١٠٠} × ٢٤٠ = ٣٦ طالباً.',
      points: 1,
    },
    {
      id: 'g24-q23',
      pageNumber: 24,
      questionNumber: '٢٣',
      questionText: 'إذا كان العدد الإجمالي = ١٨٠٠٠ ، كم العدد في القطاع الذي قياس زاويته ١٢٥° ؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q23Fig,
      choices: ['٤٣٠٠', '٦١٠٠', '٦٢٥٠', '٦٣٠٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'العدد في القطاع = كسر{قياس زاوية القطاع}{٣٦٠°} × العدد الإجمالي\n= كسر{١٢٥}{٣٦٠} × ١٨٠٠٠ = ١٢٥ × ٥٠ = ٦٢٥٠.',
      points: 1,
    },
    {
      id: 'g24-q24',
      pageNumber: 25,
      questionNumber: '٢٤',
      questionText: 'إذا كان المثلث متطابق الأضلاع وطول ضلعه = ٤ سم، ما إحداثيات النقطة (أ)؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q24Fig,
      choices: ['(٢ ، ٤)', '(٤ ، ٢)', '(٢ ، ٢ جذر{٢})', '(٢ ، ٢ جذر{٣})'],
      correctChoiceIndex: 3,
      detailedExplanation: 'الارتفاع الساقط من النقطة أ ينصف القاعدة (طولها ٤ سم) إلى جزأين طول كل منهما ٢ سم، فيكون الإحداثي السيني = ٢.\nمن نظرية فيثاغورس نجد الإحداثي الصادي (الارتفاع) = جذر{٤^{٢} - ٢^{٢}} = جذر{١٦ - ٤} = جذر{١٢} = ٢ جذر{٣}.\nإذاً إحداثيات أ هي (٢ ، ٢ جذر{٣}).',
      points: 1,
    },
    {
      id: 'g24-q25',
      pageNumber: 26,
      questionNumber: '٢٥',
      questionText: 'إذا كان سعر السهم يوم الأربعاء ٤ ريال وإجمالي سعر الأسهم يوم الأربعاء يساوي إجمالي السعر يوم الاثنين، كم سعر السهم يوم الاثنين؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q25Fig,
      choices: ['٢', '٣', '٦', '٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'من الرسم: عدد الأسهم يوم الأربعاء = ٣٠٠ سهم، وإجمالي السعر يوم الأربعاء = ٣٠٠ × ٤ = ١٢٠٠ ريال.\nعدد الأسهم يوم الاثنين = ٤٠٠ سهم، وبما أن إجمالي السعر متساوٍ، فإن:\nسعر السهم يوم الاثنين = كسر{١٢٠٠}{٤٠٠} = ٣ ريالات.',
      points: 1,
    },
    {
      id: 'g24-q26',
      pageNumber: 27,
      questionNumber: '٢٦',
      questionText: '٢^{٤} + ٢^{٤} + ٢^{٤} + ٢^{٤} + ٢^{٤} + ٢^{٤} + ٢^{٤} + ٢^{٤} = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢^{٦}', '٢^{٧}', '٢^{٨}', '٢^{٣٢}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'تكرر جمع ٢^{٤} ثماني مرات:\n٨ × ٢^{٤} = ٢^{٣} × ٢^{٤} = ٢^{٣ + ٤} = ٢^{٧}.',
      points: 1,
    },
    {
      id: 'g24-q27',
      pageNumber: 28,
      questionNumber: '٢٧',
      questionText: 'يدخر سعد ١٢٠٠ ريال شهرياً، قارن بين: القيمة الأولى: ١٤٤٠٠ | القيمة الثانية: ما يدخره في ١١ شهر',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'القيمة الثانية (ما يدخره في ١١ شهر) = ١١ × ١٢٠٠ = ١٣٢٠٠ ريال.\nبما أن ١٤٤٠٠ > ١٣٢٠٠، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g24-q28',
      pageNumber: 29,
      questionNumber: '٢٨',
      questionText: 'إذا كان س = ٦ ، ص = جذر{٢٥} ، أوجد قيمة س^{٢} - ٢ ص؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠', '١١', '١٦', '٢٦'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نعلم أن ص = جذر{٢٥} = ٥.\nبالتعويض: س^{٢} - ٢ ص = ٦^{٢} - (٢ × ٥) = ٣٦ - ١٠ = ٢٦.',
      points: 1,
    },
    {
      id: 'g24-q29',
      pageNumber: 30,
      questionNumber: '٢٩',
      questionText: 'بمناسبة يوم اللغة العربية، كتبت سلمى قصة من ٢٤ صفحة وكل صفحة بها (٢٠٠) كلمة، كم اجمالي عدد الكلمات في القصة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٤٠٠', '٣٦٠٠', '٤٨٠٠', '٧٢٠٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'إجمالي عدد الكلمات = ٢٤ × ٢٠٠ = ٤٨٠٠ كلمة.',
      points: 1,
    },
    {
      id: 'g24-q30',
      pageNumber: 31,
      questionNumber: '٣٠',
      questionText: 'ما نسبة المظلل إلى الشكل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q30Fig,
      choices: ['كسر{١}{١٦}', 'كسر{١}{٨}', 'كسر{٣}{١٦}', 'كسر{١}{٤}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'الشكل مقسم إلى ١٦ مربعاً صغيراً متطابقاً.\nالمناطق المظللة تتكون من مربعين كاملين + مثلثين كل منهما يساوي نصف مربع (مجموعهما = مربع واحد)، أي ٣ مربعات مظللة.\nإذاً النسبة = كسر{٣}{١٦}.',
      points: 1,
    },
    {
      id: 'g24-q31',
      pageNumber: 32,
      questionNumber: '٣١',
      questionText: 'أوجد قيمة: ٣,٥ × ١٠^{٣} + ٣,٥ × ١٠^{٤} + ٣,٥ × ١٠^{٥} ؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣٥٥٥٠٠٠', '٣٨٨٥٠٠', '٣٨٥٥٠٠', '٣٨٨٨٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نحول كل حد:\n٣,٥ × ١٠^{٣} = ٣٥٠٠\n٣,٥ × ١٠^{٤} = ٣٥٠٠٠\n٣,٥ × ١٠^{٥} = ٣٥٠٠٠٠\nبجمع القيم: ٣٥٠٠ + ٣٥٠٠٠ + ٣٥٠٠٠٠ = ٣٨٨٥٠٠.',
      points: 1,
    },
    {
      id: 'g24-q32',
      pageNumber: 33,
      questionNumber: '٣٢',
      questionText: 'إذا كان انتاج علب العصير = ١٠٠٠ علبة، كم عدد علب البرتقال؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q32Fig,
      choices: ['٢٥٠', '٥٠٠', '٧٥٠', '٨٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'يمثل قطاع البرتقال نصف الدائرة تماماً (٥٠٪).\nعدد علب البرتقال = كسر{١}{٢} × ١٠٠٠ = ٥٠٠ علبة.',
      points: 1,
    },
    {
      id: 'g24-q33',
      pageNumber: 34,
      questionNumber: '٣٣',
      questionText: 'ما باقي قسمة ٢٠ على ٩؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١', '٢', '٣', '٤'],
      correctChoiceIndex: 1,
      detailedExplanation: '٢٠ ÷ ٩ = ٢ والباقي ٢ (لأن ٢ × ٩ = ١٨ ، و ٢٠ - ١٨ = ٢).',
      points: 1,
    },
    {
      id: 'g24-q34',
      pageNumber: 35,
      questionNumber: '٣٤',
      questionText: 'ما اليوم الذي يساوي نصف يوم الاثنين تقريباً؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q34Fig,
      choices: ['الأحد', 'الثلاثاء', 'الأربعاء', 'الخميس'],
      correctChoiceIndex: 3,
      detailedExplanation: 'قيمة يوم الاثنين من الرسم = ٤٠، ونصفها = كسر{٤٠}{٢} = ٢٠.\nأقرب قيمة للـ ٢٠ في الرسم هي ٢٢,٥ في يوم الخميس.',
      points: 1,
    },
    {
      id: 'g24-q35',
      pageNumber: 36,
      questionNumber: '٣٥',
      questionText: 'خمسة أعداد أصغرهم صفر، فإن جميع الأعداد الباقية؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['موجبة', 'سالبة', 'أولية', 'فردية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بما أن الصفر هو أصغر الأعداد الخمسة، فإن جميع الأعداد الأربعة الباقية أكبر من الصفر، أي أنها أعداد موجبة.',
      points: 1,
    },
    {
      id: 'g24-q36',
      pageNumber: 37,
      questionNumber: '٣٦',
      questionText: 'مربع طول ضلعه = ٤ سم، قارن بين: القيمة الأولى: مساحة المربع عددياً | القيمة الثانية: ٤ أمثال محيط المربع عددياً',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'القيمة الأولى (مساحة المربع) = ٤ × ٤ = ١٦.\nمحيط المربع = ٤ × ٤ = ١٦ ← القيمة الثانية (٤ أمثال المحيط) = ٤ × ١٦ = ٦٤.\nإذاً القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g24-q37',
      pageNumber: 38,
      questionNumber: '٣٧',
      questionText: 'إذا كان كسر{جذر{١٤٤}}{٢^{س}} = ٣ ، أوجد قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١', '٢', '٣', '٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نعلم أن جذر{١٤٤} = ١٢.\nكسر{١٢}{٢^{س}} = ٣ ← ٢^{س} = كسر{١٢}{٣} = ٤ = ٢^{٢}.\nإذاً س = ٢.',
      points: 1,
    },
    {
      id: 'g24-q38',
      pageNumber: 39,
      questionNumber: '٣٨',
      questionText: '△ △ أ ب ج ، أ د ج متطابقا الأضلاع، أ ب = ٥ سم أوجد محيط المعين أ ب ج د ؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q38Fig,
      choices: ['٢٠', '٢٥', '٣٠', '٣٥'],
      correctChoiceIndex: 0,
      detailedExplanation: 'جميع أضلاع المعين متطابقة، وطول الضلع أ ب = ٥ سم.\nمحيط المعين = ٤ × ٥ = ٢٠ سم.',
      points: 1,
    },
    {
      id: 'g24-q39',
      pageNumber: 40,
      questionNumber: '٣٩',
      questionText: 'إذا كان سعر كيلو التفاح = ٦ ريال، سعر كيلو الموز = ٥ ريال، قارن بين: القيمة الأولى: سعر ١,٥ كيلو تفاح | القيمة الثانية: سعر ٢ كيلو موز',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'القيمة الأولى (سعر ١,٥ كيلو تفاح) = ١,٥ × ٦ = ٩ ريالات.\nالقيمة الثانية (سعر ٢ كيلو موز) = ٢ × ٥ = ١٠ ريالات.\nإذاً القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g24-q40',
      pageNumber: 41,
      questionNumber: '٤٠',
      questionText: 'أوجد ق ( ب أ̂ س )',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q40Fig,
      choices: ['٥٠', '٦٠', '٧٠', '٨٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'المثلث أ ب ج متطابق الأضلاع، لذا كل زاوية من زواياه تساوي ٦٠°.\nبما أن المستقيم ب ج يوازي المستقيم س ص، فإن ق(ب أ̂ س) = ق(أ ب̂ ج) = ٦٠° بالتبادل الداخلي.',
      points: 1,
    },
    {
      id: 'g24-q41',
      pageNumber: 42,
      questionNumber: '٤١',
      questionText: '٤,٩٩ - ٠,٤٩٥ = .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤,٤٠٥', '٤,٥٠٥', '٤,٤٩٥', '٤,٤٥٩'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نوحد المنازل العشرية: ٤,٩٩٠ - ٠,٤٩٥ = ٤,٤٩٥.',
      points: 1,
    },
    {
      id: 'g24-q42',
      pageNumber: 43,
      questionNumber: '٤٢',
      questionText: 'عددان موجبان الفرق بينهما ١٢ والنسبة بينهما ٥ : ٣ قارن بين: القيمة الأولى: العدد الأكبر | القيمة الثانية: ٢٦',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'الفرق بين الأجزاء = ٥ - ٣ = ٢ جزء، وهو يقابل ١٢.\nقيمة الجزء الواحد = كسر{١٢}{٢} = ٦.\nالعدد الأكبر = ٥ × ٦ = ٣٠.\nبما أن ٣٠ > ٢٦، فإن القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g24-q43',
      pageNumber: 44,
      questionNumber: '٤٣',
      questionText: 'يتسابق سعد وحسن في مضمار دائري طوله ٤٢٠ م، سعد بسرعة ٧ م/ث وحسن بسرعة ٥ م / ث، فإذا أكمل حسن دورتين. بكم متر يسبقه سعد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٤٠', '٣٣٦', '٣٦٠', '٤٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'طول الدورتين = ٢ × ٤٢٠ = ٨٤٠ م.\nزمن حسن لإكمال دورتين = كسر{٨٤٠}{٥} = ١٦٨ ثانية.\nالمسافة التي يقطعها سعد في ١٦٨ ثانية = ١٦٨ × ٧ = ١١٧٦ م.\nالفرق بينهما = ١١٧٦ - ٨٤٠ = ٣٣٦ متراً (أو فرق الزمن ٤٨ × ٧ = ٣٣٦ م).',
      points: 1,
    },
    {
      id: 'g24-q44',
      pageNumber: 45,
      questionNumber: '٤٤',
      questionText: 'ثلاثة أعداد مجموعهم = ٩٦ ، العدد الأكبر يساوي ٣ أمثال العدد الأصغر، والعدد الأوسط ثلثي العدد الأكبر، ما العدد الأصغر؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٤', '٢٠', '١٨', '١٦'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نفرض العدد الأصغر = س، فيكون الأكبر = ٣ س، والأوسط = كسر{٢}{٣} × ٣ س = ٢ س.\nالمجموع: س + ٢ س + ٣ س = ٩٦ ← ٦ س = ٩٦ ← س = كسر{٩٦}{٦} = ١٦.',
      points: 1,
    },
    {
      id: 'g24-q45',
      pageNumber: 46,
      questionNumber: '٤٥',
      questionText: 'باع تاجر سلعة بربح نصف المبلغ فإذا أراد وضع تخفيض بحيث يضمن هامش ربح، فيجب أن لا يتجاوز تخفيضاته نسبة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨٠٪', '٥٠٪', '٦٥٪', '٣٣٪'],
      correctChoiceIndex: 3,
      detailedExplanation: 'بفرض السعر الأصلي ١٠٠ والربح نصفه = ٥٠، فيكون سعر البيع = ١٥٠.\nلكي لا يخسر التاجر يجب أن لا يتجاوز التخفيض قيمة الربح (٥٠ من ١٥٠):\nنسبة التخفيض القصوى = كسر{٥٠}{١٥٠} × ١٠٠٪ = ٣٣,٣٪ ≈ ٣٣٪.',
      points: 1,
    },
    {
      id: 'g24-q46',
      pageNumber: 47,
      questionNumber: '٤٦',
      questionText: 'إذا كان مع محمد ١٩٥ ريال من فئة ٥ ، ١٠ ، ٥٠ وعدد الأوراق من كل فئة متساوي، فكم عدد الأوراق من كل فئة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١', '٢', '٣', '٤'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مجموع قيمة ورقة واحدة من كل فئة = ٥ + ١٠ + ٥٠ = ٦٥ ريالاً.\nعدد الأوراق من كل فئة = كسر{١٩٥}{٦٥} = ٣ أوراق.',
      points: 1,
    },
    {
      id: 'g24-q47',
      pageNumber: 48,
      questionNumber: '٤٧',
      questionText: 'إذا كان كسر{٥}{٩} - كسر{٣}{س} = كسر{٣٧}{٧٢} ، أوجد قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٩', '١٨', '٣٦', '٧٢'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نوحد المقام لـ كسر{٥}{٩} ليصبح ٧٢ بالضرب في ٨:\nكسر{٤٠}{٧٢} - كسر{٣}{س} = كسر{٣٧}{٧٢}.\nإذاً كسر{٣}{س} = كسر{٤٠}{٧٢} - كسر{٣٧}{٧٢} = كسر{٣}{٧٢} ← س = ٧٢.',
      points: 1,
    },
    {
      id: 'g24-q48',
      pageNumber: 49,
      questionNumber: '٤٨',
      questionText: 'إذا كان : جذر{س} = جذر[٣]{٦٤} ، فإن س = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢^{٣}', '٢^{٤}', '٢^{٥}', '٢^{٦}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نعلم أن جذر[٣]{٦٤} = ٤.\nإذاً جذر{س} = ٤، وبتربيع الطرفين: س = ٤^{٢} = ١٦ = ٢^{٤}.',
      points: 1,
    },
  ];
}
