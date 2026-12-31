import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import {
  cleanBuildOutputDir,
  getWorkerBundleDir,
  writeAssets,
  writeRootConfig,
  writeWorkerConfig,
} from "@cloudflare/build-output-utils";
import { loadAndParseConfig } from "@cloudflare/config";
import type { ConfigContext, ModuleType } from "@cloudflare/config";
import { defineNuxtModule, useLogger } from "nuxt/kit";

const moduleType = (file: string): ModuleType => {
  if (file.endsWith(".mjs") || file.endsWith(".js")) return "esm";
  if (file.endsWith(".map")) return "sourcemap";
  if (file.endsWith(".wasm")) return "wasm";
  throw new Error(`Unexpected file in the server output of the Worker: ${file}`);
};

const filesUnder = async (dir: string): Promise<string[]> =>
  (await readdir(dir, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join("/"))
    .toSorted();

const depthOf = (path: string): number => path.split("/").length;

export const headersFile = (
  rules: Readonly<Record<string, { headers?: Readonly<Record<string, string>> }>>,
): string =>
  Object.entries(rules)
    .filter(([, rule]) => Object.keys(rule.headers ?? {}).length > 0)
    .toSorted(([a], [b]) => depthOf(a) - depthOf(b))
    .map(([path, rule]) =>
      [
        path.replace("/**", "/*"),
        ...Object.entries(rule.headers ?? {}).flatMap(([name, value]) => [
          `  ! ${name}`,
          `  ${name}: ${value}`,
        ]),
      ].join("\n"),
    )
    .join("\n")
    .concat("\n");

export const GUARD = `import worker from "./index.mjs";

export * from "./index.mjs";

export default {
  ...worker,
  async fetch(request, env, context) {
    const response = await worker.fetch(request, env, context);
    if (response.status !== 404 || !new URL(request.url).pathname.startsWith("/_nuxt/")) return response;
    const headers = new Headers(response.headers);
    headers.set("cache-control", "no-store");
    return new Response(response.body, { status: 404, statusText: response.statusText, headers });
  },
};
`;

export default defineNuxtModule({
  meta: { name: "cloudflare-build-output" },
  setup(_, nuxt) {
    const wanted = process.env.NITRO_PRESET === "cloudflare_module";
    if (!wanted || nuxt.options.dev || nuxt.options._prepare) return;
    const logger = useLogger("cloudflare-build-output");
    const root = nuxt.options.rootDir;
    nuxt.hook("nitro:init", (nitro) => {
      nitro.hooks.hook("compiled", async () => {
        const { serverDir, publicDir } = nitro.options.output;
        const context: ConfigContext = {
          isPreview: process.env.CLOUDFLARE_PREVIEW_BUILD === "true",
          mode: undefined,
        };
        const { config } = await loadAndParseConfig(join(root, "cloudflare.config.ts"), context);
        const { worker } = config;
        if (worker === undefined) throw new Error("cloudflare.config.ts defines no Worker.");
        const main = join(serverDir, "index.mjs");
        if (typeof worker.entrypoint !== "string" || resolve(root, worker.entrypoint) !== main)
          throw new Error(
            `The entrypoint in cloudflare.config.ts must be ${relative(root, main)}.`,
          );

        await writeFile(join(publicDir, "_headers"), headersFile(nitro.options.routeRules));
        await cleanBuildOutputDir(root);
        await writeRootConfig({
          root,
          settings: { accountId: config.accountId, complianceRegion: config.complianceRegion },
          buildContext: context,
          producer: { name: "nuxt", version: nuxt._version },
        });
        const bundleDir = getWorkerBundleDir(root);
        const modules: Record<string, { type: ModuleType }> = {};
        for (const file of await filesUnder(serverDir)) {
          const target = join(bundleDir, file);
          await mkdir(dirname(target), { recursive: true });
          await copyFile(join(serverDir, file), target);
          modules[file] = { type: moduleType(file) };
        }
        await writeFile(join(bundleDir, "guard.mjs"), GUARD);
        modules["guard.mjs"] = { type: "esm" };
        await writeAssets({ root, sourceDirectory: publicDir });
        await writeWorkerConfig({
          root,
          config: worker,
          manifest: { type: "complete", mainModule: "guard.mjs", modules },
        });
        logger.success(`Build Output for cf deploy: ${Object.keys(modules).length} files`);
      });
    });
  },
});
