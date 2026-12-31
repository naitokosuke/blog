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
      backgroundColor: '#c9c9c5',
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
          'radial-gradient(ellipse 95% 90% at 18% 12%, rgba(206, 209, 205, 0.78) 0%, rgba(206, 209, 205, 0.6) 48%, rgba(206, 209, 205, 0) 100%)',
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
          'linear-gradient(to top, rgba(13, 10, 9, 0.56) 0%, rgba(13, 10, 9, 0.3) 14%, rgba(13, 10, 9, 0) 30%)',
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
        }"
      >
        <div
          v-for="line in layout.lines"
          :key="line"
          :style="{
            fontSize: `${layout.size}px`,
            fontWeight: '400',
            lineHeight: '1.28',
            letterSpacing: '0.01em',
            whiteSpace: 'nowrap',
            color: '#1d1916',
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
          fontSize: '36px',
          fontWeight: '400',
          letterSpacing: '0.04em',
          color: '#e6dccd',
          fontFamily: 'Tinos, Zen Old Mincho, serif',
        }"
      >
        {{ footer }}
      </div>
    </div>
  </div>
</template>
