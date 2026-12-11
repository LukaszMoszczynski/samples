// Turns the signature names into SVG glyph outlines at build time, from the font the card really uses (Playfair
// Display Italic 700 from Google Fonts), so the page can draw them like handwriting with no runtime font parsing.
// Writes components/atoms/signature/signature-paths.json next to this tool. Run it again only when a name changes.
// Usage (from the samples repo root): npm i --no-save opentype.js
//   node samples/<slug>/tools/make-signature-paths.mjs "Łukasz" "Daria" ","
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700';
const here = dirname(fileURLToPath(import.meta.url));
const output = join(here, '..', 'components', 'atoms', 'signature', 'signature-paths.json');
const tokens = process.argv.slice(2);
if (!tokens.length) {
  console.error('usage: node make-signature-paths.mjs <name> [<name> ...]');
  process.exit(1);
}

// Without a browser user agent Google serves the font as plain TrueType, which opentype.js reads.
const css = await (await fetch(FONT_CSS)).text();
const fontUrl = css.match(/url\((https:[^)]+)\)\s*format\('truetype'\)/)?.[1];
if (!fontUrl) throw new Error('no TrueType URL in the Google Fonts CSS');
const font = opentype.parse(await (await fetch(fontUrl)).arrayBuffer());

const round = (value) => Math.round(value * 10) / 10;
const result = {
  unitsPerEm: font.unitsPerEm,
  ascender: font.ascender,
  descender: font.descender,
  tokens: {},
};

for (const text of tokens) {
  // One glyph per letter (no ligature lookups: opentype.js cannot run every lookup in this font, and names need none).
  const glyphs = [...text].map((character) => font.charToGlyph(character));
  let x = 0;
  const parts = [];
  glyphs.forEach((glyph, index) => {
    const path = glyph.getPath(x, 0, font.unitsPerEm);
    const d = path.toPathData(1);
    if (d) parts.push({ d });
    x += glyph.advanceWidth;
    if (index < glyphs.length - 1) x += font.getKerningValue(glyph, glyphs[index + 1]);
  });
  result.tokens[text] = { width: round(x), glyphs: parts };
}

writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
console.log(`✓ ${output} (${tokens.length} tokens, ${font.unitsPerEm} units per em)`);
