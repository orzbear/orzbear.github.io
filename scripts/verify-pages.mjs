import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = new URL("../dist/", import.meta.url);
const distPath = fileURLToPath(dist);
const text = async file => readFile(new URL(file, dist), "utf8");

const required = [
  "index.html",
  "about/index.html",
  "research/index.html",
  "datasets/index.html",
  "software/index.html",
  "projects/index.html",
  "writing/index.html",
  "robots.txt",
  "sitemap.xml",
];

for (const file of required) await access(new URL(file, dist));

const html = await text("index.html");
if (html.includes("/src/main.tsx") || html.includes("./src/main.tsx")) {
  throw new Error("dist/index.html still references source TypeScript instead of a built asset");
}

const scripts = [...html.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g)].map(match => match[1]);
if (!scripts.length || scripts.some(src => !src.includes("/assets/") || !src.endsWith(".js"))) {
  throw new Error(`Invalid production module script URL(s): ${scripts.join(", ")}`);
}

for (const src of scripts) await access(join(distPath, src.replace(/^\//, "")));

if (!(await text("robots.txt")).includes("Sitemap: https://orzbear.github.io/sitemap.xml")) {
  throw new Error("robots.txt does not reference the production sitemap");
}

console.log(`Verified Pages artifact: ${required.length} required files and ${scripts.length} JavaScript module(s)`);
