import type { ExtractedQuestion } from '../types/quiz';
import { svgStringToPngDataUrl } from '../utils/pdfProcessor';

// Q10 (Page 11): Rectangle 2cm x 4cm with top-right white right triangle (2x2) and bottom-left white right triangle (1x1)
const Q10_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="290" viewBox="0 0 280 290">
  <rect width="280" height="290" fill="#ffffff"/>
  <!-- Outer rectangle: x=90..198 (width=108 = 2cm), y=44..260 (height=216 = 4cm) -->
  <!-- 1cm = 54px -->
  <rect x="90" y="44" width="108" height="216" fill="#ffffff" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Shaded orange diagonal band -->
  <polygon points="90,44 198,152 198,260 144,260 90,206" fill="#F59E0B" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
  <!-- Top-right right-angle square (filled orange) -->
  <rect x="180" y="44" width="18" height="18" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Bottom-left right-angle square (filled orange) -->
  <rect x="90" y="242" width="18" height="18" fill="#F59E0B" stroke="#0F172A" stroke-width="1.8"/>
  <!-- Labels -->
  <g font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A">
    <text x="144" y="30" text-anchor="middle">٢ سم</text>
    <text x="76" y="132" text-anchor="end">٣ سم</text>
    <text x="117" y="280" text-anchor="middle">١ سم</text>
  </g>
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A">
    <text x="114" y="60" text-anchor="start">٤٥°</text>
    <text x="186" y="136" text-anchor="end">٤٥°</text>
    <text x="95" y="226" text-anchor="start">٤٥°</text>
    <text x="132" y="255" text-anchor="end">٤٥°</text>
  </g>
</svg>`;

// Q12 (Page 13): Two parallel horizontal lines intersected by an isosceles V-triangle with 40° bottom vertex and interior angle س
const Q12_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="230" viewBox="0 0 340 230">
  <rect width="340" height="230" fill="#ffffff"/>
  <!-- Top parallel line y=64, bottom parallel line y=144 -->
  <line x1="40" y1="64" x2="295" y2="64" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="40" y1="144" x2="295" y2="144" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Parallel arrows pointing right -->
  <polygon points="154,58 167,64 154,70" fill="#0F172A"/>
  <polygon points="122,138 135,144 122,150" fill="#0F172A"/>
  <!-- V-triangle converging at (170, 206) -->
  <!-- Left leg from (78, 36) through (138, 144) to (170, 206) -->
  <!-- Right leg from (262, 36) through (202, 144) to (170, 206) -->
  <line x1="80" y1="36" x2="170" y2="206" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="260" y1="36" x2="170" y2="206" stroke="#0F172A" stroke-width="2.4"/>
  <!-- Double tick marks on bottom equal legs (between y=144 and y=206) -->
  <g stroke="#0F172A" stroke-width="2">
    <!-- Left leg ticks around (152,172) -->
    <line x1="143" y1="173" x2="157" y2="165"/>
    <line x1="146" y1="179" x2="160" y2="171"/>
    <!-- Right leg ticks around (188,172) -->
    <line x1="183" y1="165" x2="197" y2="173"/>
    <line x1="180" y1="171" x2="194" y2="179"/>
  </g>
  <!-- Angle arc for س below top line, left of right leg -->
  <path d="M 229 64 A 18 18 0 0 0 236 80" fill="none" stroke="#0F172A" stroke-width="1.6"/>
  <text x="218" y="88" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">س</text>
  <!-- Bottom vertex 40° -->
  <text x="170" y="182" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">٤٠°</text>
</svg>`;

// Q15 (Page 16): Regular hexagon inscribed in a circle with diagonal ٨ سم
const Q15_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="240" viewBox="0 0 260 240">
  <rect width="260" height="240" fill="#ffffff"/>
  <circle cx="130" cy="120" r="88" fill="none" stroke="#0F172A" stroke-width="2.5"/>
  <!-- Regular hexagon tilted ~18°: angles 18, 78, 138, 198, 258, 318 deg -->
  <polygon points="213.7,147.2 148.3,206.1 64.6,178.9 46.3,92.8 111.7,33.9 195.4,61.1" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linejoin="round"/>
  <!-- Main diagonal connecting (195.4,61.1) and (64.6,178.9) -->
  <line x1="195.4" y1="61.1" x2="64.6" y2="178.9" stroke="#0F172A" stroke-width="2.3"/>
  <text x="122" y="108" font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="end">٨ سم</text>
</svg>`;

// Q17 (Page 18): Equilateral triangle with inscribed vertical rectangle (slant above = ٢ سم, lower-left = ٥ سم)
const Q17_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
  <rect width="320" height="240" fill="#ffffff"/>
  <!-- Outer equilateral triangle: apex (160, 28), left (44, 212), right (276, 212) -->
  <polygon points="160,28 44,212 276,212" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Inscribed rectangle: top at y=84 -> left x = 160 - 116*(56/184) = 124.7, right x = 195.3 -->
  <rect x="125" y="84" width="70" height="128" fill="none" stroke="#0F172A" stroke-width="2.3"/>
  <text x="126" y="64" font-family="Cairo, Arial" font-size="19" font-weight="bold" fill="#0F172A" text-anchor="end">٢ سم</text>
  <text x="108" y="182" font-family="Cairo, Arial" font-size="16" font-weight="bold" fill="#0F172A" text-anchor="middle">٥ سم</text>
</svg>`;

// Q21 (Page 22): Triangle with internal angle bisector (angles س, س; sides ٥, ٧; base segments ٣, ص)
const Q21_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="340" height="230" viewBox="0 0 340 230">
  <rect width="340" height="230" fill="#ffffff"/>
  <!-- Triangle: top (132, 32), bottom-left (52, 186), bottom-right (272, 186) -->
  <polygon points="132,32 52,186 272,186" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Angle bisector to (148, 186) -->
  <line x1="132" y1="32" x2="148" y2="186" stroke="#0F172A" stroke-width="2.3"/>
  <!-- Small angle arcs at apex -->
  <path d="M 116 62 A 34 34 0 0 0 135 66" fill="none" stroke="#0F172A" stroke-width="1.6"/>
  <path d="M 135 66 A 34 34 0 0 0 156 56" fill="none" stroke="#0F172A" stroke-width="1.6"/>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="122" y="88">س</text>
    <text x="150" y="86">س</text>
    <text x="72" y="108">٥</text>
    <text x="220" y="108">٧</text>
    <text x="100" y="210">٣</text>
    <text x="210" y="210">ص</text>
  </g>
</svg>`;

// Q24 (Page 25): Rectangle (base ٨, height ٣) overlapped by triangle sharing base ٨ and rising above top edge
const Q24_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="230" viewBox="0 0 320 230">
  <rect width="320" height="230" fill="#ffffff"/>
  <!-- Rectangle: x=70..250 (width=180 = 8), y=92..182 (height=90 = 3) -->
  <rect x="70" y="92" width="180" height="90" fill="none" stroke="#0F172A" stroke-width="2.3"/>
  <!-- Triangle sharing base (70,182)..(250,182), apex at (160, 34) -->
  <polygon points="160,34 70,182 250,182" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linejoin="round"/>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A">
    <text x="54" y="144" text-anchor="end">٣</text>
    <text x="160" y="208" text-anchor="middle">٨</text>
  </g>
</svg>`;

