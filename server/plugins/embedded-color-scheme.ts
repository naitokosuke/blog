import { defineNitroPlugin } from "#imports";

const followEmbedder = [
  "(()=>{",
  "if(window.self===window.top)return;",
  'document.documentElement.dataset.embedded="";',
  "const helper=window.__NUXT_COLOR_MODE__;",
  "if(!helper)return;",
  "const scheme=helper.getColorScheme();",
  "helper.removeColorScheme(helper.value);",
  "helper.addColorScheme(scheme);",
  'helper.preference="system";',
  "helper.value=scheme;",
  "})()",
].join("");

export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook("render:html", (html) => {
    html.bodyPrepend.push(`<script>${followEmbedder}</script>`);
  });
});
