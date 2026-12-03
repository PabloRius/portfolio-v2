// Genera public/cv/*.pdf a partir de /cv, /es/cv y /fr/cv.
// Uso: npm run build && npm run cv
// Necesita Playwright con Chromium (npx playwright install chromium).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = ".vercel/output/static";
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (!extname(p)) p = join(p, "index.html");
  try {
    const body = await readFile(join(ROOT, p));
    res.writeHead(200, { "Content-Type": TYPES[extname(p)] ?? "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const lang of ["en", "es", "fr"]) {
    await page.emulateMedia({ media: "print", colorScheme: "light" });
    await page.goto(`${base}${lang === "en" ? "" : "/" + lang}/cv`, { waitUntil: "networkidle" });
    const pages = await page.evaluate(() => Math.ceil(document.querySelector(".cv").scrollHeight / 1130));
    if (pages > 1) console.warn(`⚠ ${lang}: el CV ocupa más de una página`);
    await page.pdf({ path: `public/cv/pablo-garcia-rius-cv-${lang}.pdf`, format: "A4", printBackground: true, pageRanges: "1" });
    console.log("ok", lang);
  }
} finally {
  await browser.close();
  server.close();
}
