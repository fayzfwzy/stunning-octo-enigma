export type MathNode =
  | { type: 'text'; value: string }
  | { type: 'sup'; content: MathNode[] }
  | { type: 'root'; index?: MathNode[]; radicand: MathNode[] }
  | { type: 'frac'; numerator: MathNode[]; denominator: MathNode[] };

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toArabicDigits(input: string): string {
  return input.replace(/[0-9]/g, (d) => ARABIC_DIGITS[Number(d)]);
}

const SUPERSCRIPT_CHAR_MAP: Record<string, string> = {
  '⁰': '٠',
  '¹': '١',
  '²': '٢',
  '³': '٣',
  '⁴': '٤',
  '⁵': '٥',
  '⁶': '٦',
  '⁷': '٧',
  '⁸': '٨',
  '⁹': '٩',
  '⁻': '-',
  '⁺': '+',
  'ⁿ': 'ن',
  'ˢ': 'س',
  'ˣ': 'س',
  'ʸ': 'ص',
  'ᵃ': 'أ',
  'ᵇ': 'ب',
  'ᶜ': 'جـ',
};

const LATIN_EXPONENT_VAR_MAP: Record<string, string> = {
  n: 'ن',
  N: 'ن',
  s: 'س',
  S: 'س',
  x: 'س',
  X: 'س',
  y: 'ص',
  Y: 'ص',
  a: 'أ',
  A: 'أ',
  b: 'ب',
  B: 'ب',
  c: 'جـ',
  C: 'جـ',
  m: 'م',
  M: 'م',
  k: 'ك',
  K: 'ك',
};

function arabicizeExponentBody(raw: string): string {
  let result = toArabicDigits(raw);
  result = result.replace(/[nNsSxXyYaAbBcCmMkK]/g, (ch) => LATIN_EXPONENT_VAR_MAP[ch] ?? ch);
  return result;
}

const UNICODE_FRACTION_MAP: Record<string, [string, string]> = {
  '½': ['١', '٢'],
  '⅓': ['١', '٣'],
  '⅔': ['٢', '٣'],
  '¼': ['١', '٤'],
  '¾': ['٣', '٤'],
  '⅕': ['١', '٥'],
  '⅖': ['٢', '٥'],
  '⅗': ['٣', '٥'],
  '⅘': ['٤', '٥'],
  '⅙': ['١', '٦'],
  '⅚': ['٥', '٦'],
  '⅛': ['١', '٨'],
  '⅜': ['٣', '٨'],
  '⅝': ['٥', '٨'],
  '⅞': ['٧', '٨'],
};

/**
 * Normalizes legacy Unicode math (English superscripts ² ³ ⁿ, LTR √ ∛, inline fractions ½ ¾ a/b)
 * into structured Arabic math markup: ^{...}, جذر{...}, جذر[ن]{...}, كسر{بسط}{مقام}
 */
