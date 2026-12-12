import { jsPDF } from 'jspdf';
import type { BiText, Language, SiteContent } from '../types/portfolio';

// 300 DPI ISO 216 A4 canvas dimensions (210mm x 297mm)
const A4_W = 2480;
const A4_H = 3508;

const PALETTE = {
  paper: '#FDFBF7',
  sidebarBg: '#F4F0E8',
  white: '#FFFFFF',
  navy: '#152238',
  slateDark: '#26344B',
  slateBody: '#445268',
  slateMuted: '#68758A',
  terracotta: '#B4532A',
  terracottaSoft: '#F3E5DC',
  rule: '#D8D1C4',
  ruleLight: '#E7E1D6',
  cardBorder: '#DFD8CC',
};

function pick(bi: BiText | undefined, lang: Language): string {
  if (!bi) return '';
  return lang === 'bn' ? bi.bn || bi.en : bi.en || bi.bn;
}

function getDisplayFont(weight: 600 | 700 = 700, italic = false): string {
  return `${italic ? 'italic ' : ''}${weight} `;
}

function setFont(
  ctx: CanvasRenderingContext2D,
  lang: Language,
  kind: 'display' | 'body',
  sizePx: number,
  weight: 400 | 500 | 600 | 700 = 400,
  italic = false
) {
  if (kind === 'display') {
    const fam =
      lang === 'bn'
        ? '"Noto Serif Bengali", "Playfair Display", Georgia, serif'
        : '"Playfair Display", "Noto Serif Bengali", Georgia, serif';
    ctx.font = `${getDisplayFont(weight === 700 ? 700 : 600, italic)}${sizePx}px ${fam}`;
  } else {
    const fam =
      lang === 'bn'
        ? '"Hind Siliguri", "Inter", system-ui, sans-serif'
        : '"Inter", "Hind Siliguri", system-ui, sans-serif';
    ctx.font = `${italic ? 'italic ' : ''}${weight} ${sizePx}px ${fam}`;
  }
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const words = clean.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      if (ctx.measureText(word).width <= maxWidth) {
        current = word;
      } else {
        // Fallback character split for extra-long URLs/tokens
        let chunk = '';
        for (const ch of word) {
          if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
            lines.push(chunk);
            chunk = ch;
          } else {
            chunk += ch;
          }
        }
        current = chunk;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawSectionHeader(
  ctx: CanvasRenderingContext2D,
  lang: Language,
  indexText: string,
  title: string,
  x: number,
  y: number,
  maxX: number
): number {
  setFont(ctx, 'en', 'body', 24, 700);
  ctx.fillStyle = PALETTE.terracotta;
  ctx.fillText(indexText, x, y);

  const indexW = ctx.measureText(indexText).width;
  setFont(ctx, lang, 'body', 27, 700);
  ctx.fillStyle = PALETTE.navy;
  const titleX = x + indexW + 18;
  ctx.fillText(title, titleX, y);

  const titleW = ctx.measureText(title).width;
  const lineStart = titleX + titleW + 22;
  if (lineStart < maxX - 30) {
    ctx.strokeStyle = PALETTE.rule;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lineStart, y - 9);
    ctx.lineTo(maxX, y - 9);
    ctx.stroke();
  }
  return y + 48;
}

function drawSidebarHeader(
  ctx: CanvasRenderingContext2D,
  lang: Language,
  title: string,
  x: number,
  y: number,
  width: number
): number {
  setFont(ctx, lang, 'body', 24, 700);
  ctx.fillStyle = PALETTE.navy;
  ctx.fillText(title, x, y);

  ctx.strokeStyle = PALETTE.terracotta;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(x, y + 16);
  ctx.lineTo(x + 76, y + 16);
  ctx.stroke();

  ctx.strokeStyle = PALETTE.rule;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(x + 76, y + 16);
  ctx.lineTo(x + width, y + 16);
  ctx.stroke();

  return y + 54;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    if (src.startsWith('http://') || src.startsWith('https://')) {
      img.crossOrigin = 'anonymous';
    }
    const timeout = window.setTimeout(() => resolve(null), 5000);
    img.onload = () => {
      window.clearTimeout(timeout);
      resolve(img);
    };
    img.onerror = () => {
      window.clearTimeout(timeout);
      resolve(null);
    };
    img.src = src;
  });
}

