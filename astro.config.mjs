import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

const site = "https://lumen-lab-eta.vercel.app";

export default defineConfig({
  site,
  compressHTML: true,
  prefetch: false,
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => {
        const path = page.replace(site, "");
        if (path.startsWith("/formato/")) return false;
        if (path.includes("/404")) return false;
        if (path === "/articulos/de-proyecto-a-maestria/") return false;
        return true;
      },
    }),
  ],
});
