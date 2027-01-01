<!-- The words of a PlayStation game were drawn at 320 or 640 pixels across and
     blown up to the screen, so every stroke came out in square steps. These
     filters do the same to live text: take one sample per block and fill the
     block with it. The text stays text (it selects, copies, and is read
     aloud); only its picture is coarsened. The steps are sized to the type
     the way a 480-line screen sized them: a glyph some 14 to 20 blocks tall.

     The sizes live in `tuning` (pixel-tuning.ts); the CSS (assets/css/main.css) picks
     which filter each kind of text takes, by role and by the screen's
     density, so changing a size never touches it.

     A block of N CSS pixels, cut for a screen of D device pixels to the CSS
     pixel:
       mean    the text blurred over about a block, then moved so that the
               value a block takes lies on the block's last device pixel
       map     a tile one block wide whose red and green say, for each
               device pixel, how far right and down that last pixel is; it is
               laid in stripes, the widest first
       fill    the mean read through the map, so that every pixel of a block
               takes the one value

     A phone's reading text has a block of a whole number of device pixels
     (1.5 CSS pixels would be 4.5 on a 3x screen and could not tile evenly).
     Its cell is one device pixel, so the sample holds one value as it is, and
     a dilate grows it over the block, spilling into each neighbour where the
     darker one wins. WebKit rounds a tile to whole CSS pixels, so the tile
     is D blocks wide and its D cells are placed by offset copies, made
     inside the one tile before it is repeated.

     Written to draw the same in Chromium and WebKit (Safari, and every
     browser on iOS), and to be cheap to paint in both:
       no primitive has an x or y; on an HTML element WebKit measures them
         from somewhere other than the element's corner, so a cell placed at
         0,0 fell outside and the words came out blank
       every dilate radius is a whole number of CSS pixels; WebKit drops a
         radius of 0.5
       the map only points right and down; the two round a step left or up
         to different pixels
       nothing the size of the text is read twice; Chromium works a result
         out again for every primitive that reads it, so a block filled by
         four copies was blurred four times

     Each text filter has a -soft twin for small print and reading text: the
     steps laid over the sharp drawing rather than replacing it, so the edges
     still stair-step but every stroke keeps its true shape. -->
<script setup lang="ts">
import { tuning } from "./pixel-tuning";

const half = (n: number) => Math.floor((n - 1) / 2);

// A block of a whole number of CSS pixels
const css = (id: string, density: number, edge: string, size: number) => {
  const block = size * density;
  const reach = 2 * block;
  return {
    id: `${id}-x${density}`,
    tile: size,
    spread: size * tuning.spread,
    shade: size,
    edge,
    move: (block - 1 - half(size) * density - half(density)) / density,
    scale: reach / density,
    stripes: Array.from({ length: block }, (_, far) => ({
      size: (block - far) / density,
      level: Math.round(255 * (0.5 + far / reach)),
    })),
    cell: 0,
    cells: [] as number[],
    radius: 0,
  };
};

// A block of `block` device pixels on a screen of `density`
const device = (id: string, density: number, block: number): Block => ({
  id: `${id}-x${density}`,
  tile: block,
  spread: (block / density) * tuning.spread,
  shade: block / density,
  edge: tuning.edge,
  move: 0,
  scale: 0,
  stripes: [],
  cell: 1 / density,
  cells: Array.from({ length: density - 1 }, (_, i) => ((i + 1) * block) / density),
  radius: Math.ceil(half(block) / density),
});

type Block = ReturnType<typeof css>;

const withSoft = (f: Block) => [
  { ...f, soft: false },
  { ...f, id: `${f.id}-soft`, soft: true },
];

