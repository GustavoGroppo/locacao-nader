import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

const siteUrl = (process.env.PUBLIC_SITE_URL || "https://www.naderengenharia.com.br")
  .trim()
  .replace(/\/+$/, "");

export default defineConfig({
  site: siteUrl,
  output: "static",
  compressHTML: true,
  trailingSlash: "never",
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  image: {
    service: {
      entrypoint: "astro/assets/services/sharp",
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