// Q25 (Page 26): Right triangle with legs ٢ and ١ and a square constructed on its hypotenuse
const Q25_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="240" viewBox="0 0 300 240">
  <rect width="300" height="240" fill="#ffffff"/>
  <!-- Right triangle: C=(58,184), A=(86,78) [len ~110 = 2], B=(140,206) [len ~85 -> adjusted perpendicular] -->
  <!-- Exact perpendicular vectors: A=(90,82), C=(66,178) [v=(24,-96)], B=(126,193) [u=(60,15), v.u = 1440 - 1440 = 0!] -->
  <!-- Square on AB from A(90,82) to B(126,193): d=(36,111), normal outward=(111,-36) -->
  <!-- D = A + (111,-36) = (201,46), E = B + (111,-36) = (237,157) -->
  <polygon points="90,82 66,178 126,193" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linejoin="round"/>
  <polygon points="90,82 126,193 237,157 201,46" fill="none" stroke="#0F172A" stroke-width="2.3" stroke-linejoin="round"/>
  <!-- Right angle box at C(66,178) -->
  <polygon points="66,178 70,162 86,166 82,182" fill="#99F6E4" stroke="#0F172A" stroke-width="1.6"/>
  <circle cx="76" cy="172" r="2" fill="#0F172A"/>
  <g font-family="Cairo, Arial" font-size="18" font-weight="bold" fill="#0F172A">
    <text x="64" y="130" text-anchor="end">٢</text>
    <text x="92" y="210" text-anchor="middle">١</text>
  </g>
</svg>`;

// Q29 (Page 30): Bar chart of student grade ranges (٥٠-٦٠: ٤, ٦١-٧٠: ٨, ٧١-٨٠: ١٠, أكثر من ٨٠: ١٢)
const Q29_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="310" viewBox="0 0 520 310">
  <rect width="520" height="310" fill="#ffffff"/>
  <rect x="14" y="12" width="492" height="286" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Y-axis 0..14 (step 2): y=246 (0) down to y=36 (14) -> 30px per 2 units -->
  <g stroke="#CBD5E1" stroke-width="1.1">
    <line x1="72" y1="36" x2="486" y2="36"/>
    <line x1="72" y1="66" x2="486" y2="66"/>
    <line x1="72" y1="96" x2="486" y2="96"/>
    <line x1="72" y1="126" x2="486" y2="126"/>
    <line x1="72" y1="156" x2="486" y2="156"/>
    <line x1="72" y1="186" x2="486" y2="186"/>
    <line x1="72" y1="216" x2="486" y2="216"/>
    <line x1="72" y1="246" x2="486" y2="246" stroke="#94A3B8"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155" text-anchor="end">
    <text x="60" y="41">١٤</text>
    <text x="60" y="71">١٢</text>
    <text x="60" y="101">١٠</text>
    <text x="60" y="131">٨</text>
    <text x="60" y="161">٦</text>
    <text x="60" y="191">٤</text>
    <text x="60" y="221">٢</text>
    <text x="60" y="251">٠</text>
  </g>
  <!-- Bars: 15px per unit from y=246 -->
  <g fill="#3B72C4">
    <!-- 4 -> height 60, y=186 -->
    <rect x="110" y="186" width="28" height="60"/>
    <!-- 8 -> height 120, y=126 -->
    <rect x="213" y="126" width="28" height="120"/>
    <!-- 10 -> height 150, y=96 -->
    <rect x="316" y="96" width="28" height="150"/>
    <!-- 12 -> height 180, y=66 -->
    <rect x="419" y="66" width="28" height="180"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="124" y="176">٤</text>
    <text x="227" y="116">٨</text>
    <text x="330" y="86">١٠</text>
    <text x="433" y="56">١٢</text>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="124" y="274">من ٥٠ - ٦٠</text>
    <text x="227" y="274">من ٦١ - ٧٠</text>
    <text x="330" y="274">من ٧١ - ٨٠</text>
    <text x="433" y="274">أكثر من ٨٠</text>
  </g>
</svg>`;

// Q30 (Page 31): Grouped bar chart of male (طلاب, blue) and female (طالبات, orange) students across ١٤٣٠..١٤٣٥
const Q30_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="320" viewBox="0 0 540 320">
  <rect width="540" height="320" fill="#ffffff"/>
  <rect x="14" y="12" width="512" height="296" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Y-axis 0..100 (step 20): y=236 (0) down to y=36 (100) -> 2px per unit -->
  <g stroke="#CBD5E1" stroke-width="1.1">
    <line x1="68" y1="36" x2="504" y2="36"/>
    <line x1="68" y1="76" x2="504" y2="76"/>
    <line x1="68" y1="116" x2="504" y2="116"/>
    <line x1="68" y1="156" x2="504" y2="156"/>
    <line x1="68" y1="196" x2="504" y2="196"/>
    <line x1="68" y1="236" x2="504" y2="236" stroke="#94A3B8"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155" text-anchor="end">
    <text x="58" y="41">١٠٠</text>
    <text x="58" y="81">٨٠</text>
    <text x="58" y="121">٦٠</text>
    <text x="58" y="161">٤٠</text>
    <text x="58" y="201">٢٠</text>
    <text x="58" y="241">٠</text>
  </g>
  <!-- 1430: طلاب 10, طالبات 20 -->
  <rect x="92" y="216" width="14" height="20" fill="#3B72C4"/>
  <rect x="110" y="196" width="14" height="40" fill="#EA7C31"/>
  <!-- 1431: 20, 20 -->
  <rect x="163" y="196" width="14" height="40" fill="#3B72C4"/>
  <rect x="181" y="196" width="14" height="40" fill="#EA7C31"/>
  <!-- 1432: 20, 80 -->
  <rect x="234" y="196" width="14" height="40" fill="#3B72C4"/>
  <rect x="252" y="76" width="14" height="160" fill="#EA7C31"/>
  <!-- 1433: 60, 90 -->
  <rect x="305" y="116" width="14" height="120" fill="#3B72C4"/>
  <rect x="323" y="56" width="14" height="180" fill="#EA7C31"/>
  <!-- 1434: 40, 80 -->
  <rect x="376" y="156" width="14" height="80" fill="#3B72C4"/>
  <rect x="394" y="76" width="14" height="160" fill="#EA7C31"/>
  <!-- 1435: 50, 90 -->
  <rect x="447" y="136" width="14" height="100" fill="#3B72C4"/>
  <rect x="465" y="56" width="14" height="180" fill="#EA7C31"/>
  <!-- X-axis years -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="108" y="258">١٤٣٠</text>
    <text x="179" y="258">١٤٣١</text>
    <text x="250" y="258">١٤٣٢</text>
    <text x="321" y="258">١٤٣٣</text>
    <text x="392" y="258">١٤٣٤</text>
    <text x="463" y="258">١٤٣٥</text>
  </g>
  <!-- Legend -->
  <rect x="218" y="278" width="12" height="12" fill="#3B72C4"/>
  <text x="236" y="289" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569">طلاب</text>
  <rect x="292" y="278" width="12" height="12" fill="#EA7C31"/>
  <text x="310" y="289" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569">طالبات</text>
