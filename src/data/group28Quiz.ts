import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q2 (Page 3): Triangle with left slant = left base segment = right slant (|| tick marks),
// bottom-left angle = ٢٠°, top-right angle = س
const Q2_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="240" viewBox="0 0 380 240">
  <rect width="380" height="240" fill="#ffffff"/>
  <!-- Apex A(186, 36), Left B(64, 198), Base split D(218, 198), Right C(298, 198) -->
  <polygon points="186,36 64,198 298,198" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="186" y1="36" x2="218" y2="198" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Double tick marks || on AB, BD, AC -->
  <g stroke="#0F172A" stroke-width="2.2">
    <!-- AB midpoint (125, 117) -->
    <line x1="115" y1="111" x2="132" y2="124"/>
    <line x1="119" y1="106" x2="136" y2="119"/>
    <!-- BD midpoint (141, 198) -->
    <line x1="138" y1="189" x2="138" y2="207"/>
    <line x1="145" y1="189" x2="145" y2="207"/>
    <!-- AC midpoint (242, 117) -->
    <line x1="232" y1="123" x2="249" y2="110"/>
    <line x1="236" y1="128" x2="253" y2="115"/>
  </g>
  <text x="108" y="188" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">٢٠°</text>
  <text x="210" y="96" font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q4 (Page 5): Bar chart for years ٢٠٠٧..٢٠١٢ -> ٢٠, ٣٠, ٤٠, ٣٠, ١٩, ١٩
const Q4_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="310" viewBox="0 0 520 310">
  <rect width="520" height="310" fill="#ffffff"/>
  <rect x="14" y="14" width="492" height="282" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Grid y=46..244 (6 steps of 33px, 10 units = 33px, 1 unit = 3.3px) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="68" y1="46" x2="486" y2="46"/>
    <line x1="68" y1="79" x2="486" y2="79"/>
    <line x1="68" y1="112" x2="486" y2="112"/>
    <line x1="68" y1="145" x2="486" y2="145"/>
    <line x1="68" y1="178" x2="486" y2="178"/>
    <line x1="68" y1="211" x2="486" y2="211"/>
  </g>
  <line x1="68" y1="244" x2="486" y2="244" stroke="#94A3B8" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="58" y="51">٦٠</text>
    <text x="58" y="84">٥٠</text>
    <text x="58" y="117">٤٠</text>
    <text x="58" y="150">٣٠</text>
    <text x="58" y="183">٢٠</text>
    <text x="58" y="216">١٠</text>
    <text x="58" y="249">٠</text>
  </g>
  <!-- Bars: x centers 104, 174, 244, 314, 384, 454; width 26 -->
  <g fill="#3B72C4">
    <rect x="91" y="178" width="26" height="66"/>
    <rect x="161" y="145" width="26" height="99"/>
    <rect x="231" y="112" width="26" height="132"/>
    <rect x="301" y="145" width="26" height="99"/>
    <rect x="371" y="181.3" width="26" height="62.7"/>
    <rect x="441" y="181.3" width="26" height="62.7"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="104" y="168">٢٠</text>
    <text x="174" y="135">٣٠</text>
    <text x="244" y="102">٤٠</text>
    <text x="314" y="135">٣٠</text>
    <text x="384" y="171">١٩</text>
    <text x="454" y="171">١٩</text>
  </g>
  <g font-family="Cairo, Arial" font-size="15" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="104" y="274">٢٠٠٧</text>
    <text x="174" y="274">٢٠٠٨</text>
    <text x="244" y="274">٢٠٠٩</text>
    <text x="314" y="274">٢٠١٠</text>
    <text x="384" y="274">٢٠١١</text>
    <text x="454" y="274">٢٠١٢</text>
  </g>
</svg>`;

// Q7 (Page 8): Pie chart - right half راسب (180°), left half split into ممتاز (45°), مقبول (45°), جيد (60°), جيد جداً (30°)
const Q7_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="280" viewBox="0 0 320 280">
  <rect width="320" height="280" fill="#ffffff"/>
  <!-- Circle center (160, 140), r=112 -->
  <circle cx="160" cy="140" r="112" fill="#ffffff" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Vertical diameter (270° to 90°) -->
  <line x1="160" y1="28" x2="160" y2="252" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Horizontal left radius (180°): between مقبول (45°) and جيد (60°) -->
  <line x1="160" y1="140" x2="48" y2="140" stroke="#0F172A" stroke-width="2.2"/>
  <!-- 225° ray (top-left 45° from vertical): (160 - 79.2, 140 - 79.2) = (80.8, 60.8) -->
  <line x1="160" y1="140" x2="80.8" y2="60.8" stroke="#0F172A" stroke-width="2.2"/>
  <!-- 120° ray (60° below horizontal left, 30° left of bottom vertical): (160 - 56, 140 + 97) = (104, 237) -->
  <line x1="160" y1="140" x2="104" y2="237" stroke="#0F172A" stroke-width="2.2"/>

  <g font-family="Cairo, Arial" fill="#0F172A" text-anchor="middle" font-weight="bold">
    <text x="215" y="148" font-size="22">راسب</text>
    <text x="128" y="68" font-size="18">ممتاز</text>
    <text x="90" y="110" font-size="16">مقبول</text>
    <text x="114" y="128" font-size="15">٤٥°</text>
    <text x="86" y="168" font-size="18">جيد</text>
    <text x="112" y="162" font-size="15">٦٠°</text>
    <text x="132" y="204" font-size="14">٣٠°</text>
    <text x="122" y="226" font-size="14">جيد جدًا</text>
  </g>
</svg>`;

// Q17 (Page 18): Square with top ٦ سم, center vertical segment ٢ سم, left & right orange trapezoids
const Q17_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="270" viewBox="0 0 320 270">
  <rect width="320" height="270" fill="#ffffff"/>
  <text x="155" y="42" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٦ سم</text>
  <!-- Square x=65..245 (side 180), y=54..234. Mid x=155. Center segment y=114..174 (60px = 2cm) -->
  <polygon points="65,54 155,114 155,174 65,234" fill="#F59E0B" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <polygon points="245,54 155,114 155,174 245,234" fill="#F59E0B" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <rect x="65" y="54" width="180" height="180" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <text x="165" y="150" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="start">٢ سم</text>
</svg>`;

// Q18 (Page 19): Two right triangles sharing bottom-middle vertex on horizontal line
// Left triangle: right angle bottom-left, top-left = ٤٠°; Right triangle: right angle bottom-right, top-right = ٥٠°
const Q18_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="240" viewBox="0 0 420 240">
  <rect width="420" height="240" fill="#ffffff"/>
  <!-- Base y=198 from x=58 to x=362, shared vertex at x=210 -->
  <polygon points="58,198 58,52 210,198" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <polygon points="362,198 362,52 210,198" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Orange right-angle markers -->
  <rect x="58" y="176" width="22" height="22" fill="#FDBA74" stroke="#0F172A" stroke-width="2"/>
  <rect x="340" y="176" width="22" height="22" fill="#FDBA74" stroke="#0F172A" stroke-width="2"/>
  <text x="82" y="106" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٤٠°</text>
  <text x="336" y="106" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٥٠°</text>
  <text x="210" y="172" font-family="Cairo, Arial" font-size="24" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
</svg>`;