export function normalizeArabicMathMarkup(input: string): string {
  if (!input) return '';
  let text = input;

  // 0. Normalize stray LaTeX operator commands (including unescaped JSON \t+imes -> tab+imes)
  text = text
    .replace(/\\times|\times/g, ' × ')
    .replace(/\\div/g, ' ÷ ')
    .replace(/\\cdot/g, ' × ')
    .replace(/\\pi/g, 'π')
    .replace(/\\leq/g, '≤')
    .replace(/\\geq/g, '≥')
    .replace(/\\neq/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, 'كسر{$1}{$2}')
    .replace(/\\sqrt(?:\[([^\]]+)\])?\{([^{}]+)\}/g, (_m, idx: string | undefined, rad: string) =>
      idx ? `جذر[${idx}]{${rad}}` : `جذر{${rad}}`
    )
    .replace(/\s*×\s*/g, ' × ')
    .replace(/\s*÷\s*/g, ' ÷ ');

  // 1. Convert Unicode superscript sequences (⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˢ...) to ^{...} with Arabic chars
  text = text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿˢˣʸᵃᵇᶜ]+/g, (match) => {
    const converted = Array.from(match)
      .map((ch) => SUPERSCRIPT_CHAR_MAP[ch] ?? ch)
      .join('');
    return `^{${converted}}`;
  });

  // 2. Normalize existing ^{...} contents to ensure Arabic digits & Arabic variables
  text = text.replace(/\^\{([^{}]+)\}/g, (_m, inner: string) => {
    return `^{${arabicizeExponentBody(inner)}}`;
  });

  // 3. Convert ^(...) or ^digits (if not already followed by {) to ^{...}
  text = text.replace(/\^\(([^()]+)\)/g, (_m, inner: string) => {
    return `^{${arabicizeExponentBody(inner)}}`;
  });
  text = text.replace(/\^([0-9٠-٩]+|[نسمصأبجـnNsSxXyY])/g, (_m, inner: string) => {
    return `^{${arabicizeExponentBody(inner)}}`;
  });

  // 4. Convert Unicode fractions (½, ¾, ⅔, ...) into stacked كسر{...}{...}
  text = text.replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, (ch) => {
    const pair = UNICODE_FRACTION_MAP[ch];
    return pair ? `كسر{${pair[0]}}{${pair[1]}}` : ch;
  });

  // 5. Convert legacy LTR roots √, ∛, ∜ to جذر{...} or جذر[ن]{...}
  text = text.replace(/∜\(([^()]+)\)/g, (_m, inner: string) => `جذر[٤]{${inner}}`);
  text = text.replace(/∜([٠-٩0-9سصأبجـ]+)/g, (_m, inner: string) => `جذر[٤]{${toArabicDigits(inner)}}`);
  text = text.replace(/∛\(([^()]+)\)/g, (_m, inner: string) => `جذر[٣]{${inner}}`);
  text = text.replace(/∛([٠-٩0-9سصأبجـ]+)/g, (_m, inner: string) => `جذر[٣]{${toArabicDigits(inner)}}`);
  text = text.replace(/√\(([^()]+)\)/g, (_m, inner: string) => `جذر{${inner}}`);
  text = text.replace(/√([٠-٩0-9سصأبجـ]+)/g, (_m, inner: string) => `جذر{${toArabicDigits(inner)}}`);

  // 6. Convert parenthesized slash fractions "(expr1) / (expr2)", "(expr1) / num", "num / (expr2)" -> "كسر{...}{...}"
  // Avoid matching URLs by ensuring no ":" before the first paren
  text = text.replace(/(?<![:/\\])\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g, (_m, num: string, den: string) => {
    return `كسر{${num.trim()}}{${den.trim()}}`;
  });
  text = text.replace(
    /(?<![:/\\])\(([^()]+)\)\s*\/\s*([٠-٩0-9]+|[سصأبجـ])(?![:/\\.\w\u0600-\u06FF])/g,
    (_m, num: string, den: string) => {
      return `كسر{${num.trim()}}{${toArabicDigits(den)}}`;
    }
  );
  text = text.replace(
    /(?<![:/\\.\w\u0600-\u06FF])([٠-٩0-9]+|[سصأبجـ])\s*\/\s*\(([^()]+)\)/g,
    (_m, num: string, den: string) => {
      return `كسر{${toArabicDigits(num)}}{${den.trim()}}`;
    }
  );

  // 7. Convert simple numeric/variable slash fractions like "٥/٤", "٢س/٣", or "١٧ / ١٢" -> "كسر{...}{...}"
  text = text.replace(
    /(?<![:/\\.\w\u0600-\u06FF])([٠-٩0-9]*(?:[سصأبجـمك])?|[٠-٩0-9]+)\s*\/\s*([٠-٩0-9]*(?:[سصأبجـمك])?|[٠-٩0-9]+)(?![:/\\.\w\u0600-\u06FF])/g,
    (match, num: string, den: string) => {
      if (!num || !den) return match;
      return `كسر{${toArabicDigits(num)}}{${toArabicDigits(den)}}`;
    }
  );

  // 7b. Convert unbraced Arabic roots like "جذر ٢" or "جذر(١٦)" into "جذر{٢}" / "جذر{١٦}"
  text = text.replace(
    /(?<![\u0600-\u06FF])جذر\s*\(([^()]+)\)(?![{\[])/g,
    (_m, inner: string) => `جذر{${toArabicDigits(inner.trim())}}`
  );
  text = text.replace(
    /(?<![\u0600-\u06FF])جذر\s+([٠-٩0-9]+(?:[.,٫][٠-٩0-9]+)?|[سصأبجـمك])(?![\w\u0600-\u06FF{\[])/g,
    (_m, rad: string) => `جذر{${toArabicDigits(rad)}}`
  );

  // 8. Ensure digits inside structured كسر{...}{...} and جذر{...} are Arabic-Indic (٠-٩)
  text = text.replace(/كسر\{([^{}]+)\}\{([^{}]+)\}/g, (_m, num: string, den: string) => {
    return `كسر{${toArabicDigits(num)}}{${toArabicDigits(den)}}`;
  });
  text = text.replace(/جذر(?:\[([^\]]+)\])?\{([^{}]+)\}/g, (_m, idx: string | undefined, rad: string) => {
    return idx ? `جذر[${toArabicDigits(idx)}]{${toArabicDigits(rad)}}` : `جذر{${toArabicDigits(rad)}}`;
  });

  // 9. Reorder trailing numeric multiplier on roots (e.g. "جذر{٢} × ٢" or "جذر{٢} ٢") -> "٢ جذر{٢}"
  text = text.replace(
    /(جذر(?:\[[^\]]+\])?\{[^{}]+\})\s*(?:×|\*)\s*([٠-٩0-9]+(?:[.,٫][٠-٩0-9]+)?)(?![\w\u0600-\u06FF^{]|\s*[×÷*/^])/g,
    (_m, rootExpr: string, coeff: string) => `${toArabicDigits(coeff)} ${rootExpr}`
  );
  text = text.replace(
    /(جذر(?:\[[^\]]+\])?\{[^{}]+\})\s+([٠-٩0-9]+(?:[.,٫][٠-٩0-9]+)?)(?![\w\u0600-\u06FF^{]|\s*[×÷*/^])/g,
    (_m, rootExpr: string, coeff: string) => `${toArabicDigits(coeff)} ${rootExpr}`
  );
  // Ensure leading coefficient before root uses Arabic digits and spacing (e.g. "2√2" or "2 جذر 2" -> "٢ جذر{٢}")
  text = text.replace(
    /([٠-٩0-9]+)\s*(جذر(?:\[[^\]]+\])?\{[^{}]+\})/g,
    (_m, coeff: string, rootExpr: string) => `${toArabicDigits(coeff)} ${rootExpr}`
  );

  return text;
}

function readBalancedBraces(src: string, startIdx: number): { content: string; nextIdx: number } | null {
  if (src[startIdx] !== '{') return null;
  let depth = 0;
  for (let i = startIdx; i < src.length; i++) {
    if (src[i] === '{') depth++;
    else if (src[i] === '}') {
      depth--;
      if (depth === 0) {
        return {
          content: src.slice(startIdx + 1, i),
          nextIdx: i + 1,
        };
      }
    }
  }
  return null;
}

export function parseArabicMath(rawInput: string): MathNode[] {
  const src = normalizeArabicMathMarkup(rawInput);
  const nodes: MathNode[] = [];
  let textBuffer = '';
  let i = 0;

  const flushText = () => {
    if (textBuffer.length > 0) {
      nodes.push({ type: 'text', value: textBuffer });
      textBuffer = '';
    }
  };

  while (i < src.length) {
    // Match exponent: ^{...}
    if (src.startsWith('^{', i)) {
      const balanced = readBalancedBraces(src, i + 1);
      if (balanced) {
        flushText();
        nodes.push({
          type: 'sup',
          content: parseArabicMath(balanced.content),
        });
        i = balanced.nextIdx;
        continue;
      }
    }

    // Match root: جذر[index]{radicand} or جذر{radicand}
    if (src.startsWith('جذر', i)) {
      let cursor = i + 3;
      let indexContent: string | undefined;

      if (src[cursor] === '[') {
        const closeBracket = src.indexOf(']', cursor + 1);
        if (closeBracket !== -1) {
          indexContent = src.slice(cursor + 1, closeBracket);
          cursor = closeBracket + 1;
        }
      }

      const radicandBlock = readBalancedBraces(src, cursor);
      if (radicandBlock) {
        flushText();
        nodes.push({
          type: 'root',
          index: indexContent ? parseArabicMath(toArabicDigits(indexContent)) : undefined,
          radicand: parseArabicMath(radicandBlock.content),
        });
        i = radicandBlock.nextIdx;
        continue;
      }
    }

    // Match fraction: كسر{num}{den}
    if (src.startsWith('كسر', i)) {
      const numBlock = readBalancedBraces(src, i + 3);
      if (numBlock) {
        const denBlock = readBalancedBraces(src, numBlock.nextIdx);
        if (denBlock) {
          flushText();
          nodes.push({
            type: 'frac',
            numerator: parseArabicMath(numBlock.content),
            denominator: parseArabicMath(denBlock.content),
          });
          i = denBlock.nextIdx;
          continue;
        }
      }
    }

    textBuffer += src[i];
    i++;
  }

  flushText();
  return nodes;
}

export function hasStructuredArabicMath(input: string): boolean {
  const normalized = normalizeArabicMathMarkup(input);
  return (
    normalized.includes('^{') ||
    normalized.includes('جذر{') ||
    normalized.includes('جذر[') ||
    normalized.includes('كسر{')
  );
}

/**
 * Converts structured Arabic math markup into clean plain Arabic text
 * suitable for Google Forms fields (guaranteed no English superscripts ² ³ ⁿ).
 */
export function formatArabicMathForPlainText(input: string): string {
  const nodes = parseArabicMath(input);
  return renderNodesToPlainArabic(nodes);
}

function renderNodesToPlainArabic(nodes: MathNode[]): string {
  return nodes
    .map((node) => {
      switch (node.type) {
        case 'text':
          return node.value;
        case 'sup': {
          const expText = arabicizeExponentBody(renderNodesToPlainArabic(node.content));
          return `^(${expText})`;
        }
        case 'root': {
          const radText = renderNodesToPlainArabic(node.radicand);
          if (node.index && node.index.length > 0) {
            const idxText = toArabicDigits(renderNodesToPlainArabic(node.index));
            return `الجذر(${idxText})(${radText})`;
          }
          return `جذر(${radText})`;
        }
        case 'frac': {
          const numText = renderNodesToPlainArabic(node.numerator);
          const denText = renderNodesToPlainArabic(node.denominator);
          return `(${numText} / ${denText})`;
        }
      }
    })
    .join('');
}

export interface RenderMathPngOptions {
  minWidth?: number;
  maxWidth?: number;
  fontSize?: number;
  paddingX?: number;
  paddingY?: number;
  showBorder?: boolean;
}

/**
 * Renders structured Arabic math onto a crisp high-DPI PNG Data URL
 * with true Arabic exponents, RTL right-to-left roots, and vertical stacked fractions.
 */
export function renderArabicMathToPngDataUrl(
  text: string,
  options: RenderMathPngOptions = {}
): string {
  const nodes = parseArabicMath(text);
  const canvas = document.createElement('canvas');
  canvas.dir = 'rtl';
  const maybeCtx = canvas.getContext('2d');
  if (!maybeCtx) return '';
  const ctx: CanvasRenderingContext2D = maybeCtx;
  if ('direction' in ctx) {
    ctx.direction = 'rtl';
  }

  const scale = 2;
  const paddingX = options.paddingX ?? 12;
  const paddingY = options.paddingY ?? 10;
  const maxWidth = options.maxWidth ?? 620;
  const minWidth = options.minWidth ?? 0;
  const baseFontSize = options.fontSize ?? 24;
  const showBorder = options.showBorder ?? false;
  const baseFont = `600 ${baseFontSize}px "Cairo", "IBM Plex Sans Arabic", Arial, sans-serif`;

  interface MeasuredPiece {
    width: number;
    ascent: number;
    descent: number;
    draw: (ctx: CanvasRenderingContext2D, rightX: number, baselineY: number) => void;
  }

  function measureNodes(nodeList: MathNode[], fontSize: number): MeasuredPiece[] {
    const pieces: MeasuredPiece[] = [];
    const font = `600 ${fontSize}px "Cairo", "IBM Plex Sans Arabic", Arial, sans-serif`;

    for (const node of nodeList) {
      if (node.type === 'text') {
        // Split by spaces/newlines so long question text wraps cleanly in RTL
        const lines = node.value.split('\n');
        lines.forEach((line, lineIdx) => {
          if (lineIdx > 0) {
            pieces.push({
              width: -1, // newline sentinel
              ascent: fontSize,
              descent: fontSize * 0.4,
              draw: () => {},
            });
          }
          const tokens = line.split(/(\s+)/).filter((t) => t.length > 0);
          for (const tok of tokens) {
            ctx.font = font;
            const w = ctx.measureText(tok).width;
            pieces.push({
              width: w,
              ascent: fontSize * 0.85,
              descent: fontSize * 0.35,
              draw: (c, rightX, baselineY) => {
                c.font = font;
                c.fillStyle = '#0F172A';
                c.textAlign = 'right';
                c.textBaseline = 'alphabetic';
                c.fillText(tok, rightX, baselineY);
              },
            });
          }
        });
      } else if (node.type === 'sup') {
        const expFontSize = Math.max(13, Math.round(fontSize * 0.68));
        const innerPieces = measureNodes(node.content, expFontSize);
        const totalW = innerPieces.reduce((sum, p) => sum + Math.max(0, p.width), 0) + 4;
        const expAscent = fontSize * 1.15;
        pieces.push({
          width: totalW,
          ascent: expAscent,
          descent: fontSize * 0.25,
          draw: (c, rightX, baselineY) => {
            let cursorRight = rightX - 2;
            const expBaseline = baselineY - fontSize * 0.44;
            for (const p of innerPieces) {
              if (p.width > 0) {
                p.draw(c, cursorRight, expBaseline);
                cursorRight -= p.width;
              }
            }
          },
        });
      } else if (node.type === 'frac') {
        const subFontSize = Math.max(15, Math.round(fontSize * 0.82));
        const numPieces = measureNodes(node.numerator, subFontSize);
        const denPieces = measureNodes(node.denominator, subFontSize);
        const numW = numPieces.reduce((s, p) => s + Math.max(0, p.width), 0);
        const denW = denPieces.reduce((s, p) => s + Math.max(0, p.width), 0);
        const numAscent = Math.max(...numPieces.map((p) => p.ascent), subFontSize * 0.8);
        const numDescent = Math.max(...numPieces.map((p) => p.descent), subFontSize * 0.3);
        const denAscent = Math.max(...denPieces.map((p) => p.ascent), subFontSize * 0.8);
        const denDescent = Math.max(...denPieces.map((p) => p.descent), subFontSize * 0.3);

        const barW = Math.max(numW, denW, 24) + 16;
        const barYOffset = -fontSize * 0.32;
        const totalAscent = Math.abs(barYOffset) + 6 + numAscent + numDescent;
        const totalDescent = Math.max(fontSize * 0.35, denAscent + denDescent + 6 - Math.abs(barYOffset));

        pieces.push({
          width: barW + 10,
          ascent: totalAscent,
          descent: totalDescent,
          draw: (c, rightX, baselineY) => {
            const centerX = rightX - (barW + 10) / 2;
            const barY = baselineY + barYOffset;
            // Fraction bar
            c.strokeStyle = '#0F172A';
            c.lineWidth = 2;
            c.beginPath();
            c.moveTo(centerX - barW / 2, barY);
            c.lineTo(centerX + barW / 2, barY);
            c.stroke();

            // Numerator centered above bar
            let numCursor = centerX + numW / 2;
            const numBaseline = barY - 6 - numDescent;
            for (const p of numPieces) {
              if (p.width > 0) {
                p.draw(c, numCursor, numBaseline);
                numCursor -= p.width;
              }
            }

            // Denominator centered below bar
            let denCursor = centerX + denW / 2;
            const denBaseline = barY + 6 + denAscent;
            for (const p of denPieces) {
              if (p.width > 0) {
                p.draw(c, denCursor, denBaseline);
                denCursor -= p.width;
              }
            }
          },
        });
      } else if (node.type === 'root') {
        const radPieces = measureNodes(node.radicand, fontSize);
        const radW = radPieces.reduce((s, p) => s + Math.max(0, p.width), 0);
        const radAscent = Math.max(...radPieces.map((p) => p.ascent), fontSize * 0.85);
        const radDescent = Math.max(...radPieces.map((p) => p.descent), fontSize * 0.35);
        const hookW = 18;
        const padLeft = 8;
        const padRight = 4;
        const idxPieces = node.index ? measureNodes(node.index, Math.round(fontSize * 0.58)) : [];
        const idxW = idxPieces.reduce((s, p) => s + Math.max(0, p.width), 0);
        const totalW = radW + hookW + padLeft + padRight + (idxW > 0 ? idxW * 0.4 : 0);

        pieces.push({
          width: totalW + 8,
          ascent: radAscent + 10,
          descent: radDescent + 4,
          draw: (c, rightX, baselineY) => {
            const boxRight = rightX - 4;
            const topY = baselineY - radAscent - 5;
            const bottomY = baselineY + radDescent;
            const hookStartX = boxRight;
            const overbarStartX = boxRight - hookW;
            const overbarEndX = overbarStartX - radW - padLeft;

            // Optional Arabic root index on top-right
            if (idxPieces.length > 0) {
              let idxCursor = hookStartX + 2;
              const idxBaseline = topY + Math.round(fontSize * 0.48);
              for (const p of idxPieces) {
                if (p.width > 0) {
                  p.draw(c, idxCursor, idxBaseline);
                  idxCursor -= p.width;
                }
              }
            }

            // Mirrored RTL Arabic radical (hook on RIGHT, overbar going LEFT)
            c.strokeStyle = '#0F172A';
            c.lineWidth = 2.2;
            c.lineJoin = 'round';
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(hookStartX, baselineY - fontSize * 0.12);
            c.lineTo(hookStartX - 4, baselineY - fontSize * 0.25);
            c.lineTo(hookStartX - 9, bottomY);
            c.lineTo(overbarStartX, topY);
            c.lineTo(overbarEndX, topY);
            c.stroke();

            // Radicand under the top bar
            let cursor = overbarStartX - padRight;
            for (const p of radPieces) {
              if (p.width > 0) {
                p.draw(c, cursor, baselineY);
                cursor -= p.width;
              }
            }
          },
        });
      }
    }
    return pieces;
  }

  ctx.font = baseFont;
  const allPieces = measureNodes(nodes, baseFontSize);

  // Wrap into RTL lines
  const lines: MeasuredPiece[][] = [[]];
  let currentLineWidth = 0;
  for (const piece of allPieces) {
    if (piece.width === -1) {
      lines.push([]);
      currentLineWidth = 0;
      continue;
    }
    if (currentLineWidth + piece.width > maxWidth - paddingX * 2 && lines[lines.length - 1].length > 0) {
      lines.push([]);
      currentLineWidth = 0;
    }
    lines[lines.length - 1].push(piece);
    currentLineWidth += piece.width;
  }

  const lineHeights = lines.map((line, idx) => {
    const maxAsc = Math.max(...line.map((p) => p.ascent), baseFontSize * 0.9);
    const maxDesc = Math.max(...line.map((p) => p.descent), baseFontSize * 0.35);
    const interLineGap = idx === lines.length - 1 ? 2 : 10;
    return { maxAsc, maxDesc, total: maxAsc + maxDesc + interLineGap };
  });

  const contentMaxLineW = Math.max(
    ...lines.map((line) => line.reduce((s, p) => s + Math.max(0, p.width), 0)),
    Math.max(0, minWidth - paddingX * 2)
  );
  const canvasWidth = Math.min(maxWidth, Math.ceil(contentMaxLineW + paddingX * 2));
  const canvasHeight = Math.ceil(
    paddingY * 2 + lineHeights.reduce((s, lh) => s + lh.total, 0)
  );

  canvas.width = canvasWidth * scale;
  canvas.height = canvasHeight * scale;
  ctx.scale(scale, scale);
  if ('direction' in ctx) {
    ctx.direction = 'rtl';
  }

  // Clean white card with optional subtle border
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  if (showBorder) {
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(1, 1, canvasWidth - 2, canvasHeight - 2);
  }

  let yCursor = paddingY;
  lines.forEach((line, idx) => {
    const lh = lineHeights[idx];
    const baselineY = yCursor + lh.maxAsc;
    let rightCursor = canvasWidth - paddingX;
    for (const piece of line) {
      if (piece.width > 0) {
        piece.draw(ctx, rightCursor, baselineY);
        rightCursor -= piece.width;
      }
    }
    yCursor += lh.total;
  });

  return canvas.toDataURL('image/png');
}

const CHOICE_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

export function buildChoiceSheetText(choices: string[]): string {
  return choices
    .map((c, idx) => `(${CHOICE_LETTERS[idx] || idx + 1}) ${normalizeArabicMathMarkup(c)}`)
    .join('\n');
}

function isPureMathOrVarsSegment(segment: string): boolean {
  let stripped = segment;
  let prev = '';
  while (stripped !== prev) {
    prev = stripped;
    stripped = stripped
      .replace(/\^\{[^{}]*\}/g, '')
      .replace(/كسر\{[^{}]*\}\{[^{}]*\}/g, '')
      .replace(/جذر(?:\[[^\]]*\])?\{[^{}]*\}/g, '');
  }
  stripped = stripped.trim();
  // True if remaining text contains no multi-letter Arabic prose words (2+ consecutive Arabic letters)
  return !/[\u0621-\u064A]{2,}/.test(stripped);
}