</svg>`;

// Q33 (Page 34): Square divided into 4 quadrants with dashed midlines, circle inscribed in top-left quadrant
const Q33_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="250" height="250" viewBox="0 0 250 250">
  <rect width="250" height="250" fill="#ffffff"/>
  <rect x="35" y="35" width="180" height="180" fill="none" stroke="#0F172A" stroke-width="2.4"/>
  <line x1="125" y1="35" x2="125" y2="215" stroke="#0F172A" stroke-width="1.8" stroke-dasharray="4,4"/>
  <line x1="35" y1="125" x2="215" y2="125" stroke="#0F172A" stroke-width="1.8" stroke-dasharray="4,4"/>
  <circle cx="80" cy="80" r="45" fill="none" stroke="#0F172A" stroke-width="2.3"/>
</svg>`;

// Q34 (Page 35): Rectangle split into 3 horizontal strips: top orange, middle white, bottom with 2 orange corner triangles + white trapezoid
const Q34_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="260" height="280" viewBox="0 0 260 280">
  <rect width="260" height="280" fill="#ffffff"/>
  <!-- Outer rectangle: x=45..215 (width 170), y=24..252 (height 228 = 3*76) -->
  <!-- Top band orange -->
  <rect x="45" y="24" width="170" height="76" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Middle band white -->
  <rect x="45" y="100" width="170" height="76" fill="#ffffff" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Bottom band white base -->
  <rect x="45" y="176" width="170" height="76" fill="#ffffff" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Two orange corner triangles at bottom left and bottom right -->
  <polygon points="45,176 45,252 102,252" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
  <polygon points="215,176 215,252 158,252" fill="#F59E0B" stroke="#0F172A" stroke-width="2.2" stroke-linejoin="round"/>
</svg>`;

// Q44 (Page 45): Line graph with Y-axis ٠..١٠ on the right and 4 quarters right-to-left (peaking at ٩ in 4th quarter)
const Q44_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="300" viewBox="0 0 500 300">
  <rect width="500" height="300" fill="#ffffff"/>
  <!-- Grid: x=48..428 (width 380, 95px per column), y=22..222 (height 200, 20px per unit) -->
  <g stroke="#0F172A" stroke-width="1.3">
    <line x1="48" y1="22" x2="428" y2="22"/>
    <line x1="48" y1="42" x2="428" y2="42"/>
    <line x1="48" y1="62" x2="428" y2="62"/>
    <line x1="48" y1="82" x2="428" y2="82"/>
    <line x1="48" y1="102" x2="428" y2="102"/>
    <line x1="48" y1="122" x2="428" y2="122"/>
    <line x1="48" y1="142" x2="428" y2="142"/>
    <line x1="48" y1="162" x2="428" y2="162"/>
    <line x1="48" y1="182" x2="428" y2="182"/>
    <line x1="48" y1="202" x2="428" y2="202"/>
    <line x1="48" y1="222" x2="428" y2="222"/>
    <line x1="428" y1="22" x2="428" y2="222"/>
  </g>
  <!-- Vertical dashed dividers -->
  <g stroke="#0F172A" stroke-width="1.5" stroke-dasharray="5,4">
    <line x1="333" y1="22" x2="333" y2="222"/>
    <line x1="238" y1="22" x2="238" y2="222"/>
    <line x1="143" y1="22" x2="143" y2="222"/>
    <line x1="48" y1="22" x2="48" y2="222"/>
  </g>
  <!-- Y-axis digits on the right -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="start">
    <text x="442" y="27">١٠</text>
    <text x="442" y="47">٩</text>
    <text x="442" y="67">٨</text>
    <text x="442" y="87">٧</text>
    <text x="442" y="107">٦</text>
    <text x="442" y="127">٥</text>
    <text x="442" y="147">٤</text>
    <text x="442" y="167">٣</text>
    <text x="442" y="187">٢</text>
    <text x="442" y="207">١</text>
    <text x="442" y="227">٠</text>
  </g>
  <!-- Green polyline right-to-left: (380,142)[4] -> (333,162)[3] -> (312,162)[3] -> (238,112)[5.5] -> (143,62)[8] -> (110,42)[9] -> (48,102)[6] -->
  <polyline points="380,142 333,162 312,162 238,112 143,62 110,42 48,102" fill="none" stroke="#65A30D" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- X-axis labels matching PDF page 45 -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="380" y="246">الربع</text>
    <text x="380" y="266">الأول</text>
    <text x="285" y="246">النصف</text>
    <text x="285" y="266">الأول</text>
    <text x="190" y="246">الربع</text>
    <text x="190" y="266">الثالث</text>
    <text x="95" y="246">النصف</text>
    <text x="95" y="266">الثاني</text>
  </g>
</svg>`;

// Q46 (Page 47): Grouped bar chart of salary in thousands (blue) & employee count (orange) for categories أ..هـ
const Q46_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="330" viewBox="0 0 540 330">
  <rect width="540" height="330" fill="#ffffff"/>
  <rect x="14" y="12" width="512" height="306" fill="#ffffff" stroke="#CBD5E1" stroke-width="1.4"/>
  <!-- Y-axis 0..30 (step 5): y=236 (0) down to y=44 (30) -> 6.4px per unit -->
  <g stroke="#CBD5E1" stroke-width="1.1">
    <line x1="62" y1="44" x2="504" y2="44"/>
    <line x1="62" y1="76" x2="504" y2="76"/>
    <line x1="62" y1="108" x2="504" y2="108"/>
    <line x1="62" y1="140" x2="504" y2="140"/>
    <line x1="62" y1="172" x2="504" y2="172"/>
    <line x1="62" y1="204" x2="504" y2="204"/>
    <line x1="62" y1="236" x2="504" y2="236" stroke="#94A3B8"/>
  </g>
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#334155" text-anchor="end">
    <text x="52" y="49">٣٠</text>
    <text x="52" y="81">٢٥</text>
    <text x="52" y="113">٢٠</text>
    <text x="52" y="145">١٥</text>
    <text x="52" y="177">١٠</text>
    <text x="52" y="209">٥</text>
    <text x="52" y="241">٠</text>
  </g>
  <!-- الفئة أ: salary 10 (64px, y=172), count 10 (64px, y=172) -->
  <rect x="86" y="172" width="16" height="64" fill="#3B72C4"/>
  <rect x="106" y="172" width="16" height="64" fill="#EA7C31"/>
  <!-- الفئة ب: salary 12 (76.8px, y=159.2), count 15 (96px, y=140) -->
  <rect x="172" y="159" width="16" height="77" fill="#3B72C4"/>
  <rect x="192" y="140" width="16" height="96" fill="#EA7C31"/>
  <!-- الفئة ج: salary 8 (51.2px, y=184.8), count 15 (96px, y=140) -->
  <rect x="258" y="185" width="16" height="51" fill="#3B72C4"/>
  <rect x="278" y="140" width="16" height="96" fill="#EA7C31"/>
  <!-- الفئة د: salary 6 (38.4px, y=197.6), count 25 (160px, y=76) -->
  <rect x="344" y="198" width="16" height="38" fill="#3B72C4"/>
  <rect x="364" y="76" width="16" height="160" fill="#EA7C31"/>
  <!-- الفئة هـ: salary 2 (12.8px, y=223.2), count 25 (160px, y=76) -->
  <rect x="430" y="223" width="16" height="13" fill="#3B72C4"/>
  <rect x="450" y="76" width="16" height="160" fill="#EA7C31"/>
  <!-- Value labels above bars -->
  <g font-family="Cairo, Arial" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="middle">
    <text x="94" y="164">١٠</text>
    <text x="114" y="164">١٠</text>
    <text x="180" y="151">١٢</text>
    <text x="200" y="132">١٥</text>
    <text x="266" y="177">٨</text>
    <text x="286" y="132">١٥</text>
    <text x="352" y="190">٦</text>
    <text x="372" y="68">٢٥</text>
    <text x="438" y="215">٢</text>
    <text x="458" y="68">٢٥</text>
  </g>
  <!-- Category labels -->
  <g font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569" text-anchor="middle">
    <text x="104" y="260">الفئة أ</text>
    <text x="190" y="260">الفئة ب</text>
    <text x="276" y="260">الفئة ج</text>
    <text x="362" y="260">الفئة د</text>
    <text x="448" y="260">الفئة هـ</text>
  </g>
  <!-- Legend -->
  <rect x="166" y="284" width="12" height="12" fill="#3B72C4"/>
  <text x="184" y="295" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569">الراتب بالآلاف</text>
  <rect x="304" y="284" width="12" height="12" fill="#EA7C31"/>
  <text x="322" y="295" font-family="Cairo, Arial" font-size="14" font-weight="bold" fill="#475569">عدد الموظفين</text>
