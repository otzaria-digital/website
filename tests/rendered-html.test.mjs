import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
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

test("server-renders the Otzaria Digital homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Technology, Marketing &amp; Growth \| Otzaria Digital<\/title>/i);
  assert.match(html, /Intelligence,/);
  assert.match(html, /commercialised\./);
  assert.match(html, /A full-service growth studio/);
  assert.match(html, /WordPress &amp; Shopify/);
  assert.match(html, /Meta &amp; Google Ads/);
  assert.match(html, /Photo &amp; video production/);
  assert.match(html, /href="\/capabilities"/);
  assert.match(html, /href="\/studio"/);
  assert.match(html, /href="\/contact"/);
  assert.match(html, /href="\/legal"/);
  assert.doesNotMatch(html, /Your site is taking shape|react-loading-skeleton/);
});

test("server-renders every primary page", async (t) => {
  const routes = [
    ["/capabilities", /Ten capabilities\./, /Social &amp; community management/],
    ["/studio", /Specialists,/, /Working principles/],
    ["/contact", /Bring us the/, /hello@otzaria-digital\.co\.uk/],
    ["/legal", /Legal/, /17412003/],
  ];

  for (const [pathname, heading, detail] of routes) {
    await t.test(pathname, async () => {
      const response = await render(pathname);
      assert.equal(response.status, 200);
      assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
      const html = await response.text();
      assert.match(html, heading);
      assert.match(html, detail);
    });
  }
});

test("renders the complete UK legal and privacy information", async () => {
  const response = await render("/legal");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /50 Princes Street, Ipswich, England, IP1 1RJ/);
  assert.match(html, /Terms of website use/);
  assert.match(html, /UK GDPR privacy notice/);
  assert.match(html, /International transfers/);
  assert.match(html, /does not intentionally set analytics, advertising or personalisation/);
  assert.match(html, /Information Commissioner/);
  assert.match(html, /UK GDPR/);
  assert.doesNotMatch(html, /Last updated/);
});

test("presents the complete marketing services requested", async () => {
  const response = await render("/capabilities");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Custom WordPress and Shopify sites/);
  assert.match(html, /eight years of international brand experience/);
  assert.match(html, /Social &amp; community management/);
  assert.match(html, /influencer sourcing, outreach and partnership negotiation/);
  assert.match(html, /Meta &amp; Google advertising/);
  assert.match(html, /e-commerce, brand portraits and advertising films/);
});

test("uses British English conventions throughout public-facing copy", async () => {
  const copyFiles = [
    "../app/layout.tsx",
    "../app/page.tsx",
    "../app/capabilities/page.tsx",
    "../app/studio/page.tsx",
    "../app/contact/page.tsx",
    "../app/legal/page.tsx",
    "../app/_components/PageHero.tsx",
    "../app/_components/SiteHeader.tsx",
    "../app/_components/SiteFooter.tsx",
  ];
  const source = (
    await Promise.all(copyFiles.map((path) => readFile(new URL(path, import.meta.url), "utf8")))
  ).join("\n");

  assert.match(source, /<html lang="en-GB">/);
  assert.match(source, /locale:\s*"en_GB"/);
  assert.match(source, /commercialised/);
  assert.match(source, /optimisation/);
  assert.match(source, /programmes/);
  assert.match(source, /behaviour/);
  assert.doesNotMatch(source, /\bdata\b/i);
  assert.doesNotMatch(
    source,
    /\b(?:analyze|analyzed|analyzing|behavior|center|commercialized|customization|favorite|fulfill|modeling|optimization|organization|organizational|personalization|specialized|standardized|summarized|traveling|unauthorized)\b/i,
  );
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

  assert.match(page, /href="\/capabilities"/);
  assert.match(page, /href="\/contact"/);
  assert.match(page, /href="\/studio"/);
  assert.match(css, /--acid:\s*#d7ff43/);
  assert.doesNotMatch(css, /@import\s+["']tailwindcss["']/);
  assert.match(layout, /locale:\s*"en_GB"/);
  assert.match(packageJson, /"build:vercel":\s*"vite build --config vite\.config\.vercel\.ts"/);
  assert.match(vercelConfig, /"framework":\s*null/);
  assert.match(vercelConfig, /"buildCommand":\s*"npm run build:vercel"/);
  assert.match(vercelViteConfig, /from "nitro\/vite"/);
  assert.match(vercelViteConfig, /plugins:\s*\[vinext\(\), nitro\(\)\]/);
});
