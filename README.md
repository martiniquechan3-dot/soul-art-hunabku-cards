# 13月亮共時能量卡 · 原心藝 SAH · SOUL ART HUNABKU

Mobile-first static web app: birthday → Dreamspell Kin with full five-part oracle, or a once-a-day long-press "synchronicity card" draw, a 9:16 IG Story share image, and gentle WhatsApp / Instagram follow-ups.

## Commands

```bash
npm install
npm run dev      # local preview
npm test         # calendar engine tests (known dates, leap days, oracle rules)
npm run build    # static files in dist/ — upload to GitHub Pages / Netlify
```

## Where to change things

| What | File |
|---|---|
| Brand name, WhatsApp number, IG links, CTA wording | `src/config.ts` |
| 260 bilingual quotes | `src/data/quotes.json` (import from the Drive sheet with `scripts/import-quotes.py`) |
| Seal / tone names, keywords, descriptions | `src/data/meta.ts` |
| Glyph artwork (from cushion designs) | `python3 scripts/make-glyphs.py <folder of front_01..20.png> [--vivid]` regenerates `public/glyphs/seal-XX.png` |
| Colours, fonts, spacing | `src/style.css` (`:root` tokens) |
| Share image layout | `src/share/render.ts` |

## Updating quotes from the review sheet

```bash
gdrive readonly export 1o2rILPpMEF9JDsaiqNCXYt9ZUsm9a8ygjX0R2Zy4LP8 /tmp/quotes.csv --format csv
python3 scripts/import-quotes.py /tmp/quotes.csv
```

## Notes

- Calendar: reference 26 Jul 1987 = Kin 34; 29 Feb is the `0.0.Hunab Ku` day (before 12:00 noon uses 28 Feb, from 12:00 noon onward uses 1 Mar, per the Foundation for the Law of Time).
- Privacy: no cookies, no analytics. The daily draw and last birthday are stored only in the visitor's own browser (localStorage).
- Instagram's in-app browser cannot download files; the share screen detects it and asks visitors to long-press the image to save it.
