#!/usr/bin/env python3
"""Turn the 20 cushion front artworks into web seal glyph tiles.

Input : a folder with front_01.png … front_20.png (cushion print files,
        black hand-drawn lines on a flat red / white / blue / yellow field).
Output: public/glyphs/seal-01.png … seal-20.png — rounded square tiles,
        ink re-centred, background softened toward the linen palette.

Usage:
    python3 scripts/make-glyphs.py /path/to/fronts            # softened colours
    python3 scripts/make-glyphs.py /path/to/fronts --vivid    # original cushion colours
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

SIZE = 512          # output px
SS = 3              # supersampling for smooth corners
RADIUS = 0.2        # corner radius as a fraction of SIZE
INK_BOX = 0.66      # ink bounding box fits in this fraction of the tile
INK = (42, 37, 34)  # warm black
LINEN = np.array([246, 241, 232], dtype=float)
SOFTEN = 0.32       # 0 = original cushion colour, 1 = pure linen
WHITE_TILE = (255, 253, 248)
BORDER = (110, 132, 104, 70)  # sage hairline for the white seals

ROOT = Path(__file__).resolve().parent.parent


def extract(path: Path):
    im = np.asarray(Image.open(path).convert('RGB'), dtype=float)
    h, w, _ = im.shape
    corners = np.array([im[20, 20], im[20, w - 21], im[h - 21, 20], im[h - 21, w - 21]])
    bg = np.median(corners, axis=0)
    # pixel = (1 - a) * bg  (ink is black)  ->  1 - a = <pixel, bg> / |bg|^2
    keep = (im @ bg) / float(bg @ bg)
    alpha = np.clip(1.0 - keep, 0, 1)
    alpha[alpha < 0.06] = 0
    ys, xs = np.nonzero(alpha > 0.2)
    box = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
    return bg, alpha, box


def tile(path: Path, vivid: bool) -> Image.Image:
    bg, alpha, (x0, y0, x1, y1) = extract(path)
    is_white = bg.min() > 225
    if is_white:
        fill = WHITE_TILE
    else:
        c = bg if vivid else bg * (1 - SOFTEN) + LINEN * SOFTEN
        fill = tuple(int(round(v)) for v in c)

    S = SIZE * SS
    out = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(out)
    r = int(S * RADIUS)
    if is_white:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=r, fill=BORDER)
        b = 2 * SS
        d.rounded_rectangle([b, b, S - 1 - b, S - 1 - b], radius=r - b, fill=fill + (255,))
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=r, fill=fill + (255,))

    # ink layer, re-centred
    bw, bh = x1 - x0, y1 - y0
    scale = (S * INK_BOX) / max(bw, bh)
    a = Image.fromarray((alpha[y0:y1, x0:x1] * 255).astype(np.uint8), 'L')
    a = a.resize((max(1, round(bw * scale)), max(1, round(bh * scale))), Image.LANCZOS)
    ink = Image.new('RGBA', a.size, INK + (255,))
    ink.putalpha(a)
    out.alpha_composite(ink, ((S - a.width) // 2, (S - a.height) // 2))
    return out.resize((SIZE, SIZE), Image.LANCZOS)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = Path(sys.argv[1])
    vivid = '--vivid' in sys.argv
    dest = ROOT / 'public' / 'glyphs'
    dest.mkdir(parents=True, exist_ok=True)
    for n in range(1, 21):
        im = tile(src / f'front_{n:02d}.png', vivid)
        # flat colours -> small palette PNG
        im = im.quantize(colors=128, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
        out = dest / f'seal-{n:02d}.png'
        im.save(out, optimize=True)
        print(f'{out.name}  {out.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