function drawMonochromeContactGlyph(
  ctx: CanvasRenderingContext2D,
  kind: 'phone' | 'campus' | 'home' | 'mail',
  cx: number,
  cy: number
) {
  ctx.save();
  ctx.strokeStyle = PALETTE.terracotta;
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (kind === 'phone') {
    drawRoundedRectPath(ctx, cx - 8, cy - 12, 16, 24, 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 2, cy + 7);
    ctx.lineTo(cx + 2, cy + 7);
    ctx.stroke();
  } else if (kind === 'campus') {
    ctx.beginPath();
    ctx.moveTo(cx - 13, cy - 2);
    ctx.lineTo(cx, cy - 10);
    ctx.lineTo(cx + 13, cy - 2);
    ctx.lineTo(cx, cy + 6);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy + 2);
    ctx.lineTo(cx - 8, cy + 10);
    ctx.quadraticCurveTo(cx, cy + 14, cx + 8, cy + 10);
    ctx.lineTo(cx + 8, cy + 2);
    ctx.stroke();
  } else if (kind === 'home') {
    ctx.beginPath();
    ctx.arc(cx, cy - 3, 9, Math.PI, 0);
    ctx.lineTo(cx, cy + 12);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy - 3, 3, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    drawRoundedRectPath(ctx, cx - 12, cy - 8, 24, 17, 2.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 11, cy - 7);
    ctx.lineTo(cx, cy + 2);
    ctx.lineTo(cx + 11, cy - 7);
    ctx.stroke();
  }
  ctx.restore();
}

function formatSocialDisplay(url: string): string {
  if (!url) return '';
  if (url.startsWith('tel:')) return url.replace('tel:', '');
  if (url.startsWith('mailto:')) return url.replace('mailto:', '');
  return url
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\/$/, '');
}

