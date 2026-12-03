// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://www.pablogrius.com",
  output: "static",
  adapter: vercel({ webAnalytics: { enabled: false } }),
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", es: "es", fr: "fr" } },
      filter: (page) => !page.includes("/api/"),
    }),
  ],
  i18n: {
    locales: ["en", "es", "fr"],
    defaultLocale: "en",
    routing: { prefixDefaultLocale: false },
  },
  // Rutas de la versión anterior de la web
  redirects: {
    "/projects": "/#projects",
    "/project/ecommerce-market-intelligence-scraper": "/#projects",
    "/project/automated-incident-reporting-pipeline": "/#projects",
    "/project/real-time-sensor-data-platform": "/#projects",
    "/experience/comexsoft-python-engineer": "/#work",
    "/experience/tk-elevator-bi-analyst": "/#work",
    "/experience/ntt-data-software-engineer": "/#work",
    "/education/kingston-university-meng": "/#work",
    "/education/uc3m-bsc-computer-science": "/#work",
    "/education/unsw-exchange-computer-science": "/#work",
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
