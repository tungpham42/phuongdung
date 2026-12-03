/**
 * Runs after `react-scripts build` (see scripts/prerender.js). Writes real HTML,
 * with its own <head>, for every public page so crawlers and link previews
 * do not have to execute JavaScript.
 */
import React from "react";
import fs from "fs";
import path from "path";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import { createCache, extractStyle, StyleProvider } from "@ant-design/cssinjs";
import App from "../src/App";
import { theme } from "../src/theme";
import { buildShop } from "../src/shop";
import { getSeo, jsonLd, metaTags, PAGES, scriptJson } from "../src/seo";
import { InitialData, loadDishes, loadShop } from "../src/siteData";

const BUILD = path.resolve("build");
const TIMEOUT_MS = 20000;

const withTimeout = <T,>(promise: Promise<T>) =>
  Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("timed out")), TIMEOUT_MS),
    ),
  ]);

/** A failed read must not break the deploy: that part is then loaded in the browser. */
async function read<T>(label: string, load: () => Promise<T>) {
  try {
    return await withTimeout(load());
  } catch (e) {
    console.warn(`prerender: could not read ${label}:`, (e as Error).message);
    return undefined;
  }
}

async function loadData(): Promise<InitialData> {
  if (!process.env.REACT_APP_FIREBASE_PROJECT_ID) {
    console.warn("prerender: REACT_APP_FIREBASE_* not set, building without menu and shop data");
    return {};
  }
  const [shop, dishes] = await Promise.all([
    read("site/shop", loadShop),
    read("dishes", loadDishes),
  ]);
  return { shop, dishes };
}

const attr = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function renderPage(template: string, pathname: string, data: InitialData) {
  const cache = createCache();
  const body = renderToString(
    <StyleProvider cache={cache}>
      <ConfigProvider theme={theme}>
        <StaticRouter location={pathname}>
          <App initialData={data} />
        </StaticRouter>
      </ConfigProvider>
    </StyleProvider>,
  );

  const shop = data.shop ?? buildShop();
  const seo = getSeo(pathname, shop);
  const schema = jsonLd(pathname, shop, data.dishes ?? []);
  const head = [
    `<title>${attr(seo.title)}</title>`,
    ...metaTags(seo, shop).map(([a, key, content]) => `<meta ${a}="${key}" content="${attr(content)}"/>`),
    seo.url && `<link rel="canonical" href="${seo.url}"/>`,
    schema && `<script type="application/ld+json" id="ld-json">${scriptJson(schema)}</script>`,
    extractStyle(cache),
  ]
    .filter(Boolean)
    .join("");

  // Replacer functions keep "$" in the content from being treated as a pattern.
  return template
    .replace("</head>", () => `${head}</head>`)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${body}</div><script>window.__SITE_DATA__=${scriptJson(data)}</script>`,
    );
}

async function main() {
  const source = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
  if (!source.includes('<div id="root"></div>')) {
    throw new Error("build/index.html has no empty #root (run `npm run build` again)");
  }
  // The title and description in public/index.html are replaced per page.
  const template = source
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "");

  // Empty shell for /admin: no public content, never indexed.
  fs.writeFileSync(
    path.join(BUILD, "app.html"),
    source.replace("</head>", '<meta name="robots" content="noindex, nofollow"/></head>'),
  );

  const data = await loadData();
  for (const page of [...PAGES, "/404"]) {
    const file = page === "/" ? "index.html" : `${page.slice(1)}.html`;
    fs.writeFileSync(path.join(BUILD, file), renderPage(template, page, data));
    console.log(`prerender: ${page} -> build/${file}`);
  }
}

// Firestore keeps connections open, so exit explicitly.
main().then(
  () => process.exit(0),
  (e) => {
    console.error(e);
    process.exit(1);
  },
);
