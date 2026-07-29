import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readFile, readdir, stat } from "node:fs/promises";

const clientDirectory = new URL("../dist/client/", import.meta.url);
const expectedPdfHash =
  "134da4d07b66b166c95445e5c6e85e675cd7bbe04fcb1ea9a3c74e9e39d77886";

const requiredFiles = [
  ".nojekyll",
  "404.html",
  "CNAME",
  "index.html",
  "aulatotal-cognitive-logo.jpg",
  "hero-business-masters.png",
  "jornada-business-masters.png",
  "jornada-do-sucesso-ebook-cover.png",
  "jornada-do-sucesso-ebook.pdf",
];

await Promise.all(
  requiredFiles.map((file) => access(new URL(file, clientDirectory))),
);

const html = await readFile(new URL("index.html", clientDirectory), "utf8");
assert.match(html, /<title>Business Masters \|/);
assert.match(html, /Leandro \+ Felipe/);
assert.match(html, /d&#x27;Avila/);
assert.doesNotMatch(html, /d&#x27;Ãvila|d&#x27;Ávila/);
assert.match(html, /<strong>82<\/strong><span>páginas no livro-base<\/span>/);
assert.match(html, /business-masters-form-backstage/);
assert.match(html, /entry\.972716576/);
assert.match(html, /entry\.1488741618/);
assert.match(html, /entry\.750446290/);
assert.match(html, /entry\.1745264497/);
assert.doesNotMatch(html, /\.vinext[\\/]fonts/);
assert.doesNotMatch(html, /[A-Za-z]:[\\/]Users[\\/]/);
assert.match(html, /\/assets\/_vinext_fonts\//);

const cname = await readFile(new URL("CNAME", clientDirectory), "utf8");
assert.equal(cname.trim(), "businessmasters.com.br");

const audioDirectory = new URL("audio-base64/", clientDirectory);
const audioParts = (await readdir(audioDirectory))
  .filter((file) => /^part-\d{2}\.txt$/.test(file))
  .sort();
assert.equal(audioParts.length, 17);
assert.deepEqual(audioParts, [
  "part-01.txt",
  "part-02.txt",
  "part-03.txt",
  "part-04.txt",
  "part-05.txt",
  "part-06.txt",
  "part-07.txt",
  "part-08.txt",
  "part-09.txt",
  "part-10.txt",
  "part-11.txt",
  "part-12.txt",
  "part-13.txt",
  "part-14.txt",
  "part-15.txt",
  "part-16.txt",
  "part-17.txt",
]);
for (const part of audioParts) {
  assert.ok((await stat(new URL(part, audioDirectory))).size > 0);
}

const pdf = await readFile(
  new URL("jornada-do-sucesso-ebook.pdf", clientDirectory),
);
assert.equal(pdf.length, 751_685);
assert.equal(createHash("sha256").update(pdf).digest("hex"), expectedPdfHash);

const assets = await readdir(new URL("assets/", clientDirectory));
const clientJavaScript = (
  await Promise.all(
    assets
      .filter((file) => file.endsWith(".js"))
      .map((file) => readFile(new URL(`assets/${file}`, clientDirectory), "utf8")),
  )
).join("\n");
assert.match(clientJavaScript, /jornada-do-sucesso-ebook\.pdf/);
assert.match(clientJavaScript, /audio-base64\/part-/);

console.log("Static GitHub Pages package verified.");