// Q19 (Page 20): Right triangle with orange right angle bottom-right, vertical leg أ, horizontal leg ب, hypotenuse ١٣ م
const Q19_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
  <rect width="320" height="240" fill="#ffffff"/>
  <polygon points="236,38 236,192 66,192" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <rect x="216" y="172" width="20" height="20" fill="#FDBA74" stroke="#0F172A" stroke-width="2"/>
  <text x="254" y="122" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="start">أ</text>
  <text x="151" y="220" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">ب</text>
  <text x="130" y="102" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="end">١٣ م</text>
</svg>`;

// Q21 (Page 22): Square أ ب ج د with midpoint ticks on all 8 half-sides and inscribed rotated square
const Q21_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="290" viewBox="0 0 320 290">
  <rect width="320" height="290" fill="#ffffff"/>
  <!-- Square x=65..255 (side 190), y=48..238, midpoints (160,48), (255,143), (160,238), (65,143) -->
  <rect x="65" y="48" width="190" height="190" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <polygon points="160,48 255,143 160,238 65,143" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Midpoint tick marks on 8 half-sides -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="112.5" y1="39" x2="112.5" y2="57"/>
    <line x1="207.5" y1="39" x2="207.5" y2="57"/>
    <line x1="112.5" y1="229" x2="112.5" y2="247"/>
    <line x1="207.5" y1="229" x2="207.5" y2="247"/>
    <line x1="56" y1="95.5" x2="74" y2="95.5"/>
    <line x1="56" y1="190.5" x2="74" y2="190.5"/>
    <line x1="246" y1="95.5" x2="264" y2="95.5"/>
    <line x1="246" y1="190.5" x2="264" y2="190.5"/>
  </g>
  <g font-family="Cairo, Arial" font-size="22" font-weight="bold" fill="#0F172A">
    <text x="272" y="54" text-anchor="start">أ</text>
    <text x="48" y="54" text-anchor="end">ب</text>
    <text x="48" y="248" text-anchor="end">ج</text>
    <text x="272" y="248" text-anchor="start">د</text>
  </g>
</svg>`;

// Q22 (Page 23): Triangle أ ب د with median/altitude أ ج to base ب د; أ ب = ٩ سم, أ د = ٨ سم, ticks on أ ج & ج د
const Q22_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="250" viewBox="0 0 380 250">
  <rect width="380" height="250" fill="#ffffff"/>
  <!-- Apex أ(186, 44), Right ب(306, 194), Left د(66, 194), Mid ج(186, 194) -->
  <polygon points="186,44 306,194 66,194" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="186" y1="44" x2="186" y2="194" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Single tick marks on أ ج and ج د -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="176" y1="119" x2="196" y2="119"/>
    <line x1="126" y1="184" x2="126" y2="204"/>
  </g>
  <g font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A">
    <text x="196" y="36" text-anchor="start">أ</text>
    <text x="320" y="200" text-anchor="start">ب</text>
    <text x="186" y="224" text-anchor="middle">ج</text>
    <text x="52" y="200" text-anchor="end">د</text>
    <text x="262" y="106" text-anchor="start">٩ سم</text>
    <text x="110" y="106" text-anchor="end">٨ سم</text>
  </g>
</svg>`;

// Q24 (Page 25): Triangle with apex أ, perpendicular أ ب (right angle on right side of ب),
// vertex ج bottom-left, أ ج = ٣ جذر{٢}, equal ticks | on أ ب and ب ج
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="260" viewBox="0 0 380 260">
  <rect width="380" height="260" fill="#ffffff"/>
  <!-- Apex أ(190, 42), Left ج(62, 204), Foot ب(190, 204), Right corner(318, 204) -->
  <polygon points="190,42 318,204 62,204" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <line x1="190" y1="42" x2="190" y2="204" stroke="#0F172A" stroke-width="2.4"/>
  <rect x="190" y="182" width="22" height="22" fill="#FDBA74" stroke="#0F172A" stroke-width="2"/>
  <!-- Equal tick marks on أ ب and ب ج -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="180" y1="123" x2="200" y2="123"/>
    <line x1="126" y1="194" x2="126" y2="214"/>
  </g>
  <g font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A">
    <text x="198" y="34" text-anchor="start">أ</text>
    <text x="190" y="232" text-anchor="middle">ب</text>
    <text x="50" y="216" text-anchor="end">ج</text>
  </g>
  <!-- Radical expression ٣ جذر{٢} -->
  <text x="90" y="108" font-family="Cairo, Arial" font-size="21" font-weight="bold" fill="#0F172A" text-anchor="middle">٣</text>
  <path d="M 74 96 L 68 96 L 56 122 L 49 108" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="36" y1="96" x2="74" y2="96" stroke="#0F172A" stroke-width="2.2"/>
  <text x="48" y="118" font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A" text-anchor="middle">٢</text>
</svg>`;

// Q29 (Page 30): Square with midpoint ticks on all 8 half-sides and inscribed midpoint square
const Q29_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="270" viewBox="0 0 300 270">
  <rect width="300" height="270" fill="#ffffff"/>
  <!-- Square x=55..245 (side 190), y=40..230 -->
  <rect x="55" y="40" width="190" height="190" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <polygon points="150,40 245,135 150,230 55,135" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="102.5" y1="31" x2="102.5" y2="49"/>
    <line x1="197.5" y1="31" x2="197.5" y2="49"/>
    <line x1="102.5" y1="221" x2="102.5" y2="239"/>
    <line x1="197.5" y1="221" x2="197.5" y2="239"/>
    <line x1="46" y1="87.5" x2="64" y2="87.5"/>
    <line x1="46" y1="182.5" x2="64" y2="182.5"/>
    <line x1="236" y1="87.5" x2="254" y2="87.5"/>
    <line x1="236" y1="182.5" x2="254" y2="182.5"/>
  </g>
</svg>`;

// Q32 (Page 33): 3D wireframe cube
const Q32_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="260" viewBox="0 0 300 260">
  <rect width="300" height="260" fill="#ffffff"/>
  <!-- Front face: (62,74) to (206,218); Back face: (96,36) to (240,180) -->
  <rect x="96" y="36" width="144" height="144" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <rect x="62" y="74" width="144" height="144" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <g stroke="#0F172A" stroke-width="2.4">
    <line x1="62" y1="74" x2="96" y2="36"/>
    <line x1="206" y1="74" x2="240" y2="36"/>
    <line x1="62" y1="218" x2="96" y2="180"/>
    <line x1="206" y1="218" x2="240" y2="180"/>
  </g>
</svg>`;

