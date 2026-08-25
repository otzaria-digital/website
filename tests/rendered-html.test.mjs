import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Otzaria Digital one-pager", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Otzaria Digital \| Technology, Data &amp; Growth<\/title>/i);
  assert.match(html, /Intelligence,/);
  assert.match(html, /commercialised\./);
  assert.match(html, /SaaS &amp; software platforms/);
  assert.match(html, /Legal notice/);
  assert.match(html, /17412003/);
  assert.match(html, /hello@otzaria-digital\.co\.uk/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton/);
});

test("keeps the production site and Vercel adapter configured", async () => {
  const [page, css, layout, packageJson, vercelConfig, vercelViteConfig] =
    await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../vercel.json", import.meta.url), "utf8"),
    readFile(new URL("../vite.config.vercel.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /id="capabilities"/);
  assert.match(page, /id="contact"/);
  assert.match(page, /id="legal"/);
  assert.match(css, /--acid:\s*#d7ff43/);
  assert.doesNotMatch(css, /@import\s+["']tailwindcss["']/);
  assert.match(layout, /locale:\s*"en_GB"/);
  assert.match(packageJson, /"build:vercel":\s*"vite build --config vite\.config\.vercel\.ts"/);
  assert.match(vercelConfig, /"framework":\s*null/);
  assert.match(vercelConfig, /"buildCommand":\s*"npm run build:vercel"/);
  assert.match(vercelViteConfig, /from "nitro\/vite"/);
  assert.match(vercelViteConfig, /plugins:\s*\[vinext\(\), nitro\(\)\]/);
});
