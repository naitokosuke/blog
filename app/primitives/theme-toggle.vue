<script setup lang="ts">
import { computed } from "vue";
import { useColorMode } from "#imports";

const colorMode = useColorMode();

const isDark = computed(() => colorMode.value === "dark");
const embedded = import.meta.client && window.self !== window.top;

function toggleTheme(): void {
  colorMode.preference = isDark.value ? "light" : "dark";
}
</script>

<template>
  <ClientOnly>
    <button
      v-if="!embedded"
      type="button"
      :aria-label="
        isDark ? '表の世界（ライトモード）に切り替える' : '裏の世界（ダークモード）に切り替える'
      "
      @click="toggleTheme"
    >
      <span>{{ isDark ? "表" : "裏" }}</span>
    </button>
    <template #fallback>
      <button type="button" aria-label="表と裏を切り替える"><span>暗</span></button>
    </template>
  </ClientOnly>
</template>

<style scoped>
@font-face {
  font-family: "Noto Serif JP";
  src:
    local("Noto Serif JP Regular"),
    local("Noto Serif JP"),
    url("/fonts/noto-serif-jp-omote.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+8868;
}

@font-face {
  font-family: "Noto Serif JP";
  src:
    local("Noto Serif JP Regular"),
    local("Noto Serif JP"),
    url("/fonts/noto-serif-jp-ura.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+88CF;
}

@font-face {
  font-family: "Noto Serif JP";
  src:
    local("Noto Serif JP Regular"),
    local("Noto Serif JP"),
    url("/fonts/noto-serif-jp-an.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
  unicode-range: U+6697;
}

button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  background: none;
  border: none;
  border-radius: 8px;
  color: var(--color-text-secondary);
  cursor: pointer;
  transition:
    background-color 0.2s,
    color 0.2s;
  font-family: "Noto Serif JP", serif;
  font-size: 18px;
  font-weight: 500;

  @media (width < 360px) {
    width: 34px;
  }

  &:hover {
    background-color: var(--color-bg-secondary);
    color: var(--color-text);
  }
}
</style>