</svg>`;

// Q47 (Page 48): Pie chart of accident causes (السرعة ١٢٦°, قطع الإشارة ٣٠°, استخدام الجوال ٩٠°, أخرى)
const Q47_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="260" viewBox="0 0 280 260">
  <rect width="280" height="260" fill="#ffffff"/>
  <circle cx="140" cy="130" r="102" fill="none" stroke="#0F172A" stroke-width="2.5"/>
  <!-- Horizontal diameter -->
  <line x1="38" y1="130" x2="242" y2="130" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Vertical radius downward (creates bottom-right 90° and bottom-left 126° visually) -->
  <line x1="140" y1="130" x2="140" y2="232" stroke="#0F172A" stroke-width="2.2"/>
  <!-- Diagonal radius up-right at 55° above horizontal (matches PDF p48 layout with 30° labeled above horizontal on right) -->
  <line x1="140" y1="130" x2="196" y2="44" stroke="#0F172A" stroke-width="2.2"/>
  <g font-family="Cairo, Arial" fill="#0F172A" text-anchor="middle">
    <text x="122" y="88" font-size="20" font-weight="bold">أخرى</text>
    <text x="165" y="122" font-size="15" font-weight="bold">٣٠°</text>
    <text x="202" y="96" font-size="13" font-weight="bold" transform="rotate(52 202 96)">قطع الإشارة</text>
    <text x="184" y="164" font-size="14" font-weight="bold">استخدام</text>
    <text x="184" y="186" font-size="14" font-weight="bold">الجوال</text>
    <text x="108" y="156" font-size="16" font-weight="bold">١٢٦°</text>
    <text x="102" y="196" font-size="19" font-weight="bold">السرعة</text>
  </g>
</svg>`;

