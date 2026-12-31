import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import opentype from "opentype.js";
import wawoff2 from "wawoff2";
import { collectOwners } from "./build-font-subset.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const SOURCE_DIR = join(ROOT, "scripts/shinonome");
const FACES = [
  { dots: 16, kanji: "shnmk16min.bdf", latin: "shnm8x16a.bdf", latinGap: 2 },
  { dots: 14, kanji: "shnmk14min.bdf", latin: "shnm7x14a.bdf", latinGap: 2, mono: true },
  { dots: 12, kanji: "shnmk12min.bdf", latin: "shnm6x12a.bdf", latinGap: 1 },
];
const DESCENT_DOTS = 2;
const SPACE_DOTS = 4;
const UNITS_PER_DOT = 64;

const FONT_DIR = join(ROOT, "public/fonts");
const FONT_PREFIX = "shinonome-";
const CSS_OUT = join(ROOT, "app/assets/css/font-bitmap.css");

const eucJp = new TextDecoder("euc-jp");

function jisToUnicode(code) {
  const text = eucJp.decode(Uint8Array.of((code >> 8) | 0x80, (code & 0xff) | 0x80));
  return text.length === 1 ? text.codePointAt(0) : 0xfffd;
}

async function parseBdf(name) {
  const glyphs = [];
  let current;
  let inBitmap = false;
  for (const line of (await readFile(join(SOURCE_DIR, name), "latin1")).split("\n")) {
    if (line.startsWith("ENCODING ")) {
      current = { code: Number(line.slice(9)), width: 0, rows: [] };
    } else if (line.startsWith("DWIDTH ")) {
      current.width = Number(line.split(" ")[1]);
    } else if (line === "BITMAP") {
      inBitmap = true;
    } else if (line === "ENDCHAR") {
      glyphs.push(current);
      inBitmap = false;
    } else if (inBitmap) {
      current.rows.push(
        [...line.trim()]
          .map((hex) => Number.parseInt(hex, 16).toString(2).padStart(4, "0"))
          .join(""),
      );
    }
  }
  return glyphs;
}

function rowRuns(bits, width) {
  const runs = [];
  let start = -1;
  for (let x = 0; x <= width; x++) {
    const on = bits[x] === "1";
    if (on && start < 0) start = x;
    if (!on && start >= 0) {
      runs.push(`${start},${x}`);
      start = -1;
    }
  }
  return runs;
}

function toPath({ rows, width }) {
  const path = new opentype.Path();
  const open = new Map();
  const baseline = rows.length - DESCENT_DOTS;
  for (let y = 0; y <= rows.length; y++) {
    const runs = new Set(y < rows.length ? rowRuns(rows[y], width) : []);
    for (const [run, from] of open) {
      if (runs.has(run)) continue;
      const [left, right] = run.split(",").map((x) => Number(x) * UNITS_PER_DOT);
      const top = (baseline - from) * UNITS_PER_DOT;
      const bottom = (baseline - y) * UNITS_PER_DOT;
      path.moveTo(left, bottom);
      path.lineTo(left, top);
      path.lineTo(right, top);
      path.lineTo(right, bottom);
      path.close();
      open.delete(run);
    }
    for (const run of runs) if (!open.has(run)) open.set(run, y);
  }
  return path;
}

function inkSpan(glyphs) {
  const columns = glyphs.flatMap((glyph) =>
    glyph.rows.flatMap((row) => [row.indexOf("1"), row.lastIndexOf("1")]).filter((x) => x >= 0),
  );
  return columns.length ? [Math.min(...columns), Math.max(...columns)] : undefined;
}

function fitted(glyph, span, gap) {
  if (!span) return glyph;
  const [from, to] = span;
  return {
    ...glyph,
    width: to - from + 1 + gap,
    rows: glyph.rows.map((row) => `0${row.slice(from, to + 1)}`),
  };
}

const isDigit = (glyph) => glyph.code >= 0x30 && glyph.code <= 0x39;

async function latinGlyphs(face) {
  const glyphs = (await parseBdf(face.latin)).filter(
    (glyph) => glyph.code >= 0x20 && glyph.code !== 0x7f,
  );
  return new Map(glyphs.map((glyph) => [glyph.code, glyph]));
}

async function sourceGlyphs(face) {
  const byCodepoint = new Map();
  for (const glyph of await parseBdf(face.kanji)) {
    byCodepoint.set(jisToUnicode(glyph.code), glyph);
  }
  const latin = [...(await latinGlyphs(face)).values()];
  const digitSpan = inkSpan(latin.filter(isDigit));
  for (const glyph of latin) {
    const span = isDigit(glyph) ? digitSpan : inkSpan([glyph]);
    byCodepoint.set(glyph.code, fitted(glyph, span, face.latinGap));
  }
  byCodepoint.delete(0xfffd);
  byCodepoint.set(0x20, { ...byCodepoint.get(0x20), width: SPACE_DOTS });
  return byCodepoint;
}

function buildFont(family, dots, glyphs) {
  const notdef = new opentype.Glyph({
    name: ".notdef",
    unicode: 0,
    advanceWidth: dots * UNITS_PER_DOT,
    path: new opentype.Path(),
  });
  return new opentype.Font({
    familyName: family,
    styleName: "Regular",
    unitsPerEm: dots * UNITS_PER_DOT,
    ascender: (dots - DESCENT_DOTS) * UNITS_PER_DOT,
    descender: -DESCENT_DOTS * UNITS_PER_DOT,
    glyphs: [
      notdef,
      ...glyphs.map(
        ([codepoint, glyph]) =>
          new opentype.Glyph({
            name: `u${codepoint.toString(16)}`,
            unicode: codepoint,
            advanceWidth: glyph.width * UNITS_PER_DOT,
            path: toPath(glyph),
          }),
      ),
    ],
  });
}

async function removeStaleFonts(keep) {
  for (const name of await readdir(FONT_DIR)) {
    if (name.startsWith(FONT_PREFIX) && !keep.has(name)) await unlink(join(FONT_DIR, name));
  }
}

export async function buildBitmapFont(log = console.log) {
  const { owners } = await collectOwners();
  const wanted = [0x20, ...owners.keys()].sort((a, b) => a - b);
  await mkdir(FONT_DIR, { recursive: true });
  await mkdir(dirname(CSS_OUT), { recursive: true });

  const rules = [];
  const written = new Set();
  const write = async (family, slug, dots, source) => {
    const glyphs = wanted.filter((cp) => source.has(cp)).map((cp) => [cp, source.get(cp)]);
    const otf = Buffer.from(buildFont(family, dots, glyphs).toArrayBuffer());
    const woff2 = Buffer.from(await wawoff2.compress(otf));
    const hash = createHash("sha256").update(JSON.stringify(glyphs)).digest("hex").slice(0, 8);
    const name = `${FONT_PREFIX}${slug}.${hash}.woff2`;
    await writeFile(join(FONT_DIR, name), woff2);
    written.add(name);
    rules.push(`@font-face {
  font-family: "${family}";
  src: url("/fonts/${name}") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
`);
    log(`${name} ${glyphs.length} glyphs ${Math.round(woff2.length / 1024)} KB`);
  };
  for (const face of FACES) {
    await write(`Shinonome ${face.dots}`, face.dots, face.dots, await sourceGlyphs(face));
    if (face.mono) {
      await write(
        `Shinonome ${face.dots} Mono`,
        `${face.dots}-mono`,
        face.dots,
        await latinGlyphs(face),
      );
    }
  }
  await writeFile(CSS_OUT, rules.join("\n"));
  await removeStaleFonts(written);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  await buildBitmapFont();
}
