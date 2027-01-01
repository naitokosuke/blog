import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const ogBackgroundHash = createHash("sha256")
  .update(readFileSync(new URL("./public/og-background.png", import.meta.url)))
  .digest("hex")
  .slice(0, 8);

const onCloudflare = process.env.NITRO_PRESET === "cloudflare_module";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "./modules/content-assets.ts",
    "./modules/glsl-minify.ts",
    "./modules/font-subset.ts",
    "./modules/cloudflare-build-output.ts",
    "@nuxt/content",
    "@nuxt/fonts",
    "@nuxt/hints",
    "@nuxtjs/color-mode",
    "@nuxtjs/seo",
    "nuxt-studio",
    "@vizejs/nuxt",
  ],

  components: {
    dirs: [
      { path: "~/content/prose/heading", prefix: "Prose", pathPrefix: false },
      { path: "~/content/prose", prefix: "Prose", pathPrefix: false },
      { path: "~/content", pathPrefix: false },
      { path: "~/features", pathPrefix: false },
      { path: "~/primitives", pathPrefix: false },
    ],
  },

  imports: {
    autoImport: false,
  },
  devtools: { enabled: true },

  app: {
    head: {
      htmlAttrs: { lang: "ja" },
      meta: [
        { name: "author", content: "naitokosuke" },
        { name: "theme-color", content: "#1a1a1a" },
      ],
      link: [
        { rel: "icon", href: "/favicon.ico" },
        { rel: "alternate", type: "application/rss+xml", title: "RSS Feed", href: "/feed.xml" },
      ],
    },
  },
  // font-subset.css must stay last: its @font-face rules override the Google
  // subsets @nuxt/fonts injects into main.css, and a later rule wins
  css: ["~/assets/css/main.css", "~/assets/css/font-subset.css"],

  site: {
    url: "https://blog.naito.dev",
    name: "naitokosuke blog",
    defaultLocale: "ja",
  },
  colorMode: {
    classSuffix: "",
    persistOnLoad: false,
  },
  content: {
    database: onCloudflare
      ? { type: "d1", bindingName: "DB" }
      : { type: "postgresql", url: process.env.POSTGRES_URL || "" },
    experimental: {
      sqliteConnector: "native",
    },
  },

  runtimeConfig: {
    public: {
      ogBackground: `/og-background.png?v=${ogBackgroundHash}`,
    },
    content: {
      integrityCheck: true,
    },
    studio: {
      auth: {
        github: {
          clientId: "",
          clientSecret: "",
        },
      },
    },
  },

  experimental: {
    entryImportMap: false,
  },

  compatibilityDate: onCloudflare ? "2026-12-01" : "2024-09-19",

  nitro: {
    ...(onCloudflare ? { cloudflare: { deployConfig: false, nodeCompat: true } } : {}),
    prerender: {
      routes: ["/", "/feed.xml"],
      crawlLinks: true,
      failOnError: false,
      ...(onCloudflare ? { autoSubfolderIndex: false } : {}),
    },
  },
  vite: {
    css: {
      transformer: "lightningcss",
    },
    build: {
      cssMinify: "lightningcss",
    },
  },
  hooks: {
    // nuxt-studio's editing host is 745 KB (201 KB gzipped) and is imported
    // only after the session endpoint confirms an editor, but Nuxt still emits
    // a <link rel="prefetch"> for it, so every reader downloads it in the
    // background. Drop the hint; the chunk is still there when Studio asks.
    // The bundler sometimes emits the host as a shared chunk, and a shared
    // chunk keeps no source path - only the "host" name survives, so match on
    // that too. If a future version renames the file the prefetch comes back,
    // which costs bandwidth but breaks nothing.
    "build:manifest"(manifest) {
      for (const [key, entry] of Object.entries(manifest)) {
        const studio =
          key.includes("nuxt-studio") ||
          entry.src?.includes("nuxt-studio") ||
          entry.name === "host" ||
          entry.name === "host.dev";
        if (studio) {
          entry.prefetch = false;
          entry.preload = false;
        }
      }
    },
  },

  // nuxt-og-image reads only the first @font-face per family from app CSS,
  // which in font-subset.css is a Latin-only bucket, so OG images lost every
  // Japanese glyph. Declared here, the family reaches it with all the Google
  // subsets; pages still load font-subset.css on top, so readers see no change.
  fonts: {
    families: [
      { name: "Zen Old Mincho", weights: [400], global: true },
      // Latin and numerals: the classic Silent Hill games set their words in an
      // old Times. Tinos is the metric-compatible free Times; Latin only.
      { name: "Tinos", weights: [400], subsets: ["latin"], global: true },
    ],
  },

  ogImage: {
    zeroRuntime: true,
  },

  studio: {
    repository: {
      provider: "github",
      owner: "naitokosuke",
      repo: "blog",
      branch: "main",
    },
  },

  // Vize compiles the SFCs in place of @vitejs/plugin-vue. Its lint config
  // generator stays off: `vp lint` already loads the Vize preset from
  // vite.config.ts, and a second generated .oxlint.vize.json would be unread.
  vize: {
    lint: false,
  },
});