/**
 * Extracts ONLY the compact math clause/expression containing roots, fractions, or exponents
 * without repeating readable question prose or adding titles.
 */
export function extractCompactMathSegment(questionText: string): string {
  const normalized = normalizeArabicMathMarkup(questionText).trim();
  if (!hasStructuredArabicMath(normalized)) return '';

  const rawClauses = normalized
    .split(/[\n،؛؟?|]+|\.{2,}|(?<![0-9٠-٩])\.(?![0-9٠-٩])/u)
    .map((c) => c.trim())
    .filter((c) => hasStructuredArabicMath(c));

  const compactParts: string[] = [];

  for (const rawClause of rawClauses) {
    // Split on ":" to drop labels like "إذا كان:" or "القيمة الأولى:"
    const colonParts = rawClause
      .split(':')
      .map((p) => p.trim())
      .filter((p) => hasStructuredArabicMath(p));

    for (let part of colonParts) {
      // Trim leading Arabic prose words before checking equation sides
      part = part
        .replace(
          /^(?:ف?إذا\s+كان(?:ت)?|إذا\s+علمت\s+أن|ف?إن\s+(?:العدد\s+)?|ف?أوجد\s*(?:قيمة|ناتج|طول|مساحة|محيط)?|احسب\s*(?:قيمة|ناتج)?|ف?ما\s*(?:النسبة\s+المئوية\s+ل(?:لعدد)?|قيمة|نصف|ضعف|ناتج|العدد)?|كم\s*(?:قيمة)?|بسط\s*(?:العبارة)?|حل\s+المعادلة|قارن\s+بين)\s+/u,
          ''
        )
        .replace(
          /^(?:إذا\s+كان(?:ت)?|النسبة\s+المئوية\s+ل(?:لعدد)?|قيمة|نصف\s+العدد|العدد|ناتج)\s+/u,
          ''
        )
        .trim();

      // If equation has multi-letter Arabic prose on one side and math on the other, keep the math side
      if (part.includes('=')) {
        const eqSides = part.split('=').map((s) => s.trim());
        if (eqSides.length === 2) {
          const leftHasMath = hasStructuredArabicMath(eqSides[0]);
          const rightHasMath = hasStructuredArabicMath(eqSides[1]);
          const leftPureMath = isPureMathOrVarsSegment(eqSides[0]);
          const rightPureMath = isPureMathOrVarsSegment(eqSides[1]);

          if (!eqSides[1]) {
            part = eqSides[0];
          } else if (!eqSides[0]) {
            part = eqSides[1];
          } else if (leftHasMath && rightHasMath) {
            part = `${eqSides[0]} = ${eqSides[1]}`;
          } else if (leftHasMath && !leftPureMath && !rightHasMath) {
            part = eqSides[0];
          } else if (rightHasMath && !leftPureMath && !leftHasMath) {
            part = eqSides[1];
          } else if (leftHasMath && !rightPureMath) {
            part = eqSides[0];
          } else if (rightHasMath && !leftPureMath) {
            part = eqSides[1];
          }
        }
      }

      // Trim trailing question tail like "أوجد قيمة س" or "قارن بين" or "فإن ن = ...." after the math expression
      part = part
        .replace(
          /\s+(?:ف?أوجد\s+.*|ف?ما\s+(?:قيمة|ناتج|محيط|مساحة).*|فإن\s+.*|احسب\s+.*|قارن\s+بين.*|من\s+مضاعفات\s+.*)$/u,
          (tail) => (hasStructuredArabicMath(tail) ? tail : '')
        )
        .replace(/^[=؟?:]+|[=؟?:]+$/g, '')
        .trim();

      if (part && hasStructuredArabicMath(part) && !compactParts.includes(part)) {
        compactParts.push(part);
      }
    }
  }

  return compactParts.join('\n').trim();
}

