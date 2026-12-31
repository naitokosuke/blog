import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "blog",
    domains: ["blog.naito.dev"],
    workersDev: true,
    previewUrls: true,
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./.output/server/index.mjs",
    assets: {
      htmlHandling: "auto-trailing-slash",
      notFoundHandling: "none",
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ name: "blog", id: "f4ae5a3c-1f99-4123-8d70-59966fdbf15d" }),
    },
    observability: { enabled: true },
  },
});