const filters = [
  ...Object.entries(tuning.edgeByDensity).flatMap(([density, edge]) => [
    { ...css("pixel-title", Number(density), edge, tuning.wide.title), soft: false },
    ...withSoft(css("pixel-text", Number(density), edge, tuning.wide.text)),
    { ...css("pixel-phone-title", Number(density), edge, tuning.phone.title), soft: false },
  ]),
  ...Object.entries(tuning.phone.text).flatMap(([density, block]) =>
    withSoft(device("pixel-phone", Number(density), block)),
  ),
];
</script>

<template>
  <svg aria-hidden="true" class="pixel-filters" focusable="false">
    <filter
      v-for="f in filters"
      :id="f.id"
      :key="f.id"
      color-interpolation-filters="sRGB"
      height="100%"
      width="100%"
      x="0"
      y="0"
    >
      <template v-if="f.stripes.length">
        <feGaussianBlur in="SourceGraphic" :stdDeviation="f.spread" />
        <feOffset :dx="f.move" :dy="f.move" result="mean" />
        <feFlood
          v-for="s in f.stripes"
          :key="s.size"
          :flood-color="`rgb(${s.level},0,0)`"
          :height="f.tile"
          :result="`x${s.size}`"
          :width="s.size"
        />
        <feMerge :height="f.tile" result="across" :width="f.tile">
          <feMergeNode v-for="s in f.stripes" :key="s.size" :in="`x${s.size}`" />
        </feMerge>
        <feFlood
          v-for="s in f.stripes"
          :key="s.size"
          :flood-color="`rgb(0,${s.level},0)`"
          :height="s.size"
          :result="`y${s.size}`"
          :width="f.tile"
        />
        <feMerge :height="f.tile" result="down" :width="f.tile">
          <feMergeNode v-for="s in f.stripes" :key="s.size" :in="`y${s.size}`" />
        </feMerge>
        <feComposite
          :height="f.tile"
          in="across"
          in2="down"
          k2="1"
          k3="1"
          operator="arithmetic"
          :width="f.tile"
        />
        <feTile result="map" />
        <feDisplacementMap
          in="mean"
          in2="map"
          result="coarse"
          :scale="f.scale"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </template>
      <template v-else>
        <feGaussianBlur in="SourceGraphic" result="mean" :stdDeviation="f.spread" />
        <!-- grid -->
        <feFlood :height="f.cell" result="cell" :width="f.cell" />
        <feOffset
          v-for="c in f.cells"
          :key="c"
          :dx="c"
          :height="f.tile"
          in="cell"
          :result="`gx${c}`"
          :width="f.tile"
        />
        <feMerge :height="f.tile" result="columns" :width="f.tile">
          <feMergeNode in="cell" />
          <feMergeNode v-for="c in f.cells" :key="c" :in="`gx${c}`" />
        </feMerge>
        <feOffset
          v-for="c in f.cells"
          :key="c"
          :dy="c"
          :height="f.tile"
          in="columns"
          :result="`gy${c}`"
          :width="f.tile"
        />
        <feMerge :height="f.tile" :width="f.tile">
          <feMergeNode in="columns" />
          <feMergeNode v-for="c in f.cells" :key="c" :in="`gy${c}`" />
        </feMerge>
        <feTile result="grid" />
        <!-- sample -->
        <feComposite in="mean" in2="grid" operator="in" />
        <!-- fill -->
        <feMorphology operator="dilate" :radius="f.radius" result="coarse" />
      </template>
      <feComposite
        v-if="f.soft"
        in="coarse"
        in2="SourceGraphic"
        :k2="tuning.softMix"
        :k3="1 - tuning.softMix"
        operator="arithmetic"
      />
      <feComponentTransfer>
        <feFuncA :tableValues="f.edge" type="table" />
      </feComponentTransfer>
      <feDropShadow class="shade" :dx="f.shade" :dy="f.shade" stdDeviation="0" />
    </filter>
  </svg>
</template>

<style scoped>
/* Takes no room; the filters are only referenced from CSS */
.pixel-filters {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
}

.shade {
  flood-color: var(--pixel-shade);
}
</style>
