// @ts-check
import { defineConfig } from "astro/config";
import tina from "@tinacms/astro/integration";
import { tinaAdminDevRedirect } from "@tinacms/astro/vite";

async function getAdapter() {
  const vercel = async () => (await import("@astrojs/vercel")).default();
  const cloudflare = async () => (await import("@astrojs/cloudflare")).default();
  const nodeStandalone = async () =>
    (await import("@astrojs/node")).default({ mode: "standalone" });

  switch (process.env.DEPLOY_ADAPTER) {
    case "cloudflare":
      return cloudflare();
    case "node":
      return nodeStandalone();
    case "vercel":
      return vercel();
    case "static":
      return undefined;
    case undefined:
      break;
    default:
      console.warn(
        `[astro.config] Adaptateur inconnu "${process.env.DEPLOY_ADAPTER}", détection automatique.`
      );
  }

  if (process.env.CF_PAGES || process.env.WORKERS_CI) return cloudflare();
  return nodeStandalone();
}

const site = process.env.SITE_URL || "https://www.celine-lunakim.com";
const base = process.env.ASTRO_BASE || "/";
const adapter = await getAdapter();

export default defineConfig({
  site,
  base,
  output: "static",
  ...(adapter ? { adapter } : {}),
  trailingSlash: "never",
  build: {
    format: "file",
    inlineStylesheets: "never",
  },
  integrations: [tina()],
  vite: {
    plugins: [tinaAdminDevRedirect()],
    ssr: {
      noExternal: ["@tinacms/astro", "@tinacms/bridge"],
    },
  },
});