export async function buildGroup30QuizQuestions(): Promise<ExtractedQuestion[]> {
  const [
    fig10,
    fig12,
    fig15,
    fig17,
    fig21,
    fig24,
    fig25,
    fig29,
    fig30,
    fig33,
    fig34,
    fig44,
    fig46,
    fig47,
  ] = await Promise.all([
    svgStringToPngDataUrl(Q10_SVG),
    svgStringToPngDataUrl(Q12_SVG),
    svgStringToPngDataUrl(Q15_SVG),
    svgStringToPngDataUrl(Q17_SVG),
    svgStringToPngDataUrl(Q21_SVG),
    svgStringToPngDataUrl(Q24_SVG),
    svgStringToPngDataUrl(Q25_SVG),
    svgStringToPngDataUrl(Q29_SVG),
    svgStringToPngDataUrl(Q30_SVG),
    svgStringToPngDataUrl(Q33_SVG),
    svgStringToPngDataUrl(Q34_SVG),
    svgStringToPngDataUrl(Q44_SVG),
    svgStringToPngDataUrl(Q46_SVG),
    svgStringToPngDataUrl(Q47_SVG),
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
      text: 'عمارة مكونة من عدة أدوار والمسافة بين كل دورين ٣ م، فإذا نزل المصعد من دور ما إلى الدور الأول ثم صعد إلى الدور الحادي عشر، ومجموع الأمتار التي قطعها ٤٥ م، فمن أي دور نزل المصعد؟',
      choices: ['٣', '٤', '٥', '٦'],
      ans: 3,
      exp: 'عند صعود المصعد من الدور الأول إلى الدور الحادي عشر يقطع ١١ - ١ = ١٠ أدوار، والمسافة = ١٠ × ٣ = ٣٠ م.\nإذن المسافة التي قطعها عند النزول = ٤٥ - ٣٠ = ١٥ م، أي نزل كسر{١٥}{٣} = ٥ أدوار حتى وصل إلى الدور الأول.\nوبالتالي الدور الذي بدأ النزول منه = ١ + ٥ = ٦.',
    },
    {
      num: '٢',
      page: 3,
      text: 'إذا تحرك سعد من الرياض إلى القصيم الساعة ١:٠٠ مساءً بسرعة ٤٠ كم/س وتحرك أحمد من القصيم إلى الرياض الساعة ١:٣٠ مساءً بسرعة ٥٠ كم/س، فإذا كانت المسافة بين الرياض والقصيم ٢٩٠ كم، كم تكون الساعة عندما يلتقيان سعد وأحمد؟',
      choices: ['٢:٣٠', '٣:٣٠', '٤:٣٠', '٥:٠٠'],
      ans: 2,
      exp: 'بين الساعة ١:٠٠ وَ ١:٣٠ (نصف ساعة) يتحرك سعد بمفرده ويقطع مسافة = ٤٠ × كسر{١}{٢} = ٢٠ كم.\nالمسافة المتبقية بينهما عند الساعة ١:٣٠ = ٢٩٠ - ٢٠ = ٢٧٠ كم.\nزمن الالتقاء بعد الساعة ١:٣٠ = كسر{المسافة المتبقية}{مجموع السرعتين} = كسر{٢٧٠}{٤٠ + ٥٠} = كسر{٢٧٠}{٩٠} = ٣ ساعات.\nإذن يلتقيان الساعة ١:٣٠ + ٣:٠٠ = ٤:٣٠ مساءً.',
    },
    {
      num: '٣',
      page: 4,
      text: 'إذا كان متوسط الأعداد (أ، ٢، ١، ٣) يساوي المنوال، أوجد قيمة (أ)؟',
      choices: ['١', '٢', '٣', '٤'],
      ans: 1,
      exp: 'بتجريب الخيارات، إذا كان أ = ٢ تصبح الأعداد (٢، ٢، ١، ٣).\nالمنوال (الأكثر تكرارًا) = ٢، والمتوسط = كسر{٢ + ٢ + ١ + ٣}{٤} = كسر{٨}{٤} = ٢.\nإذن المتوسط يساوي المنوال عندما أ = ٢.',
    },
    {
      num: '٤',
      page: 5,
      text: 'قارن بين:\nالقيمة الأولى: سرعة سيارة تسير ٣٠٠ كلم في ٣ ساعات\nالقيمة الثانية: سرعة سيارة تسير ٤٠٠ كلم في ٤ ساعات',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 2,
      exp: 'السرعة = كسر{المسافة}{الزمن}.\nالقيمة الأولى = كسر{٣٠٠}{٣} = ١٠٠ كلم/س.\nالقيمة الثانية = كسر{٤٠٠}{٤} = ١٠٠ كلم/س.\nإذن القيمتان متساويتان.',
    },
    {
      num: '٥',
      page: 6,
      text: 'عُمر أبو أحمد يساوي ٣ أضعاف عُمر أحمد ويزيد ٣ سنوات، فإذا كان عُمر أحمد = ١٥ عام، ما عُمر الأب؟',
      choices: ['٤٦', '٤٧', '٤٨', '٤٩'],
      ans: 2,
      exp: 'عُمر الأب = (٣ × عُمر أحمد) + ٣ = (٣ × ١٥) + ٣ = ٤٥ + ٣ = ٤٨ عامًا.',
    },
    {
      num: '٦',
      page: 7,
      text: 'ما هو الشكل الذي جميع زواياه حادة؟',
      choices: [
        'المثلث متطابق الأضلاع',
        'المثلث متطابق الضلعين',
        'المثلث قائم الزاوية',
        'المثلث منفرج الزاوية',
      ],
      ans: 0,
      exp: 'في المثلث متطابق الأضلاع قياس كل زاوية من زواياه الثلاث يساوي ٦٠°، وجميعها زوايا حادة (أقل من ٩٠°).',
    },
    {
      num: '٧',
      page: 8,
      text: 'ما قيمة جذر{٢ كسر{٢}{٣}}',
      choices: [
        '٢ جذر{كسر{٢}{٣}}',
        'جذر{كسر{٢}{٣}}',
        'جذر{كسر{١}{٣}}',
        '٣ جذر{كسر{١}{٣}}',
      ],
      ans: 0,
      exp: 'بتحويل العدد الكسري إلى كسر غير فعلي: ٢ كسر{٢}{٣} = كسر{٢ × ٣ + ٢}{٣} = كسر{٨}{٣}.\nإذن جذر{كسر{٨}{٣}} = جذر{كسر{٤ × ٢}{٣}} = ٢ جذر{كسر{٢}{٣}}.',
    },
    {
      num: '٨',
      page: 9,
      text: 'ما قيمة جذر{١ كسر{١}{٣}}',
      choices: [
        '٢ جذر{كسر{١}{٣}}',
        'جذر{كسر{٢}{٣}}',
        'جذر{كسر{١}{٣}}',
        '٣ جذر{كسر{١}{٣}}',
      ],
      ans: 0,
      exp: 'بتحويل العدد الكسري إلى كسر غير فعلي: ١ كسر{١}{٣} = كسر{١ × ٣ + ١}{٣} = كسر{٤}{٣}.\nإذن جذر{كسر{٤}{٣}} = ٢ جذر{كسر{١}{٣}}.',
    },
    {
      num: '٩',
      page: 10,
      text: 'جمعية خيرية توزع صناديق على المحتاجين بها دقيق وحليب وكان سعر كيلو الدقيق ٧ ريال وسعر كيلو الحليب ٣ ريال ويكلف الصندوق الواحد الجمعية ٧٢ ريال، فإذا علمت أن كمية الدقيق في الصندوق أكبر من كمية الحليب، كم كيلو دقيق وحليب في الصندوق؟',
      choices: ['١١', '١٢', '١٥', '٢٨'],
      ans: 1,
      exp: 'بالتجريب على عدد كيلوات الدقيق بحيث يكون أكبر من الحليب وباقي التكلفة يقبل القسمة على ٣:\nعند ٩ كيلو دقيق: ٩ × ٧ = ٦٣ ريال، والمتبقي للحليب = ٧٢ - ٦٣ = ٩ ريال ← عدد كيلوات الحليب = كسر{٩}{٣} = ٣ كيلو (وهنا ٩ > ٣).\nإذن مجموع الدقيق والحليب = ٩ + ٣ = ١٢ كيلو.',
    },
    {
      num: '١٠',
      page: 11,
      text: 'قارن بين:\nالقيمة الأولى: ٦\nالقيمة الثانية: مساحة المظلل',
      fig: fig10,
      figType: 'geometry',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 0,
      exp: 'المثلثان الأبيضان قائما الزاوية ومتطابقا الضلعين (٤٥°، ٤٥°).\nطول ضلعي المثلث الأبيض السفلي الأيسر = ١ سم، وطول ضلعي المثلث الأبيض العلوي الأيمن = ٢ سم.\nإذن ارتفاع المستطيل = ٣ + ١ = ٤ سم، وعرضه = ٢ سم، ومساحة المستطيل = ٤ × ٢ = ٨.\nمساحة المثلثين الأبيضين = كسر{١}{٢} × ٢ × ٢ + كسر{١}{٢} × ١ × ١ = ٢ + ٠,٥ = ٢,٥.\nمساحة المظلل = ٨ - ٢,٥ = ٥,٥، وهي أصغر من ٦.\nإذن القيمة الأولى أكبر.',
    },
    {
      num: '١١',
      page: 12,
      text: 'قارن بين:\nالقيمة الأولى: (٢^{٣} + ٥) × ٧ - ٤\nالقيمة الثانية: ٢^{٣} + ٥ × ٧ - ٤',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 0,
      exp: 'القيمة الأولى: نحسب الأقواس أولًا: (٨ + ٥) × ٧ - ٤ = ١٣ × ٧ - ٤ = ٩١ - ٤ = ٨٧.\nالقيمة الثانية: نحسب الأس ثم الضرب: ٨ + ٣٥ - ٤ = ٤٣ - ٤ = ٣٩.\nإذن القيمة الأولى أكبر.',
    },
    {
      num: '١٢',
      page: 13,
      text: 'قارن بين:\nالقيمة الأولى: س\nالقيمة الثانية: ٨٠',
      fig: fig12,
      figType: 'geometry',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 1,
      exp: 'المثلث السفلي متطابق الضلعين وزاوية رأسه ٤٠°، إذن كل من زاويتي القاعدة = كسر{١٨٠° - ٤٠°}{٢} = كسر{١٤٠°}{٢} = ٧٠°.\nوبما أن المستقيمين متوازيان فإن س تساوي زاوية القاعدة بالتناظر (أو التبادل الداخلي عبر المستقيمين المتوازيين) = ٧٠°.\nإذن س = ٧٠ < ٨٠، فالقيمة الثانية أكبر.',
    },
    {
      num: '١٣',
      page: 14,
      text: 'عدد أخذ منه نصفه ثم ثلثين الباقي وتبقى ٤٠، ما هو هذا العدد؟',
      choices: ['٦٠', '٨٠', '١٦٠', '٢٤٠'],
      ans: 3,
      exp: 'بعد أخذ النصف يتبقى كسر{١}{٢} العدد.\nثم نأخذ ثلثي الباقي، فيتبقى ثلث الباقي = كسر{١}{٣} × كسر{١}{٢} = كسر{١}{٦} من العدد الأصلي.\nبما أن كسر{١}{٦} العدد = ٤٠ ← العدد الأصلي = ٤٠ × ٦ = ٢٤٠.',
    },
    {
      num: '١٤',
      page: 15,
      text: 'بطاقة مرقمة من ١ إلى ٩٩، ما احتمال سحب بطاقة مجموع رقميها أكبر من ١١؟',
      choices: [
        'كسر{١٠}{٩٩}',
        'كسر{١١}{٩٩}',
        'كسر{٢٧}{٩٩}',
        'كسر{٢٨}{٩٩}',
      ],
      ans: 3,
      exp: 'نعد البطاقات التي مجموع رقميها أكبر من ١١ (أي ١٢ فأكثر):\n• في الثلاثينيات: ٣٩ (بطاقة واحدة)\n• في الأربعينيات: ٤٨، ٤٩ (بطاقتان)\n• في الخمسينيات: ٥٧، ٥٨، ٥٩ (٣ بطاقات)\n• في الستينيات: ٦٦، ٦٧، ٦٨، ٦٩ (٤ بطاقات)\n• في السبعينيات: ٧٥، ٧٦، ٧٧، ٧٨، ٧٩ (٥ بطاقات)\n• في الثمانينيات: ٨٤، ٨٥، ٨٦، ٨٧، ٨٨، ٨٩ (٦ بطاقات)\n• في التسعينيات: ٩٣، ٩٤، ٩٥، ٩٦، ٩٧، ٩٨، ٩٩ (٧ بطاقات)\nالمجموع = ١ + ٢ + ٣ + ٤ + ٥ + ٦ + ٧ = ٢٨ بطاقة.\nإذن الاحتمال = كسر{٢٨}{٩٩}.',
    },
    {
      num: '١٥',
      page: 16,
      text: 'قارن بين:\nالقيمة الأولى: محيط سداسي منتظم طول قطره ٨\nالقيمة الثانية: محيط دائرة طول قطرها ٨',
      fig: fig15,
      figType: 'geometry',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 1,
      exp: 'في السداسي المنتظم طول القطر الرئيسي = ٢ × طول الضلع ← طول الضلع = كسر{٨}{٢} = ٤.\nإذن محيط السداسي المنتظم = ٦ × ٤ = ٢٤.\nأما محيط الدائرة = ط × القطر = ٨ × ط ≈ ٨ × ٣,١٤ = ٢٥,١٢.\n(ويمكن ملاحظة ذلك من الرسم مباشرة لأن الأقواس الدائرية أكبر من الأوتار السداسية).\nإذن القيمة الثانية أكبر.',
    },
    {
      num: '١٦',
      page: 17,
      text: 'يجمع محمد من مصروفه ٢٥ ريال كل ٥ أيام ففي كم يوم يجمع ١٠٠ ريال؟',
      choices: ['١٥', '٢٠', '٢٥', '٣٠'],
      ans: 1,
      exp: 'بالتناسب الطردي:\n٢٥ ريال ← ٥ أيام\n١٠٠ ريال ← س يوم\nس = كسر{١٠٠ × ٥}{٢٥} = ٤ × ٥ = ٢٠ يومًا.',
    },
    {
      num: '١٧',
      page: 18,
      text: 'أوجد مساحة المستطيل؟',
      fig: fig17,
      figType: 'geometry',
      choices: ['٧', '٨', '١٠', '١٤'],
      ans: 2,
      exp: 'بما أن المثلث الكبير متطابق الأضلاع (جميع زواياه ٦٠°) وقاعدة المستطيل توازي قاعدة المثلث، فإن المثلث العلوي متطابق الأضلاع أيضًا، وطول ضلعه = ٢ سم، وهو يساوي عرض المستطيل = ٢ سم.\nوطول المستطيل = ٥ سم.\nإذن مساحة المستطيل = ٢ × ٥ = ١٠.',
    },
    {
      num: '١٨',
      page: 19,
      text: 'إذا كان أ ب = ١ ، ب ج = ٢ ، أ ج = ٨، ما قيمة : أ ب ج؟',
      choices: ['٢', 'كسر{١}{٢}', '٤', '٨'],
      ans: 2,
      exp: 'بضرب المعادلات الثلاث معًا:\n(أ ب) × (ب ج) × (أ ج) = ١ × ٢ × ٨ = ١٦.\nأي أن أ^{٢} ب^{٢} ج^{٢} = ١٦ ← (أ ب ج)^{٢} = ١٦.\nوبأخذ الجذر التربيعي الموجب: أ ب ج = ٤.',
    },
    {
      num: '١٩',
      page: 20,
      text: 'إذا كان س ≠ -٢، أوجد قيمة (كسر{٩س + ١٨}{س + ٢})؟',
      choices: ['٩', '١٨', '٢٧', '٨١'],
      ans: 0,
      exp: 'بأخذ ٩ عاملًا مشتركًا من البسط:\nكسر{٩س + ١٨}{س + ٢} = كسر{٩(س + ٢)}{س + ٢} = ٩ (حيث س ≠ -٢).',
    },
    {
      num: '٢٠',
      page: 21,
      text: 'إذا كانت هند تقرأ ٥٠ صفحة في ٢٠ دقيقة، فإذا استمرت على نفس المعدل، كم صفحة تقرأ في ٤ ساعات؟',
      choices: ['١٥٠', '٢٠٠', '٤٥٠', '٦٠٠'],
      ans: 3,
      exp: '٤ ساعات = ٤ × ٦٠ = ٢٤٠ دقيقة.\nعدد الصفحات = كسر{٥٠ × ٢٤٠}{٢٠} = ٥٠ × ١٢ = ٦٠٠ صفحة.',
    },
    {
      num: '٢١',
      page: 22,
      text: 'أوجد قيمة ص؟',
      fig: fig21,
      figType: 'geometry',
      choices: ['٤,٢', '٠,٩', '٠,٥', '٧,٤'],
      ans: 0,
      exp: 'من نظرية منصف الزاوية في المثلث تكون النسبة بين الضلعين مساوية للنسبة بين جزأي القاعدة المقابلين:\nكسر{ص}{٣} = كسر{٧}{٥} ← ص = كسر{٣ × ٧}{٥} = كسر{٢١}{٥} = ٤,٢.',
    },
    {
      num: '٢٢',
      page: 23,
      text: '٣ [........] ٥ + ٤ = ١٩',
      choices: ['+', '-', '×', '÷'],
      ans: 2,
      exp: 'لأن الضرب يسبق الجمع: ٣ × ٥ + ٤ = ١٥ + ٤ = ١٩، إذن العملية المطلوبة هي (×).',
    },
    {
      num: '٢٣',
      page: 24,
      text: 'أوجد الحد الخامس\n٥، ١٥، ٢٥، ٣٥، ............',
      choices: ['٤٠', '٤٥', '٥٠', '٥٥'],
      ans: 1,
      exp: 'في المتتابعة كل حد يزيد عن السابق له بمقدار ١٠:\n٣٥ + ١٠ = ٤٥.',
    },
    {
      num: '٢٤',
      page: 25,
      text: 'إذا كان مساحة المثلث= ثلثي مساحة المستطيل، أوجد ارتفاع المثلث؟',
      fig: fig24,
      figType: 'geometry',
      choices: ['٢', '٣', '٤', '٦'],
      ans: 2,
      exp: 'مساحة المستطيل = ٨ × ٣ = ٢٤.\nمساحة المثلث = كسر{٢}{٣} × ٢٤ = ١٦.\nبما أن مساحة المثلث = كسر{١}{٢} × القاعدة × الارتفاع = كسر{١}{٢} × ٨ × ع = ٤ ع.\nإذن ٤ ع = ١٦ ← ع = ٤.',
    },
    {
      num: '٢٥',
      page: 26,
      text: 'أوجد مساحة المربع؟',
      fig: fig25,
      figType: 'geometry',
      choices: ['١', '٣', '٥', '٢٥'],
      ans: 2,
      exp: 'من نظرية فيثاغورس في المثلث القائم: طول ضلع المربع (الوتر) = جذر{٢^{٢} + ١^{٢}} = جذر{٤ + ١} = جذر{٥}.\nإذن مساحة المربع = (جذر{٥})^{٢} = ٥.',
    },
    {
      num: '٢٦',
      page: 27,
      text: 'إذا كان س > الصفر، قارن بين:\nالقيمة الأولى: |س - ١|\nالقيمة الثانية: ١ - |س|',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 3,
      exp: 'بالتعويض بقيم مختلفة لـ س > ٠:\n• عند س = ٢: القيمة الأولى = |٢ - ١| = ١، القيمة الثانية = ١ - |٢| = -١ (الأولى أكبر).\n• عند س = كسر{١}{٢}: القيمة الأولى = |كسر{١}{٢} - ١| = كسر{١}{٢}، القيمة الثانية = ١ - |كسر{١}{٢}| = كسر{١}{٢} (القيمتان متساويتان).\nبما أن المقارنة تتغير بتغير قيمة س، إذن المعطيات غير كافية.',
    },
    {
      num: '٢٧',
      page: 28,
      text: 'ما العدد الذي ٦٪ منه يساوي ٢٤؟',
      choices: ['١٠٠', '٢٠٠', '٣٠٠', '٤٠٠'],
      ans: 3,
      exp: 'كسر{٦}{١٠٠} × العدد = ٢٤ ← العدد = كسر{٢٤ × ١٠٠}{٦} = ٤ × ١٠٠ = ٤٠٠.',
    },
    {
      num: '٢٨',
      page: 29,
      text: 'قارن بين:\nالقيمة الأولى: كسر{٠,٣}{٠,٠٣} + كسر{٠,٠٣}{٠,٣}\nالقيمة الثانية: ١٠,٣',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 1,
      exp: 'القيمة الأولى = كسر{٣٠}{٣} + كسر{٣}{٣٠} = ١٠ + ٠,١ = ١٠,١.\nالقيمة الثانية = ١٠,٣.\nبما أن ١٠,٣ > ١٠,١، إذن القيمة الثانية أكبر.',
    },
    {
      num: '٢٩',
      page: 30,
      text: 'ما عدد الطلاب الذين تجاوزت درجاتهم ٨٠؟',
      fig: fig29,
      figType: 'graph',
      choices: ['٤', '٦', '١٢', '٢٢'],
      ans: 2,
      exp: 'من الرسم البياني، العمود الخاص بفئة (أكثر من ٨٠) يصل إلى القيمة ١٢، إذن عددهم = ١٢ طالبًا.',
    },
    {
      num: '٣٠',
      page: 31,
      text: 'في أي عام كان عدد الطلاب يساوي ربع عدد الطالبات؟',
      fig: fig30,
      figType: 'graph',
      choices: ['١٤٣٠', '١٤٣١', '١٤٣٢', '١٤٣٣'],
      ans: 2,
      exp: 'من الرسم البياني في عام ١٤٣٢:\nعدد الطلاب = ٢٠، وعدد الطالبات = ٨٠.\nنسبة الطلاب إلى الطالبات = كسر{٢٠}{٨٠} = كسر{١}{٤} (الربع).',
    },
    {
      num: '٣١',
      page: 32,
      text: 'قارن بين:\nالقيمة الأولى: جذر{٤٥ + ٢٥}\nالقيمة الثانية: جذر{٢٥} + جذر{٤٥}',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 1,
      exp: 'القيمة الأولى = جذر{٧٠} (أقل من ٩ لأن جذر{٨١} = ٩).\nالقيمة الثانية = جذر{٢٥} + جذر{٤٥} = ٥ + (عدد بين ٦ و٧) > ١١.\nكما أن لأي عددين موجبين: جذر{أ + ب} < جذر{أ} + جذر{ب}.\nإذن القيمة الثانية أكبر.',
    },
    {
      num: '٣٢',
      page: 33,
      text: 'قارن بين:\nالقيمة الأولى: كسر{كسر{٣}{٤}}{٢}\nالقيمة الثانية: كسر{كسر{٣}{٢}}{٤}',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 2,
      exp: 'القيمة الأولى = كسر{٣}{٤ × ٢} = كسر{٣}{٨}.\nالقيمة الثانية = كسر{٣}{٢ × ٤} = كسر{٣}{٨}.\nإذن القيمتان متساويتان.',
    },
    {
      num: '٣٣',
      page: 34,
      text: 'إذا كان طول نصف قطر الدائرة = ٥ سم ، كم محيط المربع؟',
      fig: fig33,
      figType: 'geometry',
      choices: ['٢٠', '٤٠', '٦٠', '٨٠'],
      ans: 3,
      exp: 'بما أن نصف قطر الدائرة = ٥ سم، فإن قطرها = ١٠ سم، وهو يساوي طول ضلع المربع الصغير الواحد.\nوبما أن المربع الكبير مقسم إلى صفين وعمودين من المربعات الصغيرة، فإن طول ضلع المربع الكبير = ٢ × ١٠ = ٢٠ سم.\nإذن محيط المربع الكبير = ٤ × ٢٠ = ٨٠ سم.',
    },
    {
      num: '٣٤',
      page: 35,
      text: 'قارن بين:\nالقيمة الأولى: مساحة المظلل\nالقيمة الثانية: ٧',
      fig: fig34,
      figType: 'geometry',
      choices: [
        'القيمة الأولى أكبر',
        'القيمة الثانية أكبر',
        'القيمتان متساويتان',
        'المعطيات غير كافية',
      ],
      ans: 3,
      exp: 'لا توجد أي أبعاد أو قياسات معطاة على الشكل لتحديد مساحته، ولذلك المعطيات غير كافية.',
    },
    {
      num: '٣٥',
      page: 36,
      text: 'أوجد الحد التالي:\n٢، ٤، ٨، ١٦، ٣٢، ............',
      choices: ['٤٨', '٦٠', '٦٤', '٧٢'],
      ans: 2,
      exp: 'كل حد في المتتابعة ينتج بضرب الحد السابق له في ٢:\n٣٢ × ٢ = ٦٤.',
    },
    {
      num: '٣٦',
      page: 37,
      text: 'إذا كان ٣ أقلام = ٧ صفحات، أي الآتي صحيح؟',
      choices: [
        '١٢ قلم = ٢٨ صفحة',
        'كسر{١}{٥} قلم = كسر{١}{١١} صفحة',
        'كسر{١}{٣} قلم = كسر{١}{٩} صفحة',
        '٢١ قلم = ٢٤ صفحة',
      ],
      ans: 0,
      exp: 'بضرب طرفي التناسب (٣ أقلام = ٧ صفحات) في ٤ نحصل على:\n١٢ قلم = ٢٨ صفحة، وهو مطابق للخيار (أ).',
    },
    {
      num: '٣٧',
      page: 38,
      text: 'ما سُبع العدد ٢٨٠٠؟',
      choices: ['٢٠٠', '٣٠٠', '٤٠٠', '٥٠٠'],
      ans: 2,
      exp: 'سُبع العدد ٢٨٠٠ = كسر{٢٨٠٠}{٧} = ٤٠٠.',
    },
    {
      num: '٣٨',
      page: 39,
      text: '٥ أعداد متتالية، متوسط أول ٣ أعداد = ١٣، ما متوسط آخر عددين؟',
      choices: ['١٥', '١٥,٥', '١٦', '١٦,٥'],
      ans: 1,
      exp: 'متوسط أول ٣ أعداد متتالية هو العدد الأوسط فيها، أي الثاني = ١٣.\nإذن الأعداد الخمسة المتتالية هي: ١٢، ١٣، ١٤، ١٥، ١٦.\nمتوسط آخر عددين = كسر{١٥ + ١٦}{٢} = كسر{٣١}{٢} = ١٥,٥.',
    },
    {
      num: '٣٩',
      page: 40,
      text: 'قرأ أحمد ١٥ صفحة من كتاب في اليوم الأول وكل يوم يضاعف عدد الصفحات التي يقرأها، فإذا انتهى من قراءة الكتاب في ٤ أيام، كم عدد صفحات الكتاب؟',
      choices: ['٢٠٠', '٢٢٥', '٢٥٠', '٢٧٥'],
      ans: 1,
      exp: 'ما قرأه في الأيام الأربعة: ١٥ + ٣٠ + ٦٠ + ١٢٠ = ٢٢٥ صفحة.',
    },
    {
      num: '٤٠',
      page: 41,
      text: 'عشرة لاعبين يلعبون مباريات تنس طاولة وكل لاعبين لعبا معًا مباراة واحدة، ما عدد المباريات التي لُعبت؟',
      choices: ['١٠', '١٥', '٤٥', '٩٠'],
      ans: 2,
      exp: 'عدد المباريات = كسر{ن(ن - ١)}{٢} = كسر{١٠ × ٩}{٢} = ٤٥ مباراة.',
    },
    {
      num: '٤١',
      page: 42,
      text: 'أخان معهما ٣٤٨ ريال والأخ الأكبر معه أكثر من الأخ الأصغر بـ ٨ ريال، كم ريال مع الأخ الأصغر؟',
      choices: ['١٦٠', '١٧٠', '١٧٨', '١٨٠'],
      ans: 1,
      exp: 'بطرح الزيادة ثم القسمة على ٢:\nما مع الأخ الأصغر = كسر{٣٤٨ - ٨}{٢} = كسر{٣٤٠}{٢} = ١٧٠ ريال.\nوللتحقق: ١٧٠ + ١٧٨ = ٣٤٨ ريال.',
    },
    {
      num: '٤٢',
      page: 43,
      text: 'دراجة تسير بسرعة ٣٠ كم/س، فكم تقطع في ساعتين و٤ دقيقة؟',
      choices: ['٦٠', '٦٢', '٦٤', '٨٠'],
      ans: 1,
      exp: 'الزمن بالساعات = ٢ + كسر{٤}{٦٠} ساعة.\nالمسافة = السرعة × الزمن = ٣٠ × ٢ + ٣٠ × كسر{٤}{٦٠} = ٦٠ + ٢ = ٦٢ كم.',
    },
    {
      num: '٤٣',
      page: 44,
      text: 'حادثة بين قطار وسيارة، القطار به ١٠ ركاب أصيب ٦ والسيارة بها ٥ ركاب أصيب ٣، كم الفرق بين عدد الركاب الغير مصابين؟',
      choices: ['٢', '٣', '٤', '٥'],
      ans: 0,
      exp: 'عدد غير المصابين في القطار = ١٠ - ٦ = ٤ ركاب.\nعدد غير المصابين في السيارة = ٥ - ٣ = ٢ راكب.\nالفرق بينهما = ٤ - ٢ = ٢.',
    },
    {
      num: '٤٤',
      page: 45,
      text: 'أي ربع فيه أعلى إنتاج؟',
      fig: fig44,
      figType: 'graph',
      choices: ['الربع الأول', 'الربع الثاني', 'الربع الثالث', 'الربع الرابع'],
      ans: 3,
      exp: 'بالنظر إلى الرسم البياني من اليمين لليسار: الربع الأول يليه النصف الأول (أي الربع الثاني) ثم الربع الثالث ثم النصف الثاني (أي الربع الرابع).\nأعلى قمة على المنحنى تبلغ ٩ وتقع في الربع الرابع.',
    },
    {
      num: '٤٥',
      page: 46,
      text: '٣، ٣، ٣، ٣، ...... ما مجموع أول ٥٠ حد في المتتابعة؟',
      choices: ['١٥٠', '٥٠', '١٠٠', '١٢٠'],
      ans: 0,
      exp: 'المتتابعة ثابتة وكل حد فيها يساوي ٣، إذن مجموع أول ٥٠ حد = ٥٠ × ٣ = ١٥٠.',
    },
    {
      num: '٤٦',
      page: 47,
      text: 'إذا وزعت مكافأة ٦٠٠٠٠٠ ريال على موظفين الشركة تتناسب مع مرتباتهم، فكم نصيب الموظف الواحد في الفئة (أ)؟',
      fig: fig46,
      figType: 'graph',
      choices: ['١٠٠٠٠', '١٥٠٠٠', '٢٠٠٠٠', '٣٠٠٠٠'],
      ans: 0,
      exp: 'مجموع رواتب الموظفين بالآلاف:\n• الفئة أ: ١٠ × ١٠ = ١٠٠ ألف\n• الفئة ب: ١٢ × ١٥ = ١٨٠ ألف\n• الفئة ج: ٨ × ١٥ = ١٢٠ ألف\n• الفئة د: ٦ × ٢٥ = ١٥٠ ألف\n• الفئة هـ: ٢ × ٢٥ = ٥٠ ألف\nإجمالي الرواتب = ١٠٠ + ١٨٠ + ١٢٠ + ١٥٠ + ٥٠ = ٦٠٠ ألف ريال.\nنسبة المكافأة إلى إجمالي الرواتب = كسر{٦٠٠٠٠٠}{٦٠٠٠٠٠} = ١ لكل ريال (أو ١٠٠٠ ريال لكل ألف).\nإذن نصيب الموظف الواحد في الفئة (أ) = ١٠ × ١٠٠٠ = ١٠٠٠٠ ريال.',
    },
    {
      num: '٤٧',
      page: 48,
      text: 'مجموع الحوادث في عام ١٤٣٠ هـ بلغت ١٨٠٠٠، أوجد الحوادث بسبب السرعة؟',
      fig: fig47,
      figType: 'graph',
      choices: ['٦٣٠٠', '٦٠٠٠', '٦٥٠٠', '٦٨٠٠'],
      ans: 0,
      exp: 'زاوية قطاع السرعة = ١٢٦° من مجموع ٣٦٠°.\nعدد الحوادث بسبب السرعة = كسر{١٢٦}{٣٦٠} × ١٨٠٠٠ = ١٢٦ × ٥٠ = ٦٣٠٠ حادث.',
    },
    {
      num: '٤٨',
      page: 49,
      text: 'ما قيمة جذر{٤ جذر{١٦ جذر{٨١}}}',
      choices: ['٤ جذر{٣}', '٢ جذر{٣}', '١٢', '٣ جذر{٢}'],
      ans: 0,
      exp: 'نبسّط من الداخل إلى الخارج:\n• جذر{٨١} = ٩\n• جذر{١٦ × ٩} = ٤ × ٣ = ١٢\n• جذر{٤ × ١٢} = جذر{٤٨} = جذر{١٦ × ٣} = ٤ جذر{٣}.',
    },
  ];

  return raw.map((item, idx) => ({
    id: `g30-q${idx + 1}`,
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
    verificationNotes: 'تم التحقق والمطابقة مع ملف المجموعة (٣٠) - من (١٣٩٣ – ١٤٤٠)',
  }));
}
