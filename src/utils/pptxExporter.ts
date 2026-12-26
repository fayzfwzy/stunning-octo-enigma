import JSZip from 'jszip';
import PptxGenJS from 'pptxgenjs';
import type { ExtractedQuestion, QuizSettings } from '../types/quiz';
import {
  formatArabicMathForPlainText,
  hasStructuredArabicMath,
  type MathNode,
  normalizeArabicMathMarkup,
  parseArabicMath,
  toArabicDigits,
} from './arabicMath';

const CHOICE_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];

const NS_A14 = 'http://schemas.microsoft.com/office/drawing/2010/main';
const NS_M = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
const NS_MC = 'http://schemas.openxmlformats.org/markup-compatibility/2006';

type OmmlToken =
  | { type: 'text'; value: string }
  | { type: 'sup'; base: OmmlToken[]; sup: OmmlToken[] }
  | { type: 'root'; index?: OmmlToken[]; radicand: OmmlToken[] }
  | { type: 'frac'; numerator: OmmlToken[]; denominator: OmmlToken[] };

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function unescapeXml(str: string): string {
  return str
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

/**
 * Converts parsed MathNode[] into OmmlToken[] by attaching the preceding base
 * (identifier, number, parenthesized group, fraction, or root) to each `sup` node.
 */
function mathNodesToOmmlTokens(nodes: MathNode[]): OmmlToken[] {
  const out: OmmlToken[] = [];

  for (const node of nodes) {
    if (node.type === 'text') {
      out.push({ type: 'text', value: node.value });
    } else if (node.type === 'frac') {
      out.push({
        type: 'frac',
        numerator: mathNodesToOmmlTokens(node.numerator),
        denominator: mathNodesToOmmlTokens(node.denominator),
      });
    } else if (node.type === 'root') {
      out.push({
        type: 'root',
        index: node.index ? mathNodesToOmmlTokens(node.index) : undefined,
        radicand: mathNodesToOmmlTokens(node.radicand),
      });
    } else if (node.type === 'sup') {
      const supTokens = mathNodesToOmmlTokens(node.content);
      let baseTokens: OmmlToken[] = [];

      const prev = out[out.length - 1];
      if (prev) {
        if (prev.type === 'text') {
          const val = prev.value;
          // Match trailing parenthesized group (...), digits, or Arabic/Latin math identifier
          const match = val.match(
            /^(.*?)(\([^()]+\)|[٠-٩0-9]+(?:[.,٫][٠-٩0-9]+)?|[\u0621-\u064Aa-zA-Z])$/u
          );
          if (match) {
            const prefix = match[1];
            const baseStr = match[2];
            if (prefix) {
              prev.value = prefix;
            } else {
              out.pop();
            }
            baseTokens = [{ type: 'text', value: baseStr }];
          } else if (val.trimEnd().endsWith(')')) {
            // Walk backward across tokens to find the matching '(' for multi-token bases like (كسر{٧}{٩})^{-٣} or (جذر{٩})^{٢}
            const trimmedVal = val.trimEnd();
            let depth = 0;
            let foundIdx = -1;
            let foundCharPos = -1;

            for (let k = out.length - 1; k >= 0; k--) {
              const tok = out[k];
              if (tok.type === 'text') {
                const str = k === out.length - 1 ? trimmedVal : tok.value;
                for (let c = str.length - 1; c >= 0; c--) {
                  if (str[c] === ')') depth++;
                  else if (str[c] === '(') {
                    depth--;
                    if (depth === 0) {
                      foundIdx = k;
                      foundCharPos = c;
                      break;
                    }
                  }
                }
                if (foundIdx !== -1) break;
              }
            }

            if (foundIdx !== -1) {
              const lastIdx = out.length - 1;
              const startTok = out[foundIdx] as { type: 'text'; value: string };
              const beforeParen = startTok.value.slice(0, foundCharPos);
              const fromParen = (foundIdx === lastIdx ? trimmedVal : startTok.value).slice(foundCharPos);
              const tailTokens = foundIdx === lastIdx ? [] : out.slice(foundIdx + 1, lastIdx);

              if (beforeParen) {
                startTok.value = beforeParen;
                out.splice(foundIdx + 1);
              } else {
                out.splice(foundIdx);
              }

              baseTokens =
                foundIdx === lastIdx
                  ? [{ type: 'text', value: fromParen }]
                  : [
                      { type: 'text', value: fromParen },
                      ...tailTokens,
                      { type: 'text', value: trimmedVal },
                    ];
            }
          }
        } else {
          baseTokens = [out.pop()!];
        }
      }

      if (baseTokens.length === 0) {
        baseTokens = [{ type: 'text', value: ' ' }];
      }

      out.push({
        type: 'sup',
        base: baseTokens,
        sup: supTokens,
      });
    }
  }

  return out;
}

function buildMathRPr(sourceRPrXml: string): string {
  // Keep sz, b, i, and solidFill from source <a:rPr>, and ensure Arabic math font & lang
  const szMatch = sourceRPrXml.match(/\bsz="(\d+)"/);
  const bMatch = sourceRPrXml.match(/\bb="([01])"/);
  const iMatch = sourceRPrXml.match(/\bi="([01])"/);
  const fillMatch = sourceRPrXml.match(/<a:solidFill>[\s\S]*?<\/a:solidFill>/);

  const attrs = [
    'lang="ar-SA"',
    szMatch ? `sz="${szMatch[1]}"` : 'sz="1800"',
    bMatch ? `b="${bMatch[1]}"` : '',
    iMatch ? `i="${iMatch[1]}"` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const inner = [
    fillMatch ? fillMatch[0] : '',
    '<a:latin typeface="Cambria Math"/>',
    '<a:cs typeface="Cambria Math"/>',
  ]
    .filter(Boolean)
    .join('');

  return `<a:rPr ${attrs}>${inner}</a:rPr>`;
}

function ommlTokensToXml(tokens: OmmlToken[], mathRPrXml: string): string {
  return tokens
    .map((tok) => {
      switch (tok.type) {
        case 'text':
          if (!tok.value) return '';
          return `<m:r><m:rPr><m:sty m:val="p"/></m:rPr>${mathRPrXml}<m:t xml:space="preserve">${escapeXml(tok.value)}</m:t></m:r>`;
        case 'frac':
          return `<m:f><m:fPr><m:type m:val="bar"/><m:ctrlPr>${mathRPrXml}</m:ctrlPr></m:fPr><m:num>${ommlTokensToXml(tok.numerator, mathRPrXml)}</m:num><m:den>${ommlTokensToXml(tok.denominator, mathRPrXml)}</m:den></m:f>`;
        case 'root': {
          const hasIndex = Boolean(tok.index && tok.index.length > 0);
          return `<m:rad><m:radPr><m:degHide m:val="${hasIndex ? '0' : '1'}"/><m:ctrlPr>${mathRPrXml}</m:ctrlPr></m:radPr>${hasIndex && tok.index ? `<m:deg>${ommlTokensToXml(tok.index, mathRPrXml)}</m:deg>` : '<m:deg/>'}<m:e>${ommlTokensToXml(tok.radicand, mathRPrXml)}</m:e></m:rad>`;
        }
        case 'sup':
          return `<m:sSup><m:sSupPr><m:ctrlPr>${mathRPrXml}</m:ctrlPr></m:sSupPr><m:e>${ommlTokensToXml(tok.base, mathRPrXml)}</m:e><m:sup>${ommlTokensToXml(tok.sup, mathRPrXml)}</m:sup></m:sSup>`;
      }
    })
    .join('');
}

function ommlTokensToPlainFallback(tokens: OmmlToken[]): string {
  return tokens
    .map((tok) => {
      switch (tok.type) {
        case 'text':
          return tok.value;
        case 'frac':
          return `(${ommlTokensToPlainFallback(tok.numerator)} / ${ommlTokensToPlainFallback(tok.denominator)})`;
        case 'root':
          return tok.index && tok.index.length > 0
            ? `الجذر(${ommlTokensToPlainFallback(tok.index)})(${ommlTokensToPlainFallback(tok.radicand)})`
            : `جذر(${ommlTokensToPlainFallback(tok.radicand)})`;
        case 'sup':
          return `${ommlTokensToPlainFallback(tok.base)}^(${ommlTokensToPlainFallback(tok.sup)})`;
      }
    })
    .join('');
}

function isMathOnlyTextChunk(val: string): boolean {
  // True when text contains no multi-letter Arabic prose words (keeps math vars س ص ن and operators together in one OMML equation)
  const trimmed = val.trim();
  if (!trimmed) return true;
  return !/[\u0621-\u064A]{2,}/.test(trimmed);
}

type ParagraphSegment =
  | { kind: 'prose'; text: string }
  | { kind: 'math'; tokens: OmmlToken[] };

function groupOmmlTokensIntoParagraphSegments(tokens: OmmlToken[]): ParagraphSegment[] {
  const segments: ParagraphSegment[] = [];

  let i = 0;
  while (i < tokens.length) {
    const tok = tokens[i];
    if (tok.type === 'text' && !isMathOnlyTextChunk(tok.value)) {
      // Split prose text if trailing part is a short math-operator/numeric bridge right before a math token
      const nextTok = tokens[i + 1];
      if (nextTok && nextTok.type !== 'text') {
        const splitMatch = tok.value.match(
          /^(.*[\u0621-\u064A]{2,}[^\d٠-٩+\-×÷*/=<>()]*\s+)([٠-٩0-9+\-×÷*/=<>()سصن\s]+)$/u
        );
        if (splitMatch) {
          segments.push({ kind: 'prose', text: splitMatch[1] });
          const mathTokens: OmmlToken[] = [{ type: 'text', value: splitMatch[2] }];
          i++;
          while (i < tokens.length) {
            const t = tokens[i];
            if (t.type !== 'text' || isMathOnlyTextChunk(t.value)) {
              mathTokens.push(t);
              i++;
            } else {
              break;
            }
          }
          // Trim trailing pure whitespace from mathTokens back to prose if needed
          const last = mathTokens[mathTokens.length - 1];
          let trailingSpace = '';
          if (last && last.type === 'text' && /\s+$/.test(last.value)) {
            const ws = last.value.match(/(\s+)$/);
            if (ws) {
              trailingSpace = ws[1];
              last.value = last.value.slice(0, -trailingSpace.length);
              if (!last.value) mathTokens.pop();
            }
          }
          segments.push({ kind: 'math', tokens: mathTokens });
          if (trailingSpace) {
            segments.push({ kind: 'prose', text: trailingSpace });
          }
          continue;
        }
      }
      segments.push({ kind: 'prose', text: tok.value });
      i++;
      continue;
    }

    // Collect contiguous math core + math-only text
    const mathTokens: OmmlToken[] = [];
    while (i < tokens.length) {
      const t = tokens[i];
      if (t.type !== 'text' || isMathOnlyTextChunk(t.value)) {
        mathTokens.push(t);
        i++;
      } else {
        // Also pull leading math-only prefix of prose text (e.g. " = ١٠، فما...") into equation
        const leadMatch = t.value.match(/^([٠-٩0-9+\-×÷*/=<>≤≥≠≈٪.,٫()سصن\s]+)(.*)$/u);
        if (leadMatch && leadMatch[1].trim().length > 0 && /[\u0621-\u064A]{2,}/.test(leadMatch[2])) {
          mathTokens.push({ type: 'text', value: leadMatch[1] });
          tokens[i] = { type: 'text', value: leadMatch[2] };
        }
        break;
      }
    }

    // If collected mathTokens are ONLY plain text (no frac/root/sup), keep as regular text run
    const hasCoreMath = mathTokens.some((t) => t.type !== 'text');
    if (!hasCoreMath) {
      const plain = mathTokens.map((t) => (t.type === 'text' ? t.value : '')).join('');
      if (plain) segments.push({ kind: 'prose', text: plain });
      continue;
    }

    // Trim leading/trailing pure whitespace out of math block for clean visual spacing
    const first = mathTokens[0];
    if (first && first.type === 'text' && /^\s+/.test(first.value)) {
      const ws = first.value.match(/^(\s+)/);
      if (ws) {
        segments.push({ kind: 'prose', text: ws[1] });
        first.value = first.value.slice(ws[1].length);
        if (!first.value) mathTokens.shift();
      }
    }

    let trailingSpace = '';
    const last = mathTokens[mathTokens.length - 1];
    if (last && last.type === 'text' && /\s+$/.test(last.value)) {
      const ws = last.value.match(/(\s+)$/);
      if (ws) {
        trailingSpace = ws[1];
        last.value = last.value.slice(0, -trailingSpace.length);
        if (!last.value) mathTokens.pop();
      }
    }

    segments.push({ kind: 'math', tokens: mathTokens });
    if (trailingSpace) {
      segments.push({ kind: 'prose', text: trailingSpace });
    }
  }

  return segments;
}

function buildOmmlParagraphContent(fullText: string, sourceRPrXml: string): string {
  const nodes = parseArabicMath(fullText);
  const ommlTokens = mathNodesToOmmlTokens(nodes);
  const segments = groupOmmlTokensIntoParagraphSegments(ommlTokens);
  const mathRPrXml = buildMathRPr(sourceRPrXml);
  const cleanRunRPr = sourceRPrXml || '<a:rPr lang="ar-SA" sz="1800" dirty="0"/>';

  return segments
    .map((seg) => {
      if (seg.kind === 'prose') {
        if (!seg.text) return '';
        return `<a:r>${cleanRunRPr}<a:t xml:space="preserve">${escapeXml(seg.text)}</a:t></a:r>`;
      }
      const oMathInner = ommlTokensToXml(seg.tokens, mathRPrXml);
      const fallbackText = ommlTokensToPlainFallback(seg.tokens);
      return `<mc:AlternateContent><mc:Choice Requires="a14"><a14:m><m:oMath>${oMathInner}</m:oMath></a14:m></mc:Choice><mc:Fallback><a:r>${cleanRunRPr}<a:t xml:space="preserve">${escapeXml(fallbackText)}</a:t></a:r></mc:Fallback></mc:AlternateContent>`;
    })
    .join('');
}

/**
 * Post-processes a PowerPoint slide XML string to upgrade structured Arabic math
 * (`^{...}`, `جذر{...}`, `كسر{...}{...}`) into native editable PowerPoint OMML equations (<a14:m><m:oMath>).
 */
export function injectOmmlEquationsIntoSlideXml(slideXml: string): string {
  let xml = slideXml;

  // Ensure required OMML / Markup Compatibility namespaces exist on <p:sld>
  xml = xml.replace(/<p:sld\b([^>]*)>/, (full, attrs: string) => {
    let nextAttrs = attrs;
    if (!nextAttrs.includes('xmlns:a14=')) {
      nextAttrs += ` xmlns:a14="${NS_A14}"`;
    }
    if (!nextAttrs.includes('xmlns:m=')) {
      nextAttrs += ` xmlns:m="${NS_M}"`;
    }
    if (!nextAttrs.includes('xmlns:mc=')) {
      nextAttrs += ` xmlns:mc="${NS_MC}"`;
    }
    return `<p:sld${nextAttrs}>`;
  });

  // Transform every <a:p>...</a:p> whose text contains structured Arabic math
  xml = xml.replace(/<a:p\b([^>]*)>([\s\S]*?)<\/a:p>/g, (fullPara, pAttrs: string, pInner: string) => {
    const tMatches = [...pInner.matchAll(/<a:t(?:\s+[^>]*)?>([\s\S]*?)<\/a:t>/g)];
    if (tMatches.length === 0) return fullPara;

    const rawText = tMatches.map((m) => unescapeXml(m[1])).join('');
    if (!hasStructuredArabicMath(rawText)) {
      return fullPara;
    }

    const pPrMatch = pInner.match(/<a:pPr\b[^>]*\/>|<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/);
    let pPrXml = pPrMatch ? pPrMatch[0] : '<a:pPr algn="r" rtl="1"/>';
    if (!pPrXml.includes('rtl=')) {
      pPrXml = pPrXml.replace(/^<a:pPr\b/, '<a:pPr rtl="1"');
    }

    const rPrMatch = pInner.match(/<a:rPr\b[^>]*\/>|<a:rPr\b[^>]*>[\s\S]*?<\/a:rPr>/);
    const sourceRPrXml = rPrMatch ? rPrMatch[0] : '<a:rPr lang="ar-SA" sz="1800" dirty="0"/>';

    const endParaMatch = pInner.match(/<a:endParaRPr\b[^>]*\/>|<a:endParaRPr\b[^>]*>[\s\S]*?<\/a:endParaRPr>/);
    const endParaXml = endParaMatch ? endParaMatch[0] : '';

    const newInner = buildOmmlParagraphContent(rawText, sourceRPrXml);
    return `<a:p${pAttrs}>${pPrXml}${newInner}${endParaXml}</a:p>`;
  });

  return xml;
}

function sanitizeFileName(name: string): string {
  const cleaned = name.replace(/[\\/:*?"<>|]+/g, ' ').trim();
  return cleaned || 'اختبار_إلكتروني';
}

function formatArabicTextPreservingMathMarkup(input: string): string {
  // Keep structured math tags intact for OMML injection while Arabicizing standalone digits
  const normalized = normalizeArabicMathMarkup(input);
  return normalized.replace(/[0-9]/g, (d) => toArabicDigits(d));
}

export async function exportQuizToPowerPointBlob(
  questions: ExtractedQuestion[],
  settings: QuizSettings
): Promise<Blob> {
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9';
  pptx.rtlMode = true;
  pptx.author = settings.headerAuthorText || 'إعداد \\ أ-فايز فوزي';
  pptx.title = settings.title || 'اختبار إلكتروني في الرياضيات';

  const quizTitle = toArabicDigits(settings.title.trim() || 'اختبار إلكتروني في الرياضيات');
  const headerAuthor = toArabicDigits(settings.headerAuthorText.trim() || 'إعداد \\ أ-فايز فوزي');

  // Slide 1: Cover Slide
  const cover = pptx.addSlide();
  cover.background = { color: 'F8FAFC' };
  cover.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 10,
    h: 0.32,
    fill: { color: '1E3A8A' },
  });
  cover.addShape(pptx.ShapeType.roundRect, {
    x: 0.75,
    y: 1.05,
    w: 8.5,
    h: 3.65,
    fill: { color: 'FFFFFF' },
    line: { color: 'CBD5E1', pt: 1.2 },
    rectRadius: 0.12,
  });
  cover.addText(quizTitle, {
    x: 1.1,
    y: 1.45,
    w: 7.8,
    h: 1.25,
    align: 'center',
    valign: 'middle',
    fontFace: 'Arial',
    fontSize: 30,
    bold: true,
    color: '0F172A',
    rtlMode: true,
  });
  cover.addText(headerAuthor, {
    x: 1.5,
    y: 2.85,
    w: 7.0,
    h: 0.65,
    align: 'center',
    valign: 'middle',
    fontFace: 'Arial',
    fontSize: 22,
    bold: true,
    color: '1E3A8A',
    rtlMode: true,
  });
  cover.addText(
    `${toArabicDigits(String(questions.length))} سؤال اختيار من متعدد · معادلات قابلة للتعديل (OMML) · الحل والشرح التفصيلي`,
    {
      x: 1.2,
      y: 3.75,
      w: 7.6,
      h: 0.55,
      align: 'center',
      valign: 'middle',
      fontFace: 'Arial',
      fontSize: 14,
      color: '475569',
      rtlMode: true,
    }
  );

  // Slide 2: Mandatory Student Name Slide
  if (settings.requireStudentName) {
    const nameSlide = pptx.addSlide();
    nameSlide.background = { color: 'F8FAFC' };
    nameSlide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.22,
      fill: { color: '1E3A8A' },
    });
    nameSlide.addText(headerAuthor, {
      x: 0.6,
      y: 0.35,
      w: 8.8,
      h: 0.4,
      align: 'right',
      fontFace: 'Arial',
      fontSize: 13,
      bold: true,
      color: '1E3A8A',
      rtlMode: true,
    });
    nameSlide.addShape(pptx.ShapeType.roundRect, {
      x: 1.0,
      y: 1.2,
      w: 8.0,
      h: 3.3,
      fill: { color: 'FFFFFF' },
      line: { color: 'CBD5E1', pt: 1.2 },
      rectRadius: 0.1,
    });
    nameSlide.addText(
      `${toArabicDigits(settings.studentNamePrompt.trim() || 'اسم الطالب')} *`,
      {
        x: 1.4,
        y: 1.55,
        w: 7.2,
        h: 0.65,
        align: 'right',
        fontFace: 'Arial',
        fontSize: 24,
        bold: true,
        color: '0F172A',
        rtlMode: true,
      }
    );
    nameSlide.addText(
      'سؤال إجباري في بداية الاختبار (بدون درجة: ٠ نقاط)\nيرجى كتابة الاسم ثلاثياً قبل البدء في الإجابة عن الأسئلة.',
      {
        x: 1.4,
        y: 2.3,
        w: 7.2,
        h: 0.85,
        align: 'right',
        fontFace: 'Arial',
        fontSize: 15,
        color: '475569',
        rtlMode: true,
      }
    );
    nameSlide.addShape(pptx.ShapeType.roundRect, {
      x: 1.5,
      y: 3.35,
      w: 7.0,
      h: 0.65,
      fill: { color: 'F8FAFC' },
      line: { color: '94A3B8', pt: 1, dashType: 'dash' },
      rectRadius: 0.06,
    });
  }

  // Slides for each Question + Solution
  const totalAr = toArabicDigits(String(questions.length));

  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    const qNumAr = toArabicDigits(q.questionNumber || String(i + 1));
    const ptsAr = toArabicDigits(String(Math.max(1, Math.round(q.points || settings.defaultPoints || 1))));
    const choices = q.choices.length >= 2 ? q.choices : ['أ', 'ب', 'ج', 'د'];
    const safeCorrectIdx =
      q.correctChoiceIndex >= 0 && q.correctChoiceIndex < choices.length
        ? q.correctChoiceIndex
        : 0;
    const hasImg = Boolean(q.hasFigure && q.figureDataUrl);

    // A) Question Slide (with diagram below question before choices)
    const qSlide = pptx.addSlide();
    qSlide.background = { color: 'F8FAFC' };
    qSlide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.2,
      fill: { color: '1E3A8A' },
    });

    qSlide.addText(
      `السؤال ${qNumAr} من ${totalAr}  |  ${ptsAr} درجة`,
      {
        x: 5.2,
        y: 0.3,
        w: 4.25,
        h: 0.36,
        align: 'right',
        fontFace: 'Arial',
        fontSize: 12,
        bold: true,
        color: '1E3A8A',
        rtlMode: true,
      }
    );
    qSlide.addText(headerAuthor, {
      x: 0.55,
      y: 0.3,
      w: 4.25,
      h: 0.36,
      align: 'left',
      fontFace: 'Arial',
      fontSize: 11,
      color: '64748B',
      rtlMode: true,
    });

    const qText = formatArabicTextPreservingMathMarkup(
      `س${qNumAr}) ${q.questionText}`
    );
    qSlide.addText(qText, {
      x: 0.55,
      y: 0.74,
      w: 8.9,
      h: hasImg ? 1.1 : 1.75,
      align: 'right',
      valign: 'top',
      fontFace: 'Arial',
      fontSize: hasImg ? 18 : 21,
      bold: true,
      color: '0F172A',
      rtlMode: true,
    });

    if (hasImg && q.figureDataUrl) {
      qSlide.addShape(pptx.ShapeType.roundRect, {
        x: 2.35,
        y: 1.9,
        w: 5.3,
        h: 1.9,
        fill: { color: 'FFFFFF' },
        line: { color: 'CBD5E1', pt: 0.9 },
        rectRadius: 0.08,
      });
      qSlide.addImage({
        data: q.figureDataUrl,
        x: 2.5,
        y: 1.98,
        w: 5.0,
        h: 1.74,
        sizing: { type: 'contain', w: 5.0, h: 1.74 },
      });
    }

    const choicesTopY = hasImg ? 3.96 : 2.85;
    const rowH = hasImg ? 0.68 : 0.95;
    const rowGap = 0.16;

    choices.slice(0, 4).forEach((choice, cIdx) => {
      const col = cIdx % 2; // 0 = right column in RTL, 1 = left column in RTL
      const row = Math.floor(cIdx / 2);
      const xPos = col === 0 ? 5.12 : 0.55;
      const yPos = choicesTopY + row * (rowH + rowGap);
      const letter = CHOICE_LETTERS[cIdx] || String(cIdx + 1);
      const choiceText = formatArabicTextPreservingMathMarkup(`(${letter})  ${choice}`);

      qSlide.addShape(pptx.ShapeType.roundRect, {
        x: xPos,
        y: yPos,
        w: 4.33,
        h: rowH,
        fill: { color: 'FFFFFF' },
        line: { color: 'CBD5E1', pt: 1 },
        rectRadius: 0.08,
      });
      qSlide.addText(choiceText, {
        x: xPos + 0.15,
        y: yPos + 0.05,
        w: 4.03,
        h: rowH - 0.1,
        align: 'right',
        valign: 'middle',
        fontFace: 'Arial',
        fontSize: 16,
        bold: true,
        color: '0F172A',
        rtlMode: true,
      });
    });

    // B) Solution & Detailed Explanation Slide
    const solSlide = pptx.addSlide();
    solSlide.background = { color: 'F8FAFC' };
    solSlide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 10,
      h: 0.2,
      fill: { color: '047857' },
    });

    solSlide.addText(
      `الحل والشرح التفصيلي — السؤال ${qNumAr}`,
      {
        x: 4.5,
        y: 0.32,
        w: 4.95,
        h: 0.4,
        align: 'right',
        fontFace: 'Arial',
        fontSize: 14,
        bold: true,
        color: '047857',
        rtlMode: true,
      }
    );
    solSlide.addText(headerAuthor, {
      x: 0.55,
      y: 0.32,
      w: 3.8,
      h: 0.4,
      align: 'left',
      fontFace: 'Arial',
      fontSize: 11,
      color: '64748B',
      rtlMode: true,
    });

    const correctLetter = CHOICE_LETTERS[safeCorrectIdx] || String(safeCorrectIdx + 1);
    const correctChoiceMarkup = formatArabicTextPreservingMathMarkup(
      `الإجابة الصحيحة (${correctLetter}): ${choices[safeCorrectIdx]}`
    );

    solSlide.addShape(pptx.ShapeType.roundRect, {
      x: 0.55,
      y: 0.85,
      w: 8.9,
      h: 0.85,
      fill: { color: 'ECFDF5' },
      line: { color: '059669', pt: 1.2 },
      rectRadius: 0.08,
    });
    solSlide.addText(correctChoiceMarkup, {
      x: 0.75,
      y: 0.92,
      w: 8.5,
      h: 0.7,
      align: 'right',
      valign: 'middle',
      fontFace: 'Arial',
      fontSize: 18,
      bold: true,
      color: '065F46',
      rtlMode: true,
    });

    const expMarkup = formatArabicTextPreservingMathMarkup(
      q.detailedExplanation || `الإجابة الصحيحة هي (${correctLetter}) ${formatArabicMathForPlainText(choices[safeCorrectIdx])}.`
    );

    solSlide.addShape(pptx.ShapeType.roundRect, {
      x: 0.55,
      y: 1.88,
      w: 8.9,
      h: 3.35,
      fill: { color: 'FFFFFF' },
      line: { color: 'CBD5E1', pt: 1 },
      rectRadius: 0.08,
    });
    solSlide.addText(expMarkup, {
      x: 0.8,
      y: 2.05,
      w: 8.4,
      h: 3.0,
      align: 'right',
      valign: 'top',
      fontFace: 'Arial',
      fontSize: 15,
      color: '1E293B',
      rtlMode: true,
    });
  }

  // Generate raw PPTX ArrayBuffer via pptxgenjs, then inject genuine OMML equations into every slide
  const rawBuffer = (await pptx.write({ outputType: 'arraybuffer' })) as ArrayBuffer;
  const zip = await JSZip.loadAsync(rawBuffer);

  const slideFiles = Object.keys(zip.files).filter((name) =>
    /^ppt\/slides\/slide\d+\.xml$/.test(name)
  );

  for (const slidePath of slideFiles) {
    const originalXml = await zip.file(slidePath)!.async('string');
    const updatedXml = injectOmmlEquationsIntoSlideXml(originalXml);
    zip.file(slidePath, updatedXml);
  }

  return await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });
}

export async function downloadQuizAsPowerPoint(
  questions: ExtractedQuestion[],
  settings: QuizSettings
): Promise<void> {
  const blob = await exportQuizToPowerPointBlob(questions, settings);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${sanitizeFileName(settings.title)}.pptx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