// Q33 (Page 34): Grouped bar chart شهر ١..٤ with إيرادات (blue = 30 all) and مصروفات (orange = 40, 35, 25, 20)
const Q33_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="320" viewBox="0 0 520 320">
  <rect width="520" height="320" fill="#ffffff"/>
  <rect x="14" y="14" width="492" height="292" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Grid y=44..260 (9 steps of 24px, 5 units = 24px, 1 unit = 4.8px) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="66" y1="44" x2="404" y2="44"/>
    <line x1="66" y1="68" x2="404" y2="68"/>
    <line x1="66" y1="92" x2="404" y2="92"/>
    <line x1="66" y1="116" x2="404" y2="116"/>
    <line x1="66" y1="140" x2="404" y2="140"/>
    <line x1="66" y1="164" x2="404" y2="164"/>
    <line x1="66" y1="188" x2="404" y2="188"/>
    <line x1="66" y1="212" x2="404" y2="212"/>
    <line x1="66" y1="236" x2="404" y2="236"/>
  </g>
  <line x1="66" y1="260" x2="404" y2="260" stroke="#94A3B8" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="56" y="49">٤٥</text>
    <text x="56" y="73">٤٠</text>
    <text x="56" y="97">٣٥</text>
    <text x="56" y="121">٣٠</text>
    <text x="56" y="145">٢٥</text>
    <text x="56" y="169">٢٠</text>
    <text x="56" y="193">١٥</text>
    <text x="56" y="217">١٠</text>
    <text x="56" y="241">٥</text>
    <text x="56" y="265">٠</text>
  </g>
  <!-- Group 1 (center 108): blue 30 (y=116), orange 40 (y=68) -->
  <rect x="86" y="116" width="18" height="144" fill="#3B72C4"/>
  <rect x="110" y="68" width="18" height="192" fill="#E87A35"/>
  <!-- Group 2 (center 192): blue 30 (y=116), orange 35 (y=92) -->
  <rect x="170" y="116" width="18" height="144" fill="#3B72C4"/>
  <rect x="194" y="92" width="18" height="168" fill="#E87A35"/>
  <!-- Group 3 (center 276): blue 30 (y=116), orange 25 (y=140) -->
  <rect x="254" y="116" width="18" height="144" fill="#3B72C4"/>
  <rect x="278" y="140" width="18" height="120" fill="#E87A35"/>
  <!-- Group 4 (center 360): blue 30 (y=116), orange 20 (y=164) -->
  <rect x="338" y="116" width="18" height="144" fill="#3B72C4"/>
  <rect x="362" y="164" width="18" height="96" fill="#E87A35"/>

  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="108" y="286">شهر ١</text>
    <text x="192" y="286">شهر ٢</text>
    <text x="276" y="286">شهر ٣</text>
    <text x="360" y="286">شهر ٤</text>
  </g>
  <!-- Legend -->
  <rect x="422" y="128" width="13" height="13" fill="#3B72C4"/>
  <text x="442" y="139" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="start">إيرادات</text>
  <rect x="422" y="160" width="13" height="13" fill="#E87A35"/>
  <text x="442" y="171" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="start">مصروفات</text>
</svg>`;

// Q39 (Page 40): Large square with 3 small orange corner squares (top-right, bottom-right, bottom-left)
const Q39_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="260" viewBox="0 0 280 260">
  <rect width="280" height="260" fill="#ffffff"/>
  <!-- Large square x=44..236 (192x192), y=34..226; small square side = 64 -->
  <rect x="172" y="34" width="64" height="64" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2"/>
  <rect x="44" y="162" width="64" height="64" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2"/>
  <rect x="172" y="162" width="64" height="64" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2"/>
  <rect x="44" y="34" width="192" height="192" fill="none" stroke="#0F172A" stroke-width="2.8"/>
</svg>`;

// Q40 (Page 41): Pie chart - مدارس ١٥٪ (top), التعليم س (right), جامعات ٣١٪ (bottom), unlabeled left sector
const Q40_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="280" viewBox="0 0 320 280">
  <rect width="320" height="280" fill="#ffffff"/>
  <circle cx="160" cy="140" r="112" fill="#ffffff" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Rays from center (160,140): top-left (-132°, cos=-0.669, sin=-0.743), top-right (-45°, cos=0.707, sin=-0.707),
       bottom-right (36°, cos=0.809, sin=0.588), bottom-left (162°, cos=-0.951, sin=0.309) -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="160" y1="140" x2="85.1" y2="56.8"/>
    <line x1="160" y1="140" x2="239.2" y2="60.8"/>
    <line x1="160" y1="140" x2="250.6" y2="205.8"/>
    <line x1="160" y1="140" x2="53.5" y2="174.6"/>
  </g>
  <g font-family="Cairo, Arial" fill="#0F172A" text-anchor="middle" font-weight="bold">
    <text x="160" y="72" font-size="19">مدارس</text>
    <text x="160" y="98" font-size="16">١٥٪</text>
    <text x="225" y="136" font-size="18">التعليم</text>
    <text x="218" y="162" font-size="19">س</text>
    <text x="158" y="202" font-size="19">جامعات</text>
    <text x="158" y="228" font-size="16">٣١٪</text>
  </g>
</svg>`;

// Q43 (Page 44): Grouped bar chart of pilgrims by country in ١٤٣٢ (blue) & ١٤٣٣ (orange)
const Q43_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="330" viewBox="0 0 540 330">
  <rect width="540" height="330" fill="#ffffff"/>
  <rect x="14" y="14" width="512" height="302" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Grid y=42..252 (7 steps of 30px, 50,000 units = 30px, 10,000 = 6px) -->
  <g stroke="#E2E8F0" stroke-width="1.2">
    <line x1="94" y1="42" x2="434" y2="42"/>
    <line x1="94" y1="72" x2="434" y2="72"/>
    <line x1="94" y1="102" x2="434" y2="102"/>
    <line x1="94" y1="132" x2="434" y2="132"/>
    <line x1="94" y1="162" x2="434" y2="162"/>
    <line x1="94" y1="192" x2="434" y2="192"/>
    <line x1="94" y1="222" x2="434" y2="222"/>
  </g>
  <line x1="94" y1="252" x2="434" y2="252" stroke="#94A3B8" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="end">
    <text x="84" y="47">٣٥٠٠٠٠</text>
    <text x="84" y="77">٣٠٠٠٠٠</text>
    <text x="84" y="107">٢٥٠٠٠٠</text>
    <text x="84" y="137">٢٠٠٠٠٠</text>
    <text x="84" y="167">١٥٠٠٠٠</text>
    <text x="84" y="197">١٠٠٠٠٠</text>
    <text x="84" y="227">٥٠٠٠٠</text>
    <text x="84" y="257">٠</text>
  </g>
  <!-- اليمن (center 136): 190k (y=138), 200k (y=132) -->
  <rect x="114" y="138" width="18" height="114" fill="#3B72C4"/>
  <rect x="138" y="132" width="18" height="120" fill="#E87A35"/>
  <!-- فلسطين (center 221): 125k (y=177), 125k (y=177) -->
  <rect x="199" y="177" width="18" height="75" fill="#3B72C4"/>
  <rect x="223" y="177" width="18" height="75" fill="#E87A35"/>
  <!-- مصر (center 306): 275k (y=87), 325k (y=57) -->
  <rect x="284" y="87" width="18" height="165" fill="#3B72C4"/>
  <rect x="308" y="57" width="18" height="195" fill="#E87A35"/>
  <!-- الكويت (center 391): 25k (y=237), 20k (y=240) -->
  <rect x="369" y="237" width="18" height="15" fill="#3B72C4"/>
  <rect x="393" y="240" width="18" height="12" fill="#E87A35"/>

  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="136" y="284">اليمن</text>
    <text x="221" y="284">فلسطين</text>
    <text x="306" y="284">مصر</text>
    <text x="391" y="284">الكويت</text>
  </g>
  <!-- Legend -->
  <rect x="452" y="128" width="13" height="13" fill="#3B72C4"/>
  <text x="472" y="139" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="start">١٤٣٢</text>
  <rect x="452" y="160" width="13" height="13" fill="#E87A35"/>
  <text x="472" y="171" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="start">١٤٣٣</text>
</svg>`;

// Q46 (Page 47): Vertical rectangle with top-right smaller rectangle labeled حديقة (5 vertical, 4 horizontal)
const Q46_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="310" viewBox="0 0 280 310">
  <rect width="280" height="310" fill="#ffffff"/>
  <rect x="65" y="28" width="150" height="252" fill="none" stroke="#0F172A" stroke-width="2.6"/>
  <rect x="138" y="28" width="77" height="84" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <text x="176.5" y="76" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">حديقة</text>
  <text x="122" y="76" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="end">٥</text>
  <text x="176.5" y="138" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">٤</text>
