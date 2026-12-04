import { defineConfig, passthroughImageService } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const rawBase = process.env.PUBLIC_BASE_PATH || "/";
const base = rawBase === "/" ? "/" : `/${rawBase.replace(/^\/+|\/+$/g, "")}`;

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "https://desk-lamp.example",
  base,
  output: "static",
  trailingSlash: "ignore",
  build: { inlineStylesheets: "always" },
  image: { service: passthroughImageService() },
  integrations: [sitemap()],
  vite: { cacheDir: ".astro/vite", plugins: [tailwindcss()] },
});
