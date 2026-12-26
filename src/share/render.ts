/** Draws the 1080×1920 IG Story share image on a canvas. */
import type { KinInfo } from '../calendar/kin';
import { BRAND } from '../config';
import { glyphImage } from '../ui/glyphs';

export const W = 1080;
export const H = 1920;

const COLORS = {
  bg: '#F6F1E8',
  card: '#FCFAF6',
  ink: '#3B3835',
  muted: '#8A847C',
  sage: '#6E8468',
  sageLine: 'rgba(110,132,104,0.38)',
};

const SERIF = '"Noto Serif TC", "Songti TC", serif';
const LATIN = '"Cormorant Garamond", Georgia, serif';
const SANS = '"Noto Sans TC", "PingFang TC", sans-serif';

export interface ShareInput {
  info: KinInfo;
  quoteZh: string;
  quoteEn: string;
  label: string; // e.g. 今日共時指引 · 2026.12.26
}

const NO_LINE_START = '，。、！？；：」』）,.!?;:';

function wrapChars(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const chars = Array.from(text);
  // Balanced wrap: use the fewest lines, then spread characters evenly across them.
  const total = ctx.measureText(text).width;
  const lineCount = Math.max(1, Math.ceil(total / maxW));
  const target = Math.ceil(chars.length / lineCount);
  const lines: string[] = [];
  let line = '';
  for (const ch of chars) {
    const tooLong = Array.from(line).length >= target || ctx.measureText(line + ch).width > maxW;
    if (tooLong && line && !NO_LINE_START.includes(ch)) {
      lines.push(line);
      line = ch;
    } else {
      line += ch;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Prefer breaking after a comma; fall back to balanced character wrapping. */
function wrapChinese(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const segments = text.split(/(?<=[，、；])/);
  const lines: string[] = [];
  let line = '';
  for (const seg of segments) {
    if (ctx.measureText(line + seg).width <= maxW) {
      line += seg;
    } else {
      if (line) lines.push(line);
      if (ctx.measureText(seg).width <= maxW) line = seg;
      else {
        const parts = wrapChars(ctx, seg, maxW);
        line = parts.pop() ?? '';
        lines.push(...parts);
      }
    }
  }
  if (line) lines.push(line);
  return lines;
}

function wrapWords(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function paperGrain(ctx: CanvasRenderingContext2D) {
  const n = document.createElement('canvas');
  n.width = n.height = 160;
  const nctx = n.getContext('2d')!;
  const img = nctx.createImageData(160, 160);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.random() * 255;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = Math.random() * 22;
  }
  nctx.putImageData(img, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.fillStyle = ctx.createPattern(n, 'repeat')!;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function setSpacing(ctx: CanvasRenderingContext2D, px: number) {
  // letterSpacing is supported in modern Chrome/Safari; harmless elsewhere.
  (ctx as unknown as { letterSpacing: string }).letterSpacing = `${px}px`;
}

export async function ensureFonts(sample: string) {
  if (!document.fonts) return;
  const specs = [
    `600 64px "Noto Serif TC"`,
    `400 52px "Noto Serif TC"`,
    `400 30px "Noto Sans TC"`,
    `italic 400 36px "Cormorant Garamond"`,
    `500 48px "Cormorant Garamond"`,
    `400 60px "Sacramento"`,
  ];
  await Promise.all(specs.map((s) => document.fonts.load(s, sample).catch(() => undefined)));
  await document.fonts.ready;
}

export async function renderShareImage(input: ShareInput): Promise<HTMLCanvasElement> {
  const { info, quoteZh, quoteEn, label } = input;
  await ensureFonts(`${quoteZh}${info.nameZh}${label}${BRAND.zh}${BRAND.appTitle}SAH KIN 0123456789`);
  const glyph = await glyphImage(info.seal.num, COLORS.sage);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = COLORS.bg;
  ctx.fillRect(0, 0, W, H);
  paperGrain(ctx);

  // Faint concentric rings behind the card, echoing the card back.
  ctx.save();
  ctx.strokeStyle = 'rgba(110,132,104,0.10)';
  ctx.lineWidth = 2;
  for (const r of [420, 500]) {
    ctx.beginPath();
    ctx.arc(W / 2, 900, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Header (kept below IG's top bar area)
  ctx.fillStyle = COLORS.muted;
  ctx.font = `400 30px ${SANS}`;
  setSpacing(ctx, 8);
  ctx.fillText(BRAND.appTitle, W / 2, 290);
  setSpacing(ctx, 0);

  // Card
  const cx = 96;
  const cy = 336;
  const cw = W - cx * 2;
  const ch = 1268;
  ctx.save();
  ctx.shadowColor = 'rgba(80,66,52,0.12)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 18;
  roundRect(ctx, cx, cy, cw, ch, 48);
  ctx.fillStyle = COLORS.card;
  ctx.fill();
  ctx.restore();
  roundRect(ctx, cx + 22, cy + 22, cw - 44, ch - 44, 32);
  ctx.strokeStyle = COLORS.sageLine;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Pick the largest type size that keeps the quote to ≤3 lines and inside the card.
  const maxW = 800;
  const fits = [
    { zh: 58, glyph: 320 },
    { zh: 54, glyph: 300 },
    { zh: 50, glyph: 260 },
    { zh: 46, glyph: 220 },
  ];
  let ZH_SIZE = 46;
  let ZH_LH = 76;
  let GLYPH = 220;
  let zhLines: string[] = [];
  ctx.font = `italic 400 40px ${LATIN}`;
  const enLines = wrapWords(ctx, quoteEn, maxW - 60);
  for (const f of fits) {
    ctx.font = `400 ${f.zh}px ${SERIF}`;
    setSpacing(ctx, 4);
    const lines = wrapChinese(ctx, quoteZh, maxW);
    setSpacing(ctx, 0);
    const lh = Math.round(f.zh * 1.65);
    const total = 50 + f.glyph + 50 + 64 + 96 + 54 + 80 + lines.length * lh + 36 + enLines.length * 56;
    ZH_SIZE = f.zh;
    ZH_LH = lh;
    GLYPH = f.glyph;
    zhLines = lines;
    if (lines.length <= 3 && total <= ch - 120) break;
  }

  const blocks: { h: number; draw: (y: number) => void }[] = [
    {
      h: 50,
      draw: (y) => {
        ctx.fillStyle = COLORS.muted;
        ctx.font = `400 28px ${SANS}`;
        setSpacing(ctx, 6);
        ctx.fillText(label, W / 2, y + 30);
        setSpacing(ctx, 0);
      },
    },
    { h: GLYPH + 50, draw: (y) => ctx.drawImage(glyph, W / 2 - GLYPH / 2, y + 26, GLYPH, GLYPH) },
    {
      h: 64,
      draw: (y) => {
        ctx.fillStyle = COLORS.sage;
        ctx.font = `500 38px ${SERIF}`; // lining digits read better than old-style
        setSpacing(ctx, 12);
        ctx.fillText(`KIN ${info.kin}`, W / 2, y + 46);
        setSpacing(ctx, 0);
      },
    },
    {
      h: 96,
      draw: (y) => {
        ctx.fillStyle = COLORS.ink;
        ctx.font = `600 70px ${SERIF}`;
        setSpacing(ctx, 8);
        ctx.fillText(info.nameZh, W / 2, y + 74);
        setSpacing(ctx, 0);
      },
    },
    {
      h: 54,
      draw: (y) => {
        ctx.fillStyle = COLORS.muted;
        ctx.font = `italic 400 36px ${LATIN}`;
        ctx.fillText(info.nameEn, W / 2, y + 38);
      },
    },
    {
      h: 80,
      draw: (y) => {
        const my = y + 42;
        ctx.strokeStyle = COLORS.sageLine;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(W / 2 - 90, my);
        ctx.lineTo(W / 2 - 16, my);
        ctx.moveTo(W / 2 + 16, my);
        ctx.lineTo(W / 2 + 90, my);
        ctx.stroke();
        ctx.fillStyle = COLORS.sage;
        ctx.beginPath();
        ctx.arc(W / 2, my, 5, 0, Math.PI * 2);
        ctx.fill();
      },
    },
    {
      h: zhLines.length * ZH_LH,
      draw: (y) => {
        ctx.fillStyle = COLORS.ink;
        ctx.font = `400 ${ZH_SIZE}px ${SERIF}`;
        setSpacing(ctx, 4);
        zhLines.forEach((l, i) => ctx.fillText(l, W / 2, y + ZH_SIZE + 12 + i * ZH_LH));
        setSpacing(ctx, 0);
      },
    },
    {
      h: 36 + enLines.length * 56,
      draw: (y) => {
        ctx.fillStyle = COLORS.muted;
        ctx.font = `italic 400 40px ${LATIN}`;
        enLines.forEach((l, i) => ctx.fillText(l, W / 2, y + 76 + i * 56));
      },
    },
  ];
  const total = blocks.reduce((s, b) => s + b.h, 0);
  let y = cy + Math.max(28, (ch - total) / 2);
  for (const b of blocks) {
    b.draw(y);
    y += b.h;
  }

  // Brand footer (above IG's reply bar)
  ctx.fillStyle = COLORS.ink;
  ctx.font = `400 34px ${SERIF}`;
  setSpacing(ctx, 6);
  ctx.fillText(`${BRAND.zh} · ${BRAND.en}`, W / 2, 1668);
  setSpacing(ctx, 2);
  ctx.fillStyle = COLORS.sage;
  ctx.font = `400 28px ${SANS}`;
  ctx.fillText(BRAND.handle, W / 2, 1716);
  setSpacing(ctx, 0);

  return canvas;
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png'),
  );
}
