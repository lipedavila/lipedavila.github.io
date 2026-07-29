import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);
const formAction =
  "https://docs.google.com/forms/u/0/d/e/1FAIpQLSfOq1Yo3YMOaBsimtwx9VYhsy4091qGTrbfb9mSrh0aLmLtRQ/formResponse";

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
  assert.match(html, /Leandro d(?:&#x27;|')Avila/);
  assert.match(html, /Felipe d(?:&#x27;|')Avila/);
  assert.doesNotMatch(html, /Ávila|d’Ávila/);
  assert.ok(html.indexOf("Leandro + Felipe") < html.indexOf("Felipe d"));
  assert.match(html, /<strong>82<\/strong><span>páginas no livro-base<\/span>/);
  assert.doesNotMatch(html, /<strong>364<\/strong>/);
});

test("ships required assets and keeps every primary CTA inside the landing page", async () => {
  await Promise.all([
    access(new URL("public/hero-business-masters.png", templateRoot)),
    access(new URL("public/business-masters-social.png", templateRoot)),
    access(new URL("public/aulatotal-cognitive-logo.jpg", templateRoot)),
    access(new URL("public/jornada-business-masters.png", templateRoot)),
    access(new URL("public/jornada-do-sucesso-ebook.pdf", templateRoot)),
    access(new URL("public/jornada-do-sucesso-ebook-cover.png", templateRoot)),
    access(new URL("public/audio-base64/part-01.txt", templateRoot)),
    access(new URL("public/audio-base64/part-17.txt", templateRoot)),
  ]);

  const response = await render();
  const html = await response.text();
  const ctaMatches = html.match(/href="#cadastro"/g) ?? [];

  assert.ok(ctaMatches.length >= 4);
  assert.match(html, /id="cadastro"/);
  assert.match(html, /id="metodo"/);
  assert.match(html, /id="jornada"/);
  assert.match(html, /id="programa"/);
  assert.match(html, /id="professores"/);
});

test("posts the visible fields to Google Forms through the hidden backstage iframe", async () => {
  const response = await render();
  const html = await response.text();
  const escapedFormAction = formAction.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  assert.match(html, new RegExp(`action="${escapedFormAction}"`));
  assert.match(html, /target="business-masters-form-backstage"/);
  assert.match(html, /name="business-masters-form-backstage"/);
  assert.match(html, /name="entry\.972716576"/);
  assert.match(html, /name="entry\.1488741618"/);
  assert.match(html, /name="entry\.750446290"/);
  assert.match(html, /name="entry\.1745264497"/);
});
