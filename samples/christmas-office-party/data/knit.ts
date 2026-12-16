// The sweater knit: pixel motifs (reindeer, snowflake, tree) laid out in rows, one stitch per pixel.
// KnitBand draws each row as its own group so sweater.js can knit the band row by row.
// Letters: "." the band's ground (green wool), "c" cream, "r" red, "g" gold.

export type StitchColour = 'cream' | 'red' | 'gold';

export interface KnitRow {
  index: number;
  stitches: { column: number; colour: StitchColour }[];
}

const REINDEER = [
  '......g.g.',
  '.......g..',
  '......ccc.',
  '......cccr',
  'cccccccc..',
  '.ccccccc..',
  '.ccccccc..',
  '.c.c..c.c.',
  '.c.c..c.c.',
];

const SNOWFLAKE = [
  '....c....',
  '.c..c..c.',
  '..c.c.c..',
  '...ccc...',
  'ccccgcccc',
  '...ccc...',
  '..c.c.c..',
  '.c..c..c.',
  '....c....',
];

const TREE = [
  '....g....',
  '...rrr...',
  '..rrrrr..',
  '...rrr...',
  '..rrrrr..',
  '.rrrrrrr.',
  'rrrrrrrrr',
  '....c....',
  '....c....',
];

const mirror = (motif: string[]) => motif.map((row) => [...row].reverse().join(''));
const GAP = '..';
const REPEATS = 3;

// One repeat: reindeer, snowflake, tree, reindeer facing back, snowflake; two blank stitches between motifs.
const MOTIF_ROWS = REINDEER.map((_, rowIndex) =>
  [REINDEER, SNOWFLAKE, TREE, mirror(REINDEER), SNOWFLAKE].map((motif) => motif[rowIndex] + GAP).join('').repeat(REPEATS),
);

export const KNIT_COLUMNS = MOTIF_ROWS[0].length;

// Border rows: a red and cream checker, a gold dotted row, then a blank row before the motifs (mirrored below them).
const checker = (offset: number) => Array.from({ length: KNIT_COLUMNS }, (_, column) => ((column + offset) % 2 ? 'r' : 'c')).join('');
const dotted = Array.from({ length: KNIT_COLUMNS }, (_, column) => (column % 4 === 1 ? 'g' : '.')).join('');
const blank = '.'.repeat(KNIT_COLUMNS);

const PATTERN = [checker(0), checker(1), dotted, blank, ...MOTIF_ROWS, blank, dotted, checker(1), checker(0)];

const COLOURS: Record<string, StitchColour> = { c: 'cream', r: 'red', g: 'gold' };

export const KNIT_ROWS: KnitRow[] = PATTERN.map((row, index) => ({
  index,
  stitches: [...row].flatMap((letter, column) => (COLOURS[letter] ? [{ column, colour: COLOURS[letter] }] : [])),
}));