</svg>`;

// Q47 (Page 48): Concentric circle diagram: inner circle ٦, outer ring split into 5 sectors (١..٥)
const Q47_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="260" viewBox="0 0 280 260">
  <rect width="280" height="260" fill="#ffffff"/>
  <!-- Outer r=102, inner r=38 at (140, 130) -->
  <circle cx="140" cy="130" r="102" fill="#ffffff" stroke="#0F172A" stroke-width="2.4"/>
  <circle cx="140" cy="130" r="38" fill="#ffffff" stroke="#0F172A" stroke-width="2.2"/>
  <!-- 5 radial dividers in outer ring at angles -126°, -54°, 18°, 90°, 162° -->
  <g stroke="#0F172A" stroke-width="2.2">
    <line x1="117.7" y1="99.3" x2="80.0" y2="47.5"/>
    <line x1="162.3" y1="99.3" x2="200.0" y2="47.5"/>
    <line x1="176.1" y1="141.7" x2="237.0" y2="161.5"/>
    <line x1="140.0" y1="168.0" x2="140.0" y2="232.0"/>
    <line x1="103.9" y1="141.7" x2="43.0" y2="161.5"/>
  </g>
  <g font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="140" y="68">١</text>
    <text x="206" y="114">٢</text>
    <text x="184" y="192">٣</text>
    <text x="96" y="192">٤</text>
    <text x="74" y="114">٥</text>
    <text x="140" y="137">٦</text>
  </g>
</svg>`;

// Q48 (Page 49): Two parallel lines with right arrows, chevron between them (٣٧°, ٤٣°), reflex outer angle س
const Q48_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="240" viewBox="0 0 380 240">
  <rect width="380" height="240" fill="#ffffff"/>
  <!-- Top parallel line y=48, bottom parallel line y=194 -->
  <line x1="48" y1="48" x2="322" y2="48" stroke="#0F172A" stroke-width="2.6"/>
  <line x1="48" y1="194" x2="322" y2="194" stroke="#0F172A" stroke-width="2.6"/>
  <!-- Parallel arrows pointing right -->
  <polyline points="168,40 182,48 168,56" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <polyline points="168,186 182,194 168,202" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- Chevron vertex (172, 118) -->
  <polyline points="322,48 172,118 322,194" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
  <g font-family="Cairo, Arial" font-size="20" font-weight="bold" fill="#0F172A">
    <text x="242" y="75" text-anchor="middle">٣٧°</text>
    <text x="242" y="182" text-anchor="middle">٤٣°</text>
    <text x="144" y="128" font-size="24" text-anchor="end">س</text>
  </g>
