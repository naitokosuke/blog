<script setup lang="ts">
import { computed } from "vue";

const {
  title,
  description,
  siteName = "blog.naito.dev",
  background,
} = defineProps<{
  title: string;
  description?: string;
  siteName?: string;
  background: string;
}>();

const CONTENT_WIDTH = 1056;
const CANDIDATES = [
  { size: 104, lines: 1 },
  { size: 88, lines: 1 },
  { size: 104, lines: 2 },
  { size: 88, lines: 2 },
  { size: 76, lines: 2 },
  { size: 76, lines: 3 },
  { size: 60, lines: 3 },
  { size: 60, lines: 4 },
];
const MAX_COST = 7;
const ASCII_END = /[\u0021-\u007e]$/u;
const ASCII_START = /^[\u0021-\u007e]/u;
const LEADING_FORBIDDEN =
  /^(?:[はがをにでともへやかのてたばだ]|から|まで|より|ので|のに|けど|する|した|して|なっ|なる|よう|[、。，．！？）」』】ー…・ぁぃぅぇぉっゃゅょァィゥェォッャュョ)\]!?,.:;])/u;
const TRAILING_GOOD = /(?:[はがをにでともへやかのてば、。！？\s]|から|まで|より|ので|のに|けど)$/u;
const TRAILING_FORBIDDEN = /[（「『【(\[]$/u;

interface Split {
  cost: number;
  lines: string[];
}

function widthOf(text: string): number {
  let width = 0;
  for (const char of text) {
    if (char === " ") width += 0.25;
    else if (/[A-Z]/u.test(char)) width += 0.7;
    else if (/[a-z0-9]/u.test(char)) width += 0.5;
    else if (/[\u0021-\u007e]/u.test(char)) width += 0.35;
    else width += 1;
  }
  return width;
}

function breakCost(segments: string[], end: number): number {
  const previous = segments[end - 1] ?? "";
  const next = segments[end] ?? "";
  const atSpace = previous.trim() === "" || next.trim() === "";
  const before = previous.trim() === "" ? (segments[end - 2] ?? "") : previous;
  const after = next.trim() === "" ? (segments[end + 1] ?? "") : next;
  const latin = ASCII_END.test(before) && ASCII_START.test(after);
  if (TRAILING_FORBIDDEN.test(before) || LEADING_FORBIDDEN.test(after)) return Infinity;
  if (atSpace) return latin ? 12 : 0;
  if (latin) return Infinity;
  return TRAILING_GOOD.test(before) ? 0 : 4;
}

function split(segments: string[], count: number, limit: number): Split | undefined {
  let best: Split | undefined;
  const walk = (start: number, lines: string[], cost: number): void => {
    if (lines.length === count - 1) {
      const last = segments.slice(start).join("").trim();
      const width = widthOf(last);
      if (width > limit) return;
      const all = [...lines, last];
      const widths = all.map(widthOf);
      const total = cost + Math.max(...widths) - Math.min(...widths);
      if (best === undefined || total < best.cost) best = { cost: total, lines: all };
      return;
    }
    for (let end = start + 1; end < segments.length; end++) {
      const line = segments.slice(start, end).join("").trim();
      if (widthOf(line) > limit) break;
      const penalty = breakCost(segments, end);
      if (penalty === Infinity || line === "") continue;
      walk(end, [...lines, line], cost + penalty);
    }
  };
  walk(0, [], 0);
  return best;
}

const layout = computed(() => {
  const segments = [...new Intl.Segmenter("ja", { granularity: "word" }).segment(title)].map(
    (part) => part.segment,
  );
  let fallback = { size: 60, lines: [title], cost: Infinity };
  for (const candidate of CANDIDATES) {
    const limit = (CONTENT_WIDTH / candidate.size) * 0.94;
    const found = split(segments, candidate.lines, limit);
    if (found === undefined) continue;
    if (found.cost <= MAX_COST) return { size: candidate.size, lines: found.lines };
    if (found.cost < fallback.cost) fallback = { size: candidate.size, ...found };
  }
  return fallback;
});

function pixelate(block: number, bold?: string): string {
  const middle = (block - 1) / 2;
  const filter = [
    '<filter x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">',
    `<feFlood x="${middle}" y="${middle}" width="1" height="1"/>`,
    `<feComposite width="${block}" height="${block}"/>`,
    '<feTile result="grid"/>',
    bold === undefined
      ? '<feComposite in="SourceGraphic" in2="grid" operator="in"/>'
      : `<feMorphology in="SourceGraphic" operator="dilate" radius="${bold}" result="bold"/><feComposite in="bold" in2="grid" operator="in"/>`,
    `<feMorphology operator="dilate" radius="${middle}"/>`,
    '<feComponentTransfer><feFuncA type="discrete" tableValues="0 1"/></feComponentTransfer>',
    "</filter>",
  ].join("");
  return `url("data:image/svg+xml,${encodeURIComponent(filter)}")`;
}

const titleFilter = computed(() =>
  layout.value.size >= 100 ? pixelate(5, "0.5 1") : pixelate(3, "0.5 0.5"),
);
const footerFilter = pixelate(3, "0.5 1");

const footer = computed(() => {
  if (title === siteName) return description ?? "";
  return title.includes(siteName) ? "" : siteName;
});
</script>

<template>
  <div
    :style="{
      display: 'flex',
      width: '100%',
      height: '100%',
      position: 'relative',
      backgroundColor: '#0d0a09',
    }"
  >
    <img
      alt=""
      :src="background"
      :style="{
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
      }"
    />

    <div
      :style="{
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundImage:
          'radial-gradient(ellipse 100% 95% at 12% 10%, rgba(13, 10, 9, 0.62) 0%, rgba(13, 10, 9, 0.42) 45%, rgba(13, 10, 9, 0) 100%)',
      }"
    />

    <div
      :style="{
        position: 'absolute',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundImage: 'linear-gradient(to top, rgba(13, 10, 9, 0.5) 0%, rgba(13, 10, 9, 0) 24%)',
      }"
    />

    <div
      :style="{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '56px 72px 44px',
        position: 'relative',
      }"
    >
      <div
        :style="{
          display: 'flex',
          flexDirection: 'column',
          filter: titleFilter,
        }"
      >
        <div
          v-for="line in layout.lines"
          :key="line"
          :style="{
            fontSize: `${layout.size}px`,
            fontWeight: '400',
            lineHeight: '1.28',
            letterSpacing: '0.04em',
            whiteSpace: 'nowrap',
            color: '#ece2d2',
            fontFamily: 'Tinos, Zen Old Mincho, serif',
          }"
        >
          {{ line }}
        </div>
      </div>

      <div
        :style="{
          display: 'flex',
          justifyContent: 'flex-end',
          filter: footerFilter,
          fontSize: '52px',
          fontWeight: '400',
          letterSpacing: '0.04em',
          color: '#cfc4b4',
          fontFamily: 'Tinos, Zen Old Mincho, serif',
        }"
      >
        {{ footer }}
      </div>
    </div>
  </div>
</template>
