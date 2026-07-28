import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);
const formUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSfOq1Yo3YMOaBsimtwx9VYhsy4091qGTrbfb9mSrh0aLmLtRQ/viewform?usp=header";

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

test("server-renders the Business Masters landing page and SEO metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Business Masters \| Gestão aplicada para empresas<\/title>/i,
  );
  assert.match(
    html,
    /<meta[^>]+property="og:image"[^>]+business-masters-social\.png/i,
  );
  assert.match(html, /Menos improviso\./);
  assert.match(html, /Mais <span>controle<\/span>/);
  assert.match(html, />Diagnóstico</);
  assert.match(html, />Decisão</);
  assert.match(html, />Implantação</);
  assert.match(html, />Resultado</);
  assert.match(html, /Felipe d’Ávila/);
  assert.match(html, /Leandro d’Ávila/);
});

test("ships required assets and connects every primary CTA to the published form", async () => {
  await Promise.all([
    access(new URL("public/hero-business-masters.png", templateRoot)),
    access(new URL("public/business-masters-social.png", templateRoot)),
    access(new URL("public/aulatotal-cognitive.svg", templateRoot)),
  ]);

  const response = await render();
  const html = await response.text();
  const escapedFormUrl = formUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const ctaMatches = html.match(new RegExp(escapedFormUrl, "g")) ?? [];

  assert.ok(ctaMatches.length >= 4);
  assert.match(html, /id="metodo"/);
  assert.match(html, /id="jornada"/);
  assert.match(html, /id="programa"/);
  assert.match(html, /id="professores"/);
});
