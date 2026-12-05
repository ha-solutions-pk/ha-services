import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: process.env.SITE_URL || "https://agency.hanzlaahmad.com",
  integrations: [tailwind(), sitemap()],
  trailingSlash: "always",
});