export async function generateAndDownloadCvPdf(params: {
  content: SiteContent;
  lang: Language;
  getMediaUrl: (photoId?: string) => string | undefined;
}): Promise<void> {
  const { content, lang, getMediaUrl } = params;

  // Wait until web fonts (Playfair Display, Inter, Noto Serif Bengali, Hind Siliguri) settle
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // continue with available fonts
    }
  }

  const portraitSrc =
    getMediaUrl(content.about.photoId) ||
    getMediaUrl(content.hero.photoId) ||
    content.about.defaultPhotoUrl ||
    content.hero.defaultPhotoUrl ||
    '/assets/aistudio/file_000000007c80820c8b9f1a4d5ef20bbe_e0630767.png';

  const portraitImg = await loadImage(portraitSrc);

  const canvas = document.createElement('canvas');
  canvas.width = A4_W;
  canvas.height = A4_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // 1. Base fine paper + architectural double top bar
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(0, 0, A4_W, A4_H);

  ctx.fillStyle = PALETTE.navy;
  ctx.fillRect(0, 0, A4_W, 18);

  const marginL = 136;
  const marginR = 2344;
  const sidebarX = 1546;
  const mainMaxX = 1476;
  const mainW = mainMaxX - marginL;
  const sidePadL = 62;
  const sideX = sidebarX + sidePadL;
  const sideW = marginR - sideX;

  ctx.fillStyle = PALETTE.terracotta;
  ctx.fillRect(marginL, 28, marginR - marginL, 3.5);

  // 2. MASTHEAD
  const kickerText =
    lang === 'bn'
      ? 'জীবনবৃত্তান্ত  ·  CURRICULUM VITAE'
      : 'CURRICULUM VITAE  ·  ACADEMIC & TEACHING DOSSIER';
  setFont(ctx, lang, 'body', 23, 700);
  ctx.fillStyle = PALETTE.terracotta;
  ctx.fillText(kickerText, marginL, 118);

  const fullName = pick(content.hero.name, lang) || 'Gupykanta Nandi Niloy';
  const nameMaxW = 1710;
  let nameSize = lang === 'bn' ? 80 : 84;
  setFont(ctx, lang, 'display', nameSize, 700);
  while (ctx.measureText(fullName).width > nameMaxW && nameSize > 56) {
    nameSize -= 4;
    setFont(ctx, lang, 'display', nameSize, 700);
  }
  ctx.fillStyle = PALETTE.navy;
  ctx.fillText(fullName, marginL, 208);

  const roleLine =
    pick(content.about.identity, lang) ||
    (lang === 'bn'
      ? 'ডিভিএম ১ম বর্ষের শিক্ষার্থী (সেশন ২০২৫-২৬) · গাজীপুর কৃষি বিশ্ববিদ্যালয়'
      : 'DVM 1st-Year Undergraduate (Session 2025-26) · Gazipur Agricultural University');
  setFont(ctx, lang, 'body', 31, 600);
  ctx.fillStyle = PALETTE.slateDark;
  ctx.fillText(roleLine, marginL, 266, 1700);

  // Subtle heritage short bar
  ctx.fillStyle = PALETTE.terracotta;
  ctx.fillRect(marginL, 294, 150, 4);

  const summaryText = pick(content.hero.bio, lang) || pick(content.about.bio, lang);
  setFont(ctx, lang, 'body', 26, 400);
  ctx.fillStyle = PALETTE.slateBody;
  const summaryLines = wrapLines(ctx, summaryText, 1700).slice(0, 4);
  summaryLines.forEach((line, idx) => {
    ctx.fillText(line, marginL, 352 + idx * 41);
  });

  // Top-Right Gallery Mat Portrait Frame
  const frameX = 1922;
  const frameY = 76;
  const frameW = 422;
  const frameH = 468;

  ctx.fillStyle = PALETTE.white;
  drawRoundedRectPath(ctx, frameX, frameY, frameW, frameH, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.cardBorder;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const imgPad = 14;
  const imgX = frameX + imgPad;
  const imgY = frameY + imgPad;
  const imgW = frameW - imgPad * 2;
  const imgH = 390;

  ctx.save();
  drawRoundedRectPath(ctx, imgX, imgY, imgW, imgH, 8);
  ctx.clip();

  if (portraitImg && portraitImg.naturalWidth > 0 && portraitImg.naturalHeight > 0) {
    const imgRatio = portraitImg.naturalWidth / portraitImg.naturalHeight;
    const boxRatio = imgW / imgH;
    let drawW = imgW;
    let drawH = imgH;
    let drawX = imgX;
    let drawY = imgY;

    if (imgRatio > boxRatio) {
      drawH = imgH;
      drawW = imgH * imgRatio;
      drawX = imgX - (drawW - imgW) / 2;
    } else {
      drawW = imgW;
      drawH = imgW / imgRatio;
      // Top-weighted portrait crop (keeps head/hair cleanly framed)
      drawY = imgY - (drawH - imgH) * 0.14;
    }
    ctx.drawImage(portraitImg, drawX, drawY, drawW, drawH);
  } else {
    ctx.fillStyle = PALETTE.navy;
    ctx.fillRect(imgX, imgY, imgW, imgH);
    setFont(ctx, 'en', 'display', 110, 700);
    ctx.fillStyle = '#F3C26B';
    const mono = 'GN';
    const mw = ctx.measureText(mono).width;
    ctx.fillText(mono, imgX + (imgW - mw) / 2, imgY + imgH / 2 + 38);
  }
  ctx.restore();

  // Caption under portrait inside gallery mat
  setFont(ctx, 'en', 'body', 19, 700);
  ctx.fillStyle = PALETTE.slateMuted;
  const capLabel = 'GAU  ·  DVM 2025–26';
  const capW = ctx.measureText(capLabel).width;
  ctx.fillText(capLabel, frameX + (frameW - capW) / 2, frameY + 441);

  // 3. CONTACT & CREDENTIALS STRIP
  const stripTop = 580;
  const stripBot = 656;

  ctx.strokeStyle = PALETTE.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(marginL, stripTop);
  ctx.lineTo(marginR, stripTop);
  ctx.moveTo(marginL, stripBot);
  ctx.lineTo(marginR, stripBot);
  ctx.stroke();

  const stripItems: Array<{ kind: 'phone' | 'campus' | 'home' | 'mail'; text: string }> = [];
  if (content.contact.showPhone !== false && content.contact.phone) {
    stripItems.push({ kind: 'phone', text: content.contact.phone });
  }
  stripItems.push({
    kind: 'campus',
    text:
      lang === 'bn'
        ? 'গাজীপুর কৃষি বিশ্ববিদ্যালয় (GAU), সালনা, গাজীপুর'
        : 'Gazipur Agricultural University (GAU), Salna, Gazipur',
  });
  if (content.contact.showLocation) {
    stripItems.push({
      kind: 'home',
      text: pick(content.about.publicAddress, lang) || pick(content.contact.location, lang),
    });
  }
  if (content.contact.showEmail && content.contact.email) {
    stripItems.push({ kind: 'mail', text: content.contact.email });
  }

  let sx = marginL + 14;
  const sy = 626;
  setFont(ctx, lang, 'body', 23.5, 600);
  stripItems.forEach((item, idx) => {
    if (sx > marginR - 180) return;
    drawMonochromeContactGlyph(ctx, item.kind, sx, sy - 7);
    ctx.fillStyle = PALETTE.navy;
    ctx.fillText(item.text, sx + 24, sy);
    const tw = ctx.measureText(item.text).width;
    sx += 24 + tw + 48;
    if (idx < stripItems.length - 1 && sx < marginR - 120) {
      ctx.fillStyle = PALETTE.rule;
      ctx.fillRect(sx - 26, sy - 18, 2, 22);
    }
  });

  // 4. SIDEBAR BACKGROUND & ARCHITECTURAL RULE
  const bodyTop = stripBot;
  const footerTop = 3350;
  ctx.fillStyle = PALETTE.sidebarBg;
  ctx.fillRect(sidebarX, bodyTop, A4_W - sidebarX, footerTop - bodyTop);

  ctx.strokeStyle = PALETTE.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sidebarX, bodyTop);
  ctx.lineTo(sidebarX, footerTop);
  ctx.stroke();

  // 5. LEFT PRIMARY COLUMN (01 Objective, 02 Education, 03 Teaching, 04 Core Focus)
  let ly = bodyTop + 72;

  // Section 01: Personal Statement & Objective
  ly = drawSectionHeader(
    ctx,
    lang,
    '01',
    lang === 'bn' ? 'একাডেমিক লক্ষ্য ও জীবনদর্শন' : 'ACADEMIC OBJECTIVE & STATEMENT',
    marginL,
    ly,
    mainMaxX
  );

  const goalText = pick(content.about.goal, lang) || pick(content.about.bio, lang);
  setFont(ctx, lang, 'body', 26, 400);
  ctx.fillStyle = PALETTE.slateBody;
  const goalLines = wrapLines(ctx, goalText, mainW);
  goalLines.forEach((line) => {
    ctx.fillText(line, marginL, ly);
    ly += 42;
  });

  ly += 44;

  // Section 02: Education & Academic Record
  ly = drawSectionHeader(
    ctx,
    lang,
    '02',
    lang === 'bn' ? 'শিক্ষাগত যোগ্যতা ও পথচলা' : 'EDUCATION & ACADEMIC RECORD',
    marginL,
    ly,
    mainMaxX
  );

  const visibleJourney = content.journey.items.filter((j) => j.visible);
  const railX = marginL + 18;
  const textColX = marginL + 60;
  const textColW = mainMaxX - textColX;

  const nodeYPositions: number[] = [];
  const journeyEntries: Array<{
    title: string;
    subtitle: string;
    period: string;
    descLines: string[];
    url?: string;
    startY: number;
  }> = [];

  visibleJourney.forEach((item) => {
    setFont(ctx, lang, 'body', 24.5, 400);
    const descLines = wrapLines(ctx, pick(item.description, lang), textColW).slice(0, 3);
    journeyEntries.push({
      title: pick(item.title, lang),
      subtitle: pick(item.subtitle, lang),
      period: pick(item.period, lang),
      descLines,
      url: item.websiteUrl,
      startY: 0,
    });
  });

  let tempY = ly;
  journeyEntries.forEach((entry, idx) => {
    entry.startY = tempY;
    nodeYPositions.push(tempY - 10);
    tempY += 42; // subtitle offset
    tempY += 36; // desc start
    tempY += entry.descLines.length * 38;
    if (entry.url) tempY += 30;
    if (idx < journeyEntries.length - 1) tempY += 36;
  });

  // Continuous timeline rail between first and last node
  if (nodeYPositions.length > 1) {
    ctx.strokeStyle = PALETTE.rule;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(railX, nodeYPositions[0]);
    ctx.lineTo(railX, nodeYPositions[nodeYPositions.length - 1]);
    ctx.stroke();
  }

  journeyEntries.forEach((entry, idx) => {
    const ey = entry.startY;
    // Timeline ring dot
    ctx.fillStyle = PALETTE.paper;
    ctx.beginPath();
    ctx.arc(railX, ey - 10, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = idx === 0 ? PALETTE.terracotta : PALETTE.navy;
    ctx.lineWidth = 4;
    ctx.stroke();

    if (idx === 0) {
      ctx.fillStyle = PALETTE.terracotta;
      ctx.beginPath();
      ctx.arc(railX, ey - 10, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Period right aligned
    setFont(ctx, lang, 'body', 22, 700);
    ctx.fillStyle = PALETTE.terracotta;
    const pw = ctx.measureText(entry.period).width;
    ctx.fillText(entry.period, mainMaxX - pw, ey);

    // Institution title
    setFont(ctx, lang, 'display', 32, 700);
    ctx.fillStyle = PALETTE.navy;
    const maxTitleW = textColW - pw - 24;
    let instTitle = entry.title;
    while (ctx.measureText(instTitle).width > maxTitleW && instTitle.length > 12) {
      instTitle = `${instTitle.slice(0, -2)}…`;
    }
    ctx.fillText(instTitle, textColX, ey);

    // Degree / Subtitle
    setFont(ctx, lang, 'body', 25, 600);
    ctx.fillStyle = PALETTE.slateDark;
    ctx.fillText(entry.subtitle, textColX, ey + 40, textColW);

    // Description
    setFont(ctx, lang, 'body', 24.5, 400);
    ctx.fillStyle = PALETTE.slateBody;
    let dy = ey + 78;
    entry.descLines.forEach((line) => {
      ctx.fillText(line, textColX, dy);
      dy += 38;
    });

    if (entry.url) {
      setFont(ctx, 'en', 'body', 21, 600);
      ctx.fillStyle = PALETTE.slateMuted;
      ctx.fillText(formatSocialDisplay(entry.url), textColX, dy - 2);
      dy += 28;
    }

    ly = dy + (idx < journeyEntries.length - 1 ? 26 : 0);
  });

  ly += 46;

  // Section 03: Teaching & Mentorship Experience
  ly = drawSectionHeader(
    ctx,
    lang,
    '03',
    lang === 'bn' ? 'শিক্ষাদান ও মেন্টরিং অভিজ্ঞতা' : 'TEACHING & MENTORSHIP EXPERIENCE',
    marginL,
    ly,
    mainMaxX
  );

  const teachTitle =
    lang === 'bn' ? 'শিক্ষার্থী পাঠদান ও একাডেমিক মেন্টর' : 'Private Tutor & Student Mentor';
  const teachPeriod =
    lang === 'bn' ? '২ বছর  ·  পড়াশোনার পাশাপাশি' : '2 Years  ·  Alongside Studies';

  setFont(ctx, lang, 'body', 22, 700);
  ctx.fillStyle = PALETTE.terracotta;
  const tpw = ctx.measureText(teachPeriod).width;
  ctx.fillText(teachPeriod, mainMaxX - tpw, ly);

  setFont(ctx, lang, 'display', 32, 700);
  ctx.fillStyle = PALETTE.navy;
  ctx.fillText(teachTitle, marginL, ly);
  ly += 44;

  const teachBullets =
    lang === 'bn'
      ? [
          'নিজের একাডেমিক পড়াশোনার পাশাপাশি টানা ২ বছর ধরে ছোট ও সহপাঠী শিক্ষার্থীদের নিয়মিত পাঠদান ও মেন্টরিং।',
          'জটিল বিজ্ঞান ও পাঠ্যবিষয়গুলোকে ধৈর্য, সহজ উদাহরণ ও বাস্তবধর্মী ব্যাখ্যার মাধ্যমে বোধগম্য করে তোলা।',
          'নতুন কিছু উদ্ভাবন ও সৃজনশীল পরীক্ষা-নিরীক্ষার মাধ্যমে শিক্ষার্থীদের মনে কৌতূহল ও শেখার আগ্রহ তৈরি করা।',
        ]
      : [
          'Mentored and taught school-level learners consistently for 2 years alongside HSC and DVM undergraduate studies.',
          'Translated challenging scientific and foundational subjects into clear, patient, and approachable lessons.',
          'Encouraged independent thinking through creative experiments and supportive one-on-one academic guidance.',
        ];

  setFont(ctx, lang, 'body', 25, 400);
  teachBullets.forEach((bullet) => {
    ctx.fillStyle = PALETTE.terracotta;
    ctx.fillRect(marginL + 4, ly - 15, 9, 9);

    ctx.fillStyle = PALETTE.slateBody;
    const bLines = wrapLines(ctx, bullet, mainW - 34);
    bLines.forEach((line) => {
      ctx.fillText(line, marginL + 30, ly);
      ly += 38;
    });
    ly += 10;
  });

  ly += 36;

  // Section 04: Core Disciplines & Focus Areas (2x2 crisp editorial blocks)
  const visibleFocus = content.whatIDo.items.filter((i) => i.visible).slice(0, 4);
  if (visibleFocus.length > 0 && ly < footerTop - 360) {
    ly = drawSectionHeader(
      ctx,
      lang,
      '04',
      lang === 'bn' ? 'প্রধান কর্মক্ষেত্র ও দক্ষতার দিকসমূহ' : 'CORE FOCUS & DISCIPLINES',
      marginL,
      ly,
      mainMaxX
    );

    const colGap = 52;
    const cellW = (mainW - colGap) / 2;
    let rowY = ly;

    for (let i = 0; i < visibleFocus.length; i += 2) {
      if (rowY > footerTop - 220) break;
      const pair = visibleFocus.slice(i, i + 2);
      let maxRowHeight = 0;

      pair.forEach((item, colIdx) => {
        const cx = marginL + colIdx * (cellW + colGap);
        // Clean hairline top bar with terracotta lead
        ctx.fillStyle = PALETTE.terracotta;
        ctx.fillRect(cx, rowY, 54, 4);
        ctx.fillStyle = PALETTE.rule;
        ctx.fillRect(cx + 54, rowY + 1, cellW - 54, 2);

        setFont(ctx, lang, 'display', 28, 700);
        ctx.fillStyle = PALETTE.navy;
        const tLines = wrapLines(ctx, pick(item.title, lang), cellW).slice(0, 2);
        let cy = rowY + 38;
        tLines.forEach((tl) => {
          ctx.fillText(tl, cx, cy);
          cy += 36;
        });

        setFont(ctx, lang, 'body', 23.5, 400);
        ctx.fillStyle = PALETTE.slateBody;
        const dLines = wrapLines(ctx, pick(item.description, lang), cellW).slice(0, 4);
        cy += 4;
        dLines.forEach((dl) => {
          ctx.fillText(dl, cx, cy);
          cy += 35;
        });

        maxRowHeight = Math.max(maxRowHeight, cy - rowY);
      });

      rowY += maxRowHeight + 34;
    }
    ly = rowY + 12;
  }

  // Section 05: Academic Distinctions & Milestones (3-column typographic strip balancing Left Column)
  const visibleFacts = content.about.facts.filter((f) => f.visible).slice(0, 3);
  if (visibleFacts.length > 0 && ly < footerTop - 230) {
    ly = drawSectionHeader(
      ctx,
      lang,
      '05',
      lang === 'bn' ? 'কৃতিত্ব ও একাডেমিক মাইলফলক' : 'KEY DISTINCTIONS & MILESTONES',
      marginL,
      ly,
      mainMaxX
    );

    const gap = 36;
    const boxW = (mainW - gap * (visibleFacts.length - 1)) / visibleFacts.length;
    visibleFacts.forEach((fact, idx) => {
      const bx = marginL + idx * (boxW + gap);
      const val = pick(fact.value, lang);
      const lbl = pick(fact.label, lang);

      ctx.fillStyle = PALETTE.white;
      drawRoundedRectPath(ctx, bx, ly - 10, boxW, 186, 10);
      ctx.fill();
      ctx.strokeStyle = PALETTE.cardBorder;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = idx === 0 ? PALETTE.terracotta : PALETTE.navy;
      ctx.fillRect(bx + 24, ly - 10, 64, 4);

      setFont(ctx, lang, 'display', 38, 700);
      ctx.fillStyle = PALETTE.navy;
      ctx.fillText(val, bx + 24, ly + 48);

      setFont(ctx, lang, 'body', 21.5, 500);
      ctx.fillStyle = PALETTE.slateBody;
      const fLines = wrapLines(ctx, lbl, boxW - 48).slice(0, 3);
      fLines.forEach((fl, lineIdx) => {
        ctx.fillText(fl, bx + 24, ly + 92 + lineIdx * 30);
      });
    });
  }

  // 6. RIGHT CURATED DOSSIER SIDEBAR
  let ry = bodyTop + 72;

  // Sidebar 1: Academic & Personal Dossier
  ry = drawSidebarHeader(
    ctx,
    lang,
    lang === 'bn' ? 'সংক্ষিপ্ত পরিচিতি' : 'ACADEMIC DOSSIER',
    sideX,
    ry,
    sideW
  );

  const factsSummary = content.about.facts
    .filter((f) => f.visible)
    .map((f) => pick(f.value, lang))
    .slice(0, 2)
    .join(' · ');

  const dossierRows: Array<{ label: string; value: string }> = [
    {
      label: lang === 'bn' ? 'ডাকনাম' : 'Preferred Name',
      value: lang === 'bn' ? 'নিলয় / গোপীকান্ত' : 'Niloy / Gupykanta',
    },
    {
      label: lang === 'bn' ? 'অধ্যয়ন' : 'Program',
      value: pick(content.hero.badgeYearTitle, lang) || (lang === 'bn' ? 'ডিভিএম ১ম বর্ষ' : 'DVM (1st Year)'),
    },
    {
      label: lang === 'bn' ? 'সেশন' : 'Session',
      value: lang === 'bn' ? '২০২৫–২৬' : '2025–26',
    },
    {
      label: lang === 'bn' ? 'বোর্ড ফলাফল' : 'Board Distinctions',
      value:
        factsSummary ||
        (lang === 'bn' ? 'এসএসসি (২০২৩) ও এইচএসসি (২০২৫): জিপিএ ৫.০০' : 'SSC (2023) & HSC (2025): GPA 5.00'),
    },
    {
      label: lang === 'bn' ? 'শিক্ষাদান' : 'Teaching',
      value: pick(content.hero.badgeExperienceTitle, lang) || (lang === 'bn' ? '২ বছর' : '2 Years'),
    },
    {
      label: lang === 'bn' ? 'স্থায়ী ঠিকানা' : 'Hometown',
      value: pick(content.about.publicAddress, lang) || (lang === 'bn' ? 'মুক্তাগাছা, ময়মনসিংহ' : 'Muktagacha, Mymensingh'),
    },
  ];

  if (content.about.siblings) {
    dossierRows.push({
      label: lang === 'bn' ? 'পরিবার' : 'Family',
      value: pick(content.about.siblings, lang),
    });
  }

  // Only include personal details explicitly approved for public publishing in Admin Privacy tab
  const pub = content.publishedPersonal ?? {};
  if (pub.dob && (pub.dob.en || pub.dob.bn)) {
    dossierRows.push({
      label: lang === 'bn' ? 'জন্ম তারিখ' : 'Date of Birth',
      value: pick(pub.dob, lang),
    });
  }
  if (pub.village && (pub.village.en || pub.village.bn)) {
    dossierRows.push({
      label: lang === 'bn' ? 'গ্রাম' : 'Village',
      value: pick(pub.village, lang),
    });
  }
  if (pub.fatherName && (pub.fatherName.en || pub.fatherName.bn)) {
    dossierRows.push({
      label: lang === 'bn' ? 'পিতা' : "Father's Name",
      value: pick(pub.fatherName, lang),
    });
  }
  if (pub.motherName && (pub.motherName.en || pub.motherName.bn)) {
    dossierRows.push({
      label: lang === 'bn' ? 'মাতা' : "Mother's Name",
      value: pick(pub.motherName, lang),
    });
  }

  dossierRows.forEach((row, idx) => {
    setFont(ctx, lang, 'body', 20, 700);
    ctx.fillStyle = PALETTE.slateMuted;
    ctx.fillText(row.label.toUpperCase(), sideX, ry);

    setFont(ctx, lang, 'body', 24.5, 600);
    ctx.fillStyle = PALETTE.navy;
    const valLines = wrapLines(ctx, row.value, sideW);
    let vy = ry + 32;
    valLines.forEach((vl) => {
      ctx.fillText(vl, sideX, vy);
      vy += 34;
    });

    if (idx < dossierRows.length - 1) {
      ctx.strokeStyle = PALETTE.ruleLight;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sideX, vy - 12);
      ctx.lineTo(sideX + sideW, vy - 12);
      ctx.stroke();
    }
    ry = vy + 18;
  });

  ry += 28;

  // Sidebar 2: Guiding Values Quote Card
  ry = drawSidebarHeader(
    ctx,
    lang,
    lang === 'bn' ? 'মূল্যবোধ ও আদর্শ' : 'GUIDING PRINCIPLES',
    sideX,
    ry,
    sideW
  );

  const valuesText =
    pick(content.about.values, lang) ||
    (lang === 'bn' ? 'মানবসচেতনতা ও অসাম্প্রদায়িক চেতনা' : 'Human awareness · Non-communal spirit');
  const mottoText = pick(content.footer.motto, lang);

  setFont(ctx, lang, 'display', 26, 600, true);
  const vLines = wrapLines(ctx, valuesText, sideW - 56);
  setFont(ctx, lang, 'body', 22.5, 400);
  const mLines = wrapLines(ctx, mottoText, sideW - 56);

  const quoteBoxH = 44 + vLines.length * 38 + (mLines.length > 0 ? 18 + mLines.length * 32 : 0) + 32;
  ctx.fillStyle = PALETTE.white;
  drawRoundedRectPath(ctx, sideX, ry - 12, sideW, quoteBoxH, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.cardBorder;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Subtle top bar on quote card
  ctx.fillStyle = PALETTE.terracotta;
  ctx.fillRect(sideX + 28, ry - 12, 90, 4);

  let qy = ry + 38;
  setFont(ctx, lang, 'display', 26, 600, true);
  ctx.fillStyle = PALETTE.navy;
  vLines.forEach((vl) => {
    ctx.fillText(vl, sideX + 28, qy);
    qy += 38;
  });

  if (mLines.length > 0) {
    qy += 8;
    setFont(ctx, lang, 'body', 22.5, 400);
    ctx.fillStyle = PALETTE.slateBody;
    mLines.forEach((ml) => {
      ctx.fillText(ml, sideX + 28, qy);
      qy += 32;
    });
  }

  ry = ry - 12 + quoteBoxH + 54;

  // Sidebar 3: Languages
  ry = drawSidebarHeader(
    ctx,
    lang,
    lang === 'bn' ? 'ভাষাগত দক্ষতা' : 'LANGUAGES',
    sideX,
    ry,
    sideW
  );

  const languages =
    lang === 'bn'
      ? [
          { name: 'বাংলা (Bengali)', level: 'মাতৃভাষা · সাবলীল' },
          { name: 'ইংরেজি (English)', level: 'একাডেমিক ও পেশাগত দক্ষতা' },
        ]
      : [
          { name: 'Bengali (বাংলা)', level: 'Native Proficiency' },
          { name: 'English', level: 'Academic & Professional' },
        ];

  languages.forEach((l) => {
    setFont(ctx, lang, 'body', 24.5, 700);
    ctx.fillStyle = PALETTE.navy;
    ctx.fillText(l.name, sideX, ry);

    setFont(ctx, lang, 'body', 22, 400);
    ctx.fillStyle = PALETTE.slateMuted;
    const lw = ctx.measureText(l.level).width;
    ctx.fillText(l.level, sideX + sideW - lw, ry);

    ry += 40;
  });

  ry += 32;

  // Sidebar 4: Personal Interests (Hobbies)
  const visibleHobbies = content.hobbies.items.filter((h) => h.visible).slice(0, 4);
  if (visibleHobbies.length > 0) {
    ry = drawSidebarHeader(
      ctx,
      lang,
      lang === 'bn' ? 'শখ ও আগ্রহ' : 'PERSONAL INTERESTS',
      sideX,
      ry,
      sideW
    );

    visibleHobbies.forEach((hobby) => {
      ctx.fillStyle = PALETTE.terracotta;
      ctx.beginPath();
      ctx.arc(sideX + 7, ry - 8, 4.5, 0, Math.PI * 2);
      ctx.fill();

      setFont(ctx, lang, 'body', 24, 600);
      ctx.fillStyle = PALETTE.navy;
      ctx.fillText(pick(hobby.title, lang), sideX + 24, ry, sideW - 24);
      ry += 40;
    });

    ry += 32;
  }

  // Sidebar 5: Verified Profiles & Contact
  const visibleSocials = content.socials.filter((s) => s.visible);
  if (visibleSocials.length > 0 && ry < footerTop - 160) {
    ry = drawSidebarHeader(
      ctx,
      lang,
      lang === 'bn' ? 'সরাসরি যোগাযোগ' : 'PROFILES & CONTACT',
      sideX,
      ry,
      sideW
    );

    visibleSocials.slice(0, 5).forEach((s) => {
      if (ry > footerTop - 60) return;
      const label = pick(s.label, lang);
      const val = formatSocialDisplay(s.url);

      setFont(ctx, lang, 'body', 20.5, 700);
      ctx.fillStyle = PALETTE.terracotta;
      ctx.fillText(label.toUpperCase(), sideX, ry);

      setFont(ctx, 'en', 'body', 21.5, 500);
      ctx.fillStyle = PALETTE.slateDark;
      const valLines = wrapLines(ctx, val, sideW).slice(0, 2);
      let vy = ry + 28;
      valLines.forEach((vl) => {
        ctx.fillText(vl, sideX, vy);
        vy += 28;
      });
      ry = vy + 14;
    });
  }

  // 7. EDITORIAL FOOTER
  ctx.strokeStyle = PALETTE.rule;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(marginL, footerTop);
  ctx.lineTo(marginR, footerTop);
  ctx.stroke();

  const footerText =
    lang === 'bn'
      ? `জীবনবৃত্তান্ত  ·  ${fullName}  ·  গাজীপুর কৃষি বিশ্ববিদ্যালয় (GAU)`
      : `Curriculum Vitae  ·  ${fullName}  ·  Gazipur Agricultural University (GAU)`;
  setFont(ctx, lang, 'body', 22, 500);
  ctx.fillStyle = PALETTE.slateMuted;
  ctx.fillText(footerText, marginL, footerTop + 56);

  // Bespoke Monogram Seal on Bottom-Right
  const sealX = marginR - 146;
  const sealY = footerTop + 26;
  ctx.fillStyle = PALETTE.navy;
  drawRoundedRectPath(ctx, sealX, sealY, 46, 46, 8);
  ctx.fill();

  setFont(ctx, 'en', 'display', 26, 700);
  ctx.fillStyle = PALETTE.paper;
  ctx.fillText('N', sealX + 10, sealY + 32);

  ctx.fillStyle = PALETTE.terracotta;
  ctx.beginPath();
  ctx.arc(sealX + 35, sealY + 30, 4, 0, Math.PI * 2);
  ctx.fill();

  setFont(ctx, 'en', 'body', 21, 700);
  ctx.fillStyle = PALETTE.navy;
  ctx.fillText('PAGE 01', sealX + 60, footerTop + 56);

  // 8. EXPORT CRISP 300-DPI A4 PDF & TRIGGER MOBILE-SAFE DOWNLOAD
  const imageData = canvas.toDataURL('image/jpeg', 0.95);
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.addImage(imageData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

  const filename =
    lang === 'bn'
      ? 'Gupykanta_Nandi_Niloy_CV_BN.pdf'
      : 'Gupykanta_Nandi_Niloy_CV_EN.pdf';

  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = filename;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 5000);
}
