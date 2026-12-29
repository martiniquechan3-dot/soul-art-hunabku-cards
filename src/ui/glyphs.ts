/**
 * Thin-line placeholder glyphs for the 20 seals (viewBox 0 0 100 100).
 *
 * To use your own artwork, drop files named seal-01.png … seal-20.png
 * (or .svg, see GLYPH_EXT) into public/glyphs/ and list them in
 * CUSTOM_GLYPHS. Anything missing falls back to these placeholders.
 */

export const GLYPH_EXT = 'png';

/**
 * Seal numbers that have owner artwork in public/glyphs/. Listing them here
 * avoids 20 failed network requests while artwork is still on its way.
 * Set to 'all' once every file is in place.
 */
export const CUSTOM_GLYPHS: number[] | 'all' = 'all';

const c = (cx: number, cy: number, r: number) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const p = (d: string) => `<path d="${d}"/>`;

const GLYPHS: Record<number, string> = {
  1: p('M50 20C30 20 20 35 20 50C20 68 34 80 50 80C66 80 76 68 76 54C76 42 66 34 56 34C46 34 40 42 40 50C40 57 45 62 51 62C56 62 60 58 60 53'),
  2: p('M22 38C32 30 42 46 52 38S72 30 78 38') + p('M22 50C32 42 42 58 52 50S72 42 78 50') + p('M22 62C32 54 42 70 52 62S72 54 78 62'),
  3: p('M24 74V44C24 30 36 22 50 22C64 22 76 30 76 44V74Z') + c(40, 50, 3) + c(60, 50, 3) + c(50, 62, 3),
  4: p('M50 78C34 66 30 50 36 38C42 28 50 24 50 24C50 24 58 28 64 38C70 50 66 66 50 78Z') + p('M50 72V46M50 56C45 52 42 50 40 46M50 52C55 48 58 46 60 42'),
  5: p('M30 78C30 64 70 66 70 52C70 38 30 40 30 28C30 22 36 19 41 22') + c(42, 27, 2),
  6: p('M18 72H82M24 72V52C24 36 36 28 50 28C64 28 76 36 76 52V72M36 72V54C36 46 42 40 50 40C58 40 64 46 64 54V72'),
  7: p('M40 80V52L31 42C28 38 32 34 36 37L41 42V27C41 23 46 23 46 27V44M46 42V22C46 18 51 18 51 22V44M51 42V24C51 20 56 20 56 24V46M56 44V31C56 27 61 27 61 31V60C61 72 56 80 48 80Z') + c(50, 60, 3),
  8: p('M50 18L56 44L82 50L56 56L50 82L44 56L18 50L44 44Z') + c(50, 50, 5),
  9: p('M60 22C44 26 34 38 34 52C34 66 44 76 60 78C50 70 46 62 46 52C46 42 50 32 60 22Z') + p('M66 44C66 44 72 52 72 57C72 61 69 64 66 64C63 64 60 61 60 57C60 52 66 44 66 44Z'),
  10: p('M50 76C30 62 22 52 22 40C22 31 29 25 37 25C43 25 47 28 50 33C53 28 57 25 63 25C71 25 78 31 78 40C78 52 70 62 50 76Z') + p('M50 62C40 55 36 50 36 44C36 40 39 37 43 37C46 37 48 39 50 41C52 39 54 37 57 37C61 37 64 40 64 44C64 50 60 55 50 62Z'),
  11: c(50, 50, 28) + c(40, 44, 3) + c(60, 44, 3) + p('M38 58C44 65 56 65 62 58'),
  12: c(50, 30, 8) + p('M50 38V62M32 48C40 43 60 43 68 48M50 62L40 78M50 62L60 78'),
  13: p('M36 78V30M64 78V30M36 44H64M36 58H64M36 72H64M30 30C36 20 64 20 70 30Z'),
  14: p('M26 76V46C26 32 37 24 50 24C63 24 74 32 74 46V76') + p('M34 56C42 46 58 46 66 56C58 66 42 66 34 56Z') + c(50, 56, 4),
  15: p('M50 42C40 32 28 30 18 36C28 40 34 46 38 54M50 42C60 32 72 30 82 36C72 40 66 46 62 54M50 42V72M42 66L50 74L58 66') + c(50, 34, 4),
  16: p('M50 20L74 30V50C74 64 64 74 50 80C36 74 26 64 26 50V30Z') + p('M50 34V66M38 47H62'),
  17: c(50, 50, 26) + p('M50 24V76M24 50H76') + c(50, 50, 8),
  18: p('M50 18L82 50L50 82L18 50ZM50 32L68 50L50 68L32 50Z') + c(50, 50, 3),
  19: p('M58 18L36 54H50L42 82L66 44H52Z'),
  20: c(50, 50, 16) + p('M50 18V26M50 74V82M18 50H26M74 50H82M27 27L33 33M67 67L73 73M73 27L67 33M33 67L27 73'),
};

export function glyphSvg(seal: number, stroke = '#6E8468', strokeWidth = 2.2): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPHS[seal]}</svg>`;
}

export const customGlyphUrl = (seal: number) =>
  `${import.meta.env.BASE_URL}glyphs/seal-${String(seal).padStart(2, '0')}.${GLYPH_EXT}`;

const customAvailable = new Map<number, Promise<boolean>>();

/** Resolves true if the owner's own artwork exists for this seal. */
export function hasCustomGlyph(seal: number): Promise<boolean> {
  if (CUSTOM_GLYPHS !== 'all' && !CUSTOM_GLYPHS.includes(seal)) return Promise.resolve(false);
  if (!customAvailable.has(seal)) {
    customAvailable.set(
      seal,
      new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img.naturalWidth > 0);
        img.onerror = () => resolve(false);
        img.src = customGlyphUrl(seal);
      }),
    );
  }
  return customAvailable.get(seal)!;
}

/** Returns an element showing the custom glyph if present, else the placeholder. */
export function glyphElement(seal: number, className = 'glyph'): HTMLElement {
  const wrap = document.createElement('div');
  wrap.className = className;
  wrap.innerHTML = glyphSvg(seal);
  hasCustomGlyph(seal).then((ok) => {
    if (!ok) return;
    const img = new Image();
    img.src = customGlyphUrl(seal);
    img.alt = '';
    wrap.replaceChildren(img);
  });
  return wrap;
}

/** Loads an image (custom or placeholder) usable for canvas drawing. */
export async function glyphImage(seal: number, stroke: string): Promise<HTMLImageElement> {
  const src = (await hasCustomGlyph(seal))
    ? customGlyphUrl(seal)
    : `data:image/svg+xml;charset=utf-8,${encodeURIComponent(glyphSvg(seal, stroke, 1.6).replace('<svg ', '<svg width="600" height="600" '))}`;
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