export function renderArabicQuestionAndChoicesPngDataUrl(
  questionText: string,
  choices: string[],
  includeChoices: boolean
): string {
  const parts: string[] = [];
  if (hasStructuredArabicMath(questionText)) {
    const compactQ = extractCompactMathSegment(questionText);
    if (compactQ) {
      parts.push(compactQ);
    }
  }
  if (includeChoices) {
    parts.push(buildChoiceSheetText(choices));
  }
  const combined = parts.join('\n').trim();
  if (!combined) return '';
  return renderArabicMathToPngDataUrl(combined, {
    maxWidth: 620,
    minWidth: 0,
    fontSize: 24,
    paddingX: 12,
    paddingY: 10,
    showBorder: false,
  });
}

export async function combinePngDataUrlsVertically(
  topDataUrl: string,
  bottomDataUrl: string
): Promise<string> {
  const loadImage = (src: string) =>
    new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load image for compositing'));
      img.src = src;
    });

  const [topImg, bottomImg] = await Promise.all([loadImage(topDataUrl), loadImage(bottomDataUrl)]);
  const gap = 16;
  const pad = 16;
  const width = Math.max(topImg.naturalWidth, bottomImg.naturalWidth) + pad * 2;
  const height = topImg.naturalHeight + bottomImg.naturalHeight + gap + pad * 2;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return bottomDataUrl;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  const topX = Math.round((width - topImg.naturalWidth) / 2);
  const bottomX = Math.round((width - bottomImg.naturalWidth) / 2);
  ctx.drawImage(topImg, topX, pad);
  ctx.drawImage(bottomImg, bottomX, pad + topImg.naturalHeight + gap);

  return canvas.toDataURL('image/png');
}