</svg>`;

export async function buildGroup28QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    q2Fig,
    q4Fig,
    q7Fig,
    q17Fig,
    q18Fig,
    q19Fig,
    q21Fig,
    q22Fig,
    q24Fig,
    q29Fig,
    q32Fig,
    q33Fig,
    q39Fig,
    q40Fig,
    q43Fig,
    q46Fig,
    q47Fig,
    q48Fig,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q2_SVG),
    svgStringToPngDataUrl(Q4_SVG),
    svgStringToPngDataUrl(Q7_SVG),
    svgStringToPngDataUrl(Q17_SVG),
    svgStringToPngDataUrl(Q18_SVG),
    svgStringToPngDataUrl(Q19_SVG),
    svgStringToPngDataUrl(Q21_SVG),
    svgStringToPngDataUrl(Q22_SVG),
    svgStringToPngDataUrl(Q24_SVG),
    svgStringToPngDataUrl(Q29_SVG),
    svgStringToPngDataUrl(Q32_SVG),
    svgStringToPngDataUrl(Q33_SVG),
    svgStringToPngDataUrl(Q39_SVG),
    svgStringToPngDataUrl(Q40_SVG),
    svgStringToPngDataUrl(Q43_SVG),
    svgStringToPngDataUrl(Q46_SVG),
    svgStringToPngDataUrl(Q47_SVG),
    svgStringToPngDataUrl(Q48_SVG),
  ]);

  return [
    {
      id: 'g28-q1',
      pageNumber: 2,
      questionNumber: '١',
      questionText: 'توزع جمعية خيرية مبلغ ٦٠٥٠٠ ريال على ٢٢ محتاج، ما نصيب الشخص الواحد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٢٥٠', '٢٥٠٠', '٢٧٥٠', '٢٩٠٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نصيب الشخص الواحد = كسر{٦٠٥٠٠}{٢٢} = ٢٧٥٠ ريال.\nويمكن التحقق بالضرب: ٢٧٥٠ × ٢٢ = ٦٠٥٠٠.',
      points: 1,
    },
    {
      id: 'g28-q2',
      pageNumber: 3,
      questionNumber: '٢',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q2Fig,
      choices: ['٢٠', '٣٠', '٦٠', '٨٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'في المثلث الأيسر المتطابق الضلعين: زاوية الرأس = ٢٠°، إذاً كل من زاويتي القاعدة = كسر{١٨٠° - ٢٠°}{٢} = ٨٠°.\nوفي المثلث الكبير المتطابق الضلعين: زاوية القاعدة اليمنى تساوي ٢٠° بالتطابق.\nبالتالي الزاوية المجاورة للزاوية ٨٠° على الخط المستقيم = ١٨٠° - ٨٠° = ١٠٠°.\nفي المثلث الأيمن: س = ١٨٠° - (١٠٠° + ٢٠°) = ٦٠°.',
      points: 1,
    },
    {
      id: 'g28-q3',
      pageNumber: 4,
      questionNumber: '٣',
      questionText: 'إذا وُلد نواف بعد مولد محمد بـ ٤ سنوات وعُمر نواف كسر{٧}{٨} عُمر محمد، ما عُمر نواف؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢٢', '٢٤', '٢٨', '٣٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'الفرق بين عمر محمد وعمر نواف = ٤ سنوات، وعمر نواف = كسر{٧}{٨} عمر محمد، أي أن الفرق يمثل كسر{١}{٨} عمر محمد.\nإذاً عمر محمد = ٤ × ٨ = ٣٢ سنة.\nعمر نواف = كسر{٧}{٨} × ٣٢ = ٢٨ سنة.',
      points: 1,
    },
    {
      id: 'g28-q4',
      pageNumber: 5,
      questionNumber: '٤',
      questionText: 'ما الأعوام الأقرب في الإنتاج من عام ٢٠٠٧؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q4Fig,
      choices: ['٢٠٠٨، ٢٠٠٩', '٢٠٠٩، ٢٠١٠', '٢٠١٠، ٢٠١١', '٢٠١١، ٢٠١٢'],
      correctChoiceIndex: 3,
      detailedExplanation: 'من الرسم البياني: إنتاج عام ٢٠٠٧ = ٢٠.\nوإنتاج عامي ٢٠١١ و ٢٠١٢ = ١٩ لكل منهما، وهي القيمة الأقرب إلى ٢٠.',
      points: 1,
    },
    {
      id: 'g28-q5',
      pageNumber: 6,
      questionNumber: '٥',
      questionText: 'إذا كان س = ٤ ص، قارن بين: القيمة الأولى: س | القيمة الثانية: ص^{٢}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نختبر قيماً مختلفة للمتغير ص:\n• عند ص = ٢: س = ٨، ص^{٢} = ٤ ← القيمة الأولى أكبر.\n• عند ص = ١٠: س = ٤٠، ص^{٢} = ١٠٠ ← القيمة الثانية أكبر.\nبما أنه يمكن الحصول على إجابتين مختلفتين، فإن المعطيات غير كافية.',
      points: 1,
    },
    {
      id: 'g28-q6',
      pageNumber: 7,
      questionNumber: '٦',
      questionText: 'أحمد قطع مع عائلته المسافة من مكة إلى المدينة في ٥ ساعات، ما سرعة أحمد إذا كانت المسافة بين المدينة ومكة ٥٠٠ كم؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥٠ كم/س', '١٠٠ كم/س', '١٢٠ كم/س', '١٤٠ كم/س'],
      correctChoiceIndex: 1,
      detailedExplanation: 'السرعة = كسر{المسافة}{الزمن} = كسر{٥٠٠}{٥} = ١٠٠ كم/س.',
      points: 1,
    },
    {
      id: 'g28-q7',
      pageNumber: 8,
      questionNumber: '٧',
      questionText: 'عدد الطلاب الحاصلين على مقبول يساوي عدد الطلاب الحاصلين على ....',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q7Fig,
      choices: ['جيد', 'جيد جدًا', 'راسب', 'ممتاز'],
      correctChoiceIndex: 3,
      detailedExplanation: 'النصف الأيسر من الدائرة يساوي ١٨٠°.\nزاوية قطاع ممتاز = ١٨٠° - (٤٥° + ٦٠° + ٣٠°) = ١٨٠° - ١٣٥° = ٤٥°.\nبما أن زاوية مقبول = ٤٥° أيضاً، فإن عدد الحاصلين على مقبول يساوي عدد الحاصلين على ممتاز.',
      points: 1,
    },
    {
      id: 'g28-q8',
      pageNumber: 9,
      questionNumber: '٨',
      questionText: 'في المدرسة، إذا كان كل ١٥ طالب يشرف عليهم ٢ معلم، فكم عدد المعلمين إذا كان عدد الطلاب ٤٥٠؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٦٥', '٦٠', '١٢٠', '٣٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بالتناسب الطردي:\nعدد المعلمين = كسر{٤٥٠ × ٢}{١٥} = ٣٠ × ٢ = ٦٠ معلماً.',
      points: 1,
    },
    {
      id: 'g28-q9',
      pageNumber: 10,
      questionNumber: '٩',
      questionText: 'إذا كانت تكلفة رحلة ٥٤٠٠ ريال واشترك ١٢ طالب في الرحلة، قارن بين: القيمة الأولى: ما يدفعه ٤ طلاب | القيمة الثانية: ١٨٠٠ ريال',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بما أن ٤ طلاب يمثلون ثلث الـ ١٢ طالباً:\nالقيمة الأولى (ما يدفعه ٤ طلاب) = كسر{٥٤٠٠}{٣} = ١٨٠٠ ريال.\nالقيمة الثانية = ١٨٠٠ ريال.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g28-q10',
      pageNumber: 11,
      questionNumber: '١٠',
      questionText: 'إذا كانت الساعة الآن الثامنة مساءً، كم تكون الساعة بعد ٥٤٠٠٠ ثانية؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٩ صباحًا', '١٠ صباحًا', '١١ صباحًا', '١١ مساءً'],
      correctChoiceIndex: 2,
      detailedExplanation: 'نحول الثواني إلى ساعات بالقسمة على ٣٦٠٠:\nعدد الساعات = كسر{٥٤٠٠٠}{٣٦٠٠} = ١٥ ساعة.\nبعد ١٢ ساعة من الساعة ٨ مساءً تصبح الساعة ٨ صباحاً، ثم نضيف ٣ ساعات فتصبح الساعة ١١ صباحاً.',
      points: 1,
    },
    {
      id: 'g28-q11',
      pageNumber: 12,
      questionNumber: '١١',
      questionText: 'كسر{٦ + ٤}{٢} = ........',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٣', '٤', '٥'],
      correctChoiceIndex: 3,
      detailedExplanation: 'كسر{٦ + ٤}{٢} = كسر{١٠}{٢} = ٥.',
      points: 1,
    },
    {
      id: 'g28-q12',
      pageNumber: 13,
      questionNumber: '١٢',
      questionText: 'يصنع شخص ٣ فطائر في نصف ساعة، كم الوقت الذي يستغرقه في صنع الفطيرة الواحدة؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠ دقائق', '١٥ دقيقة', '٢٠ دقيقة', '٣٠ دقيقة'],
      correctChoiceIndex: 0,
      detailedExplanation: 'نصف ساعة = ٣٠ دقيقة.\nالوقت اللازم للفطيرة الواحدة = كسر{٣٠}{٣} = ١٠ دقائق.',
      points: 1,
    },
    {
      id: 'g28-q13',
      pageNumber: 14,
      questionNumber: '١٣',
      questionText: 'يشرب محمد ٥ أكواب قهوة في اليوم، كم كوب قهوة يشربه في ٥ أيام؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١٠', '١٥', '٢٠', '٢٥'],
      correctChoiceIndex: 3,
      detailedExplanation: 'عدد الأكواب في ٥ أيام = ٥ × ٥ = ٢٥ كوباً.',
      points: 1,
    },
    {
      id: 'g28-q14',
      pageNumber: 15,
      questionNumber: '١٤',
      questionText: 'إذا كان سعر الدفتر الكبير ٥ ريال وسعر الدفتر الصغير ٢ ريال، فإذا اشترى ٨ دفاتر ودفع ٣١ ريال، كم دفتر صغير اشترى؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٣', '٤', '٥'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نفرض عدد الدفاتر الصغيرة = س، والكبيرة = ٨ - س:\n٢ س + ٥ (٨ - س) = ٣١\n٢ س + ٤٠ - ٥ س = ٣١ ← ٣ س = ٩ ← س = ٣ دفاتر صغيرة.\nللتحقق: ٣ × ٢ + ٥ × ٥ = ٦ + ٢٥ = ٣١ ريال.',
      points: 1,
    },
    {
      id: 'g28-q15',
      pageNumber: 16,
      questionNumber: '١٥',
      questionText: 'كسر{٣,٠٩ × ٠,٣٣٣}{١,٠١ × ٣,٩٨} = ......',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{١}{٣}', 'كسر{١}{٤}', 'كسر{١}{٥}', 'كسر{٣}{٤}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بالتقريب للأعداد القريبة:\n٣,٠٩ ≈ ٣ ، و ٠,٣٣٣ ≈ كسر{١}{٣} ، و ١,٠١ ≈ ١ ، و ٣,٩٨ ≈ ٤.\nإذاً المقدار ≈ كسر{٣ × كسر{١}{٣}}{١ × ٤} = كسر{١}{٤}.',
      points: 1,
    },
    {
      id: 'g28-q16',
      pageNumber: 17,
      questionNumber: '١٦',
      questionText: 'أي مما يلي يمكن كتابته على صورة ٣ ن ، ن عدد صحيح؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥٦', '٥٧', '٥٨', '٥٩'],
      correctChoiceIndex: 1,
      detailedExplanation: 'العدد الذي يُكتب على صورة ٣ ن هو العدد الذي يقبل القسمة على ٣ (أي مجموع أرقامه يقبل القسمة على ٣).\nللعدد ٥٧: ٧ + ٥ = ١٢، وهو يقبل القسمة على ٣ (٥٧ = ٣ × ١٩).',
      points: 1,
    },
    {
      id: 'g28-q17',
      pageNumber: 18,
      questionNumber: '١٧',
      questionText: 'إذا كان الشكل مربع، أوجد مساحة الجزء المظلل؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q17Fig,
      choices: ['١٢', '٢٤', '٣٠', '٣٦'],
      correctChoiceIndex: 1,
      detailedExplanation: 'الشكل المظلل مكون من شبهي منحرف متطابقين على اليمين واليسار.\nلكل شبه منحرف: القاعدة الكبرى = ٦ سم، القاعدة الصغرى = ٢ سم، والارتفاع = كسر{٦}{٢} = ٣ سم.\nمساحة شبه المنحرف الواحد = كسر{٦ + ٢}{٢} × ٣ = ٤ × ٣ = ١٢ سم^{٢}.\nمساحة الجزء المظلل كاملاً = ٢ × ١٢ = ٢٤ سم^{٢}.',
      points: 1,
    },
    {
      id: 'g28-q18',
      pageNumber: 19,
      questionNumber: '١٨',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q18Fig,
      choices: ['٣٠', '٦٠', '٩٠', '١٢٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'في المثلث القائم الأيسر: الزاوية الحادة عند القاعدة = ٩٠° - ٤٠° = ٥٠°.\nفي المثلث القائم الأيمن: الزاوية الحادة عند القاعدة = ٩٠° - ٥٠° = ٤٠°.\nالزاوية المستقيمة = ١٨٠°، إذاً: س = ١٨٠° - (٥٠° + ٤٠°) = ٩٠°.',
      points: 1,
    },
    {
      id: 'g28-q19',
      pageNumber: 20,
      questionNumber: '١٩',
      questionText: 'إذا كان أ + ب = ١٧ م، أوجد مساحة المثلث بالمتر المربع؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q19Fig,
      choices: ['٥', '١٢', '٣٠', '٦٠'],
      correctChoiceIndex: 2,
      detailedExplanation: 'المثلث قائم الزاوية ووتره ١٣ م، ومن ثلاثية فيثاغورس الشهيرة (٥، ١٢، ١٣) نجد أن ضلعي القائمة هما ٥ م و ١٢ م، ومجموعهما فعلاً ٥ + ١٢ = ١٧ م.\nمساحة المثلث = كسر{١}{٢} × ٥ × ١٢ = ٣٠ م^{٢}.',
      points: 1,
    },
    {
      id: 'g28-q20',
      pageNumber: 21,
      questionNumber: '٢٠',
      questionText: 'إذا كان ٤ كيلوجرام من البرتقال تعبئ ١ جالون عصير برتقال، كم كيلوجرام يلزم لتعبئة ١٢ قارورة سعة القارورة الواحدة ١,٢٥ جالون؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٤٠', '٤٨', '٦٠', '٧٢'],
      correctChoiceIndex: 2,
      detailedExplanation: 'إجمالي الجالونات المطلوبة = ١٢ × ١,٢٥ = ١٥ جالوناً.\nكمية البرتقال اللازمة = ١٥ × ٤ = ٦٠ كيلوجرام.',
      points: 1,
    },
    {
      id: 'g28-q21',
      pageNumber: 22,
      questionNumber: '٢١',
      questionText: 'إذا كان طول ضلع المربع الصغير = ١ سم، ما طول أ ب ؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q21Fig,
      choices: ['١', '٢', 'جذر{٢}', '٢ جذر{٢}'],
      correctChoiceIndex: 2,
      detailedExplanation: 'ضلع المربع الصغير المائل (طوله ١ سم) يمثل وتر مثلث قائم متطابق الضلعين عند ركن المربع الكبير، وبالتالي طول كل نصف ضلع من المربع الكبير = كسر{١}{جذر{٢}} سم.\nطول أ ب الكامل = ٢ × كسر{١}{جذر{٢}} = كسر{٢}{جذر{٢}} = جذر{٢} سم.',
      points: 1,
    },
    {
      id: 'g28-q22',
      pageNumber: 23,
      questionNumber: '٢٢',
      questionText: 'إذا كان محيط Δ أ ب ج = ٢٤ سم أوجد محيط Δ أ ب د؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q22Fig,
      choices: ['٣٠', '٣٢', '٣٦', '٤٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'محيط Δ أ ب ج = أ ب + أ ج + ج ب = ٢٤ سم.\nوبما أن أ ب = ٩ سم، فإن: أ ج + ج ب = ٢٤ - ٩ = ١٥ سم.\nمن علامات التطابق على الشكل: ج د = أ ج.\nمحيط Δ أ ب د = أ ب + (ج ب + ج د) + أ د = أ ب + (ج ب + أ ج) + أ د = ٩ + ١٥ + ٨ = ٣٢ سم.',
      points: 1,
    },
    {
      id: 'g28-q23',
      pageNumber: 24,
      questionNumber: '٢٣',
      questionText: 'كسر{كسر{٣^{٢}}{٤^{-٦}}}{٤^{٤} × ٣^{٣}} =',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{٣}{١٦}', 'كسر{١٦}{٣}', 'كسر{٩}{١٦}', 'كسر{١٦}{٩}'],
      correctChoiceIndex: 1,
      detailedExplanation: 'برفع الأس السالب من مقام البسط إلى البسط:\n= كسر{٣^{٢} × ٤^{٦}}{٤^{٤} × ٣^{٣}} = كسر{٤^{٦ - ٤}}{٣^{٣ - ٢}} = كسر{٤^{٢}}{٣} = كسر{١٦}{٣}.',
      points: 1,
    },
    {
      id: 'g28-q24',
      pageNumber: 25,
      questionNumber: '٢٤',
      questionText: 'أوجد محيط Δ أ ب ج',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q24Fig,
      choices: ['٣', '٣ جذر{٣}', '٣ + ٦ جذر{٢}', '٦ + ٣ جذر{٢}'],
      correctChoiceIndex: 3,
      detailedExplanation: 'في المثلث أ ب ج القائم الزاوية في ب: أ ب = ب ج (متطابق الضلعين)، والوتر أ ج = ٣ جذر{٢}.\nإذاً كل من ضلعي القائمة أ ب = ب ج = كسر{٣ جذر{٢}}{جذر{٢}} = ٣.\nمحيط Δ أ ب ج = ٣ + ٣ + ٣ جذر{٢} = ٦ + ٣ جذر{٢}.',
      points: 1,
    },
    {
      id: 'g28-q25',
      pageNumber: 26,
      questionNumber: '٢٥',
      questionText: 'إذا كان س + س = ٤، فإن س + س + س = .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٢', '٤', '٦', '٨'],
      correctChoiceIndex: 2,
      detailedExplanation: '٢ س = ٤ ← س = ٢.\nإذاً س + س + س = ٢ + ٢ + ٢ = ٦.',
      points: 1,
    },
    {
      id: 'g28-q26',
      pageNumber: 27,
      questionNumber: '٢٦',
      questionText: 'إذا كان ص × ص = ٩، فإن ص × ص × ص = .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٣', '٩', '٢٧', '٨١'],
      correctChoiceIndex: 2,
      detailedExplanation: 'ص^{٢} = ٩ ← ص = ٣ (وفق الخيارات الموجبة).\nإذاً ص × ص × ص = ٣ × ٣ × ٣ = ٢٧.',
      points: 1,
    },
    {
      id: 'g28-q27',
      pageNumber: 28,
      questionNumber: '٢٧',
      questionText: 'أوجد الحد الناقص: ١، ٣، ٢٧، ....، ٥٩٠٤٩',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨١', '٢٤٣', '٧٢٩', '١٩٦٨٣'],
      correctChoiceIndex: 2,
      detailedExplanation: 'النمط يعتمد على الضرب في قوى العدد ٣ المتتالية (×٣، ×٩، ×٢٧، ×٨١):\n١ × ٣ = ٣\n٣ × ٩ = ٢٧\n٢٧ × ٢٧ = ٧٢٩\nوللتحقق: ٧٢٩ × ٨١ = ٥٩٠٤٩.',
      points: 1,
    },
    {
      id: 'g28-q28',
      pageNumber: 29,
      questionNumber: '٢٨',
      questionText: 'قارن بين: القيمة الأولى: ٣٠٠ × ١٠^{-٣} كيلومتر | القيمة الثانية: ١,٧ × ١٠^{٤} متر',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'نحول القيمتين إلى وحدة المتر:\nالقيمة الأولى: ٣٠٠ × ١٠^{-٣} كم = ٠,٣ كم = ٠,٣ × ١٠٠٠ = ٣٠٠ متر.\nالقيمة الثانية: ١,٧ × ١٠^{٤} متر = ١٧٠٠٠ متر.\nبالتالي القيمة الثانية أكبر.',
      points: 1,
    },
    {
      id: 'g28-q29',
      pageNumber: 30,
      questionNumber: '٢٩',
      questionText: 'قارن بين: القيمة الأولى: مساحة المربع الصغير | القيمة الثانية: نصف مساحة المربع الكبير',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q29Fig,
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'رؤوس المربع الصغير تقع في منتصفات أضلاع المربع الكبير، وبالتالي المثلثات الأربعة خارج المربع الصغير تطابق مساحة المربع الصغير.\nلذلك مساحة المربع الصغير = نصف مساحة المربع الكبير.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g28-q30',
      pageNumber: 31,
      questionNumber: '٣٠',
      questionText: '١^{٢ س} × ١^{٣ ص} × ١^{٤ ق} × ١^{٥ ك} = .....',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠', '١', '٢', '٤'],
      correctChoiceIndex: 1,
      detailedExplanation: 'العدد ١ مرفوع لأي أس يساوي ١.\nإذاً الناتج = ١ × ١ × ١ × ١ = ١.',
      points: 1,
    },
    {
      id: 'g28-q31',
      pageNumber: 32,
      questionNumber: '٣١',
      questionText: 'س + كسر{ص}{س^{٢}} = ١٢ + كسر{ص}{س^{٢}} ، أوجد قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠', '١', '١٢', '١٤٤'],
      correctChoiceIndex: 2,
      detailedExplanation: 'بحذف الكسر كسر{ص}{س^{٢}} من كلا طرفي المعادلة:\nس = ١٢.',
      points: 1,
    },
    {
      id: 'g28-q32',
      pageNumber: 33,
      questionNumber: '٣٢',
      questionText: 'كم عدد أوجه المكعب؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q32Fig,
      choices: ['٤', '٥', '٦', '٨'],
      correctChoiceIndex: 2,
      detailedExplanation: 'للمكعب ٦ أوجه مربعة متطابقة (٤ جوانب + قاعدة علوية + قاعدة سفلية).',
      points: 1,
    },
    {
      id: 'g28-q33',
      pageNumber: 34,
      questionNumber: '٣٣',
      questionText: 'ما الشهر الذي فيه أكبر ربح للشركة؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q33Fig,
      choices: ['شهر ١', 'شهر ٢', 'شهر ٣', 'شهر ٤'],
      correctChoiceIndex: 3,
      detailedExplanation: 'الربح = الإيرادات - المصروفات:\n• شهر ١: ٣٠ - ٤٠ = -١٠ (خسارة).\n• شهر ٢: ٣٠ - ٣٥ = -٥ (خسارة).\n• شهر ٣: ٣٠ - ٢٥ = ٥.\n• شهر ٤: ٣٠ - ٢٠ = ١٠.\nإذاً أكبر ربح في شهر ٤.',
      points: 1,
    },
    {
      id: 'g28-q34',
      pageNumber: 35,
      questionNumber: '٣٤',
      questionText: 'مبلغ ٢٢٤ ريال من أوراق متساوية في العدد من الفئات (١ ريال و٥ ريال و١٠ ريال)، كم عدد أوراق فئة ١٠ ريال؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['١١', '١٢', '١٣', '١٤'],
      correctChoiceIndex: 3,
      detailedExplanation: 'نفرض عدد الأوراق من كل فئة = س:\nس × (١ + ٥ + ١٠) = ٢٢٤\n١٦ س = ٢٢٤ ← س = كسر{٢٢٤}{١٦} = ١٤ ورقة.',
      points: 1,
    },
    {
      id: 'g28-q35',
      pageNumber: 36,
      questionNumber: '٣٥',
      questionText: 'إذا كان كسر{س + ١}{س + ٢} = كسر{١}{٢} ، ما قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٠', '١', '٢', '٣'],
      correctChoiceIndex: 0,
      detailedExplanation: 'بالضرب التبادلي:\n٢ (س + ١) = س + ٢ ← ٢ س + ٢ = س + ٢ ← س = ٠.',
      points: 1,
    },
    {
      id: 'g28-q36',
      pageNumber: 37,
      questionNumber: '٣٦',
      questionText: 'قارن بين: القيمة الأولى: ٧ + ٧ + ٧ | القيمة الثانية: ٧ × ٣',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 2,
      detailedExplanation: 'القيمة الأولى: ٧ + ٧ + ٧ = ٢١.\nالقيمة الثانية: ٧ × ٣ = ٢١.\nإذاً القيمتان متساويتان.',
      points: 1,
    },
    {
      id: 'g28-q37',
      pageNumber: 38,
      questionNumber: '٣٧',
      questionText: 'إذا كان لدى خالد ومحمد نفس المبلغ، اشترى خالد ٥ دفاتر و٤ أقلام وبقي معه ريالين، واشترى محمد ٤ دفاتر و ٥ أقلام وبقي معه ٥ ريال، قارن بين: القيمة الأولى: قيمة القلم | القيمة الثانية: قيمة الدفتر',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 1,
      detailedExplanation: 'بما أن المبلغ الأصلي متساوٍ لكليهما:\n٥ دفاتر + ٤ أقلام + ٢ = ٤ دفاتر + ٥ أقلام + ٥.\nبطرح (٤ دفاتر + ٤ أقلام + ٢) من الطرفين:\nقيمة الدفتر = قيمة القلم + ٣.\nإذاً قيمة الدفتر أكبر (القيمة الثانية أكبر).',
      points: 1,
    },
    {
      id: 'g28-q38',
      pageNumber: 39,
      questionNumber: '٣٨',
      questionText: 'مع أحمد ٦ من أجهزة الجوالات و ٨ من أجهزة الحاسب، كم نسبة ما معه من أجهزة الجوالات إلى أجهزة الحاسب؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['كسر{٦}{٨}', 'كسر{٧}{٦}', 'كسر{٣}{٨}', 'كسر{٨}{٦}'],
      correctChoiceIndex: 0,
      detailedExplanation: 'نسبة أجهزة الجوالات إلى أجهزة الحاسب = كسر{٦}{٨}.',
      points: 1,
    },
    {
      id: 'g28-q39',
      pageNumber: 40,
      questionNumber: '٣٩',
      questionText: 'المربع الكبير طول ضلعه = ٦، ومساحة المربع الكبير = ٩ أمثال مساحة المربع الصغير، أوجد مجموع محيطات المربعات الصغيرة المظللة؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q39Fig,
      choices: ['١٢', '٢٠', '٢٤', '٣٢'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مساحة المربع الكبير = ٦ × ٦ = ٣٦.\nمساحة المربع الصغير = كسر{٣٦}{٩} = ٤ ← طول ضلع المربع الصغير = جذر{٤} = ٢.\nمحيط المربع الصغير الواحد = ٤ × ٢ = ٨.\nمجموع محيطات المربعات الصغيرة الثلاثة المظللة = ٣ × ٨ = ٢٤.',
      points: 1,
    },
    {
      id: 'g28-q40',
      pageNumber: 41,
      questionNumber: '٤٠',
      questionText: 'إذا كان متوسط قطاعات المدارس والتعليم والجامعات = ١٩٪، ما نسبة قطاع التعليم؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q40Fig,
      choices: ['٩٪', '١٠٪', '١١٪', '١٢٪'],
      correctChoiceIndex: 2,
      detailedExplanation: 'مجموع نسب القطاعات الثلاثة = ٣ × ١٩٪ = ٥٧٪.\nنسبة قطاع التعليم (س) = ٥٧٪ - (١٥٪ + ٣١٪) = ٥٧٪ - ٤٦٪ = ١١٪.',
      points: 1,
    },
    {
      id: 'g28-q41',
      pageNumber: 42,
      questionNumber: '٤١',
      questionText: 'إذا كان ٢ س + ١٠ = ٢٤، أوجد قيمة س؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥', '٦', '٧', '٨'],
      correctChoiceIndex: 2,
      detailedExplanation: '٢ س = ٢٤ - ١٠ = ١٤ ← س = كسر{١٤}{٢} = ٧.',
      points: 1,
    },
    {
      id: 'g28-q42',
      pageNumber: 43,
      questionNumber: '٤٢',
      questionText: 'قارن بين: القيمة الأولى: جذر{٦٠} + جذر{٤٩} | القيمة الثانية: جذر{١٠٩}',
      hasFigure: false,
      figureType: 'none',
      choices: ['القيمة الأولى أكبر', 'القيمة الثانية أكبر', 'القيمتان متساويتان', 'المعطيات غير كافية'],
      correctChoiceIndex: 0,
      detailedExplanation: 'القيمة الأولى: جذر{٦٠} > ٧,٧ و جذر{٤٩} = ٧، إذاً المجموع أكبر من ١٤,٧.\nالقيمة الثانية: جذر{١٠٩} أقل من جذر{١٢١} = ١١.\nإذاً القيمة الأولى أكبر.',
      points: 1,
    },
    {
      id: 'g28-q43',
      pageNumber: 44,
      questionNumber: '٤٣',
      questionText: 'ما البلد التي لم يتغير عدد الحجاج فيها في العامين؟',
      hasFigure: true,
      figureType: 'graph',
      figureDataUrl: q43Fig,
      choices: ['اليمن', 'فلسطين', 'مصر', 'الكويت'],
      correctChoiceIndex: 1,
      detailedExplanation: 'من الرسم البياني نجد أن عمودي عام ١٤٣٢ وعام ١٤٣٣ متساويان تماماً عند ١٢٥٠٠٠ في دولة فلسطين.',
      points: 1,
    },
    {
      id: 'g28-q44',
      pageNumber: 45,
      questionNumber: '٤٤',
      questionText: 'طابور فيه ٣٠ طالب أمام أحمد ١٩ طالب وخلف خالد ١٩ طالب، كم عدد الطلاب الواقفين بين أحمد وخالد؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٨', '٩', '١٠', '١١'],
      correctChoiceIndex: 0,
      detailedExplanation: 'لأن ١٩ + ١٩ = ٣٨ أكبر من ٣٠، يوجد تداخل يشمل أحمد وخالد والطلاب بينهما.\nترتيب أحمد من الأمام = ٢٠، وترتيب خالد من الأمام = ٣٠ - ١٩ = ١١.\nعدد الطلاب الواقفين بينهما = ٢٠ - ١١ - ١ = ٨ طلاب.\n(أو مباشرة: ١٩ + ١٩ - ٣٠ = ٨).',
      points: 1,
    },
    {
      id: 'g28-q45',
      pageNumber: 46,
      questionNumber: '٤٥',
      questionText: 'يسافر محمد بالطائرة من الرياض إلى أبها في ساعة ونصف، فإذا أقلعت الطائرة الساعة ٤:٠٠ مساءً، فمتى يصل أحمد إلى أبها؟',
      hasFigure: false,
      figureType: 'none',
      choices: ['٥:٣٠', '٥:٤٠', '٦:٠٠', '٧:٠٠'],
      correctChoiceIndex: 0,
      detailedExplanation: 'وقت الوصول = ٤:٠٠ + ١:٣٠ = ٥:٣٠ مساءً.',
      points: 1,
    },
    {
      id: 'g28-q46',
      pageNumber: 47,
      questionNumber: '٤٦',
      questionText: 'رسم مهندس حديقة على شكل مستطيل الصغير بمقياس رسم ١ : ٢٠، أوجد محيط الحديقة في الحقيقة؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q46Fig,
      choices: ['٢٠', '٣٦٠', '٤٠٠', '٨٠٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'أبعاد الحديقة على الرسم = ٥ و ٤.\nمحيط الحديقة على الرسم = ٢ × (٥ + ٤) = ١٨.\nبما أن مقياس الرسم ١ : ٢٠، فإن المحيط الحقيقي = ١٨ × ٢٠ = ٣٦٠.',
      points: 1,
    },
    {
      id: 'g28-q47',
      pageNumber: 48,
      questionNumber: '٤٧',
      questionText:
        'الشكل المجاور يمثل أعداد طلاب في مدرسة ثانوية مقسمة إلى الفئات الآتية:\n١- عدد طلاب الصف الأول الثانوي = ٢٠٠\n٢- عدد طلاب الصف الثاني ثانوي شرعي = ٤٥\n٣- عدد طلاب الصف الثاني ثانوي علمي = ١٠٥\n٤- عدد طلاب الصف الثالث الثانوي شرعي = ٥٥\n٥- عدد طلاب الصف الثالث الثانوي علمي = ٩٥\n٦- عدد طلاب ذوي الهمم وذوي الاحتياجات الخاصة = ٥\nالمطلوب: أوجد مجموع القسم العلمي؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q47Fig,
      choices: ['١٠٠', '٢٠٠', '٢٥٠', '٤٠٠'],
      correctChoiceIndex: 1,
      detailedExplanation: 'مجموع القسم العلمي = طلاب ثاني ثانوي علمي + طلاب ثالث ثانوي علمي = ١٠٥ + ٩٥ = ٢٠٠ طالب.',
      points: 1,
    },
    {
      id: 'g28-q48',
      pageNumber: 49,
      questionNumber: '٤٨',
      questionText: 'أوجد قيمة س؟',
      hasFigure: true,
      figureType: 'geometry',
      figureDataUrl: q48Fig,
      choices: ['٣٠', '٥٠', '٨٠', '٢٨٠'],
      correctChoiceIndex: 3,
      detailedExplanation: 'الزاوية الحادة الداخلية المحصورة عند الرأس الأيسر = ٣٧° + ٤٣° = ٨٠° (برسم مستقيم موازٍ يمر بالرأس والتبادل الداخلي).\nالزاوية س هي الزاوية المنعكسة حول الرأس، إذاً: س = ٣٦٠° - ٨٠° = ٢٨٠°.',
      points: 1,
    },
  ];
}
