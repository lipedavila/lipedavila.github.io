import { copyFile, mkdir, writeFile } from "node:fs/promises";

const siteOrigin = "https://businessmasters.com.br";
const clientDirectory = new URL("../dist/client/", import.meta.url);
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("static-export", `${process.pid}-${Date.now()}`);

const { default: worker } = await import(workerUrl.href);
const response = await worker.fetch(
  new Request(`${siteOrigin}/`, {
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

if (!response.ok) {
  throw new Error(
    `Static export failed with ${response.status} ${response.statusText}`,
  );
}

const contentType = response.headers.get("content-type") ?? "";
if (!contentType.toLowerCase().startsWith("text/html")) {
  throw new Error(`Static export returned an unexpected type: ${contentType}`);
}

const renderedHtml = await response.text();
const html = renderedHtml.replace(
  /url\((?:[A-Za-z]:)?[^)\r\n]*?[\\/]\.vinext[\\/]fonts[\\/]([^)]+)\)/g,
  (_, fontPath) =>
    `url(/assets/_vinext_fonts/${fontPath.replaceAll("\\", "/")})`,
);
if (!html.includes("<title>Business Masters |")) {
  throw new Error("Static export did not contain the Business Masters page.");
}
if (html.includes(".vinext/fonts") || html.includes(".vinext\\fonts")) {
  throw new Error("Static export still contains a local font path.");
}

await mkdir(clientDirectory, { recursive: true });
await writeFile(new URL("index.html", clientDirectory), html, "utf8");
await copyFile(
  new URL("index.html", clientDirectory),
  new URL("404.html", clientDirectory),
);
await writeFile(new URL(".nojekyll", clientDirectory), "", "utf8");
await writeFile(
  new URL("CNAME", clientDirectory),
  "businessmasters.com.br\n",
  "utf8",
);

console.log(
  `GitHub Pages export ready: ${html.length.toLocaleString("en-US")} bytes`,
);
