import { mkdir, readFile, writeFile, copyFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const site = "https://orzbear.github.io";
const dist = new URL("../dist/", import.meta.url);
const root = file => new URL(file, dist);

const escapeXml = value => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const escapeHtml = value => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const baseRoutes = [
  {
    path: "/",
    title: "Cho-Han Hsiung | Computational Social Scientist",
    description: "Computational social science research on political communication, Asia-Pacific politics, public policy, and AI methods.",
    lastmod: "2026-12-06",
  },
  {
    path: "/about",
    title: "About | Cho-Han Hsiung",
    description: "About Cho-Han Hsiung, a computational social scientist working across political communication, Asia-Pacific politics, and computational methods.",
  },
  {
    path: "/research",
    title: "Research | Cho-Han Hsiung",
    description: "Research by Cho-Han Hsiung on political communication, Asia-Pacific politics, and computational social science methods.",
  },
  {
    path: "/datasets",
    title: "Datasets | Cho-Han Hsiung",
    description: "Datasets and research resources by Cho-Han Hsiung, forthcoming as they are prepared for public release.",
  },
  {
    path: "/software",
    title: "Software | Cho-Han Hsiung",
    description: "Research software, computational policy applications, and AI systems by Cho-Han Hsiung.",
  },
  {
    path: "/writing",
    title: "Writing | Cho-Han Hsiung",
    description: "Policy, technology, and political analysis writing by Cho-Han Hsiung.",
  },
];

const projects = JSON.parse(await readFile(new URL("../src/data/projects.json", import.meta.url), "utf8"));
const writings = JSON.parse(await readFile(new URL("../src/data/writings.json", import.meta.url), "utf8"));
const writingFiles = new Set(await readdir(new URL("../content/writings/", import.meta.url)));
  const featuredSoftwareSlugs = new Set(["politext-annotate", "au-macro-report", "campmate", "semantic-code-architecture"]);

const routes = [
  ...baseRoutes,
  ...projects.map(project => ({
    path: `/software/${project.slug}`,
    title: `${project.title} | Software | Cho-Han Hsiung`,
    description: project.summary,
    includeInSitemap: featuredSoftwareSlugs.has(project.slug),
  })),
  ...writings
    .filter(writing => writingFiles.has(`${writing.id}.md`))
    .map(writing => ({
      path: `/writings/${writing.id}`,
      title: `${writing.title} | Writing | Cho-Han Hsiung`,
      description: writing.summary,
      lastmod: writing.date,
    })),
];

const legacyRoutes = [
  {
    path: "/projects",
    canonicalPath: "/software",
    title: "Software | Cho-Han Hsiung",
    description: "Research software, computational policy applications, and AI systems by Cho-Han Hsiung.",
    includeInSitemap: false,
  },
  ...projects.map(project => ({
    path: `/projects/${project.slug}`,
    canonicalPath: `/software/${project.slug}`,
    title: `${project.title} | Software | Cho-Han Hsiung`,
    description: project.summary,
    includeInSitemap: false,
  })),
];

routes.push(...legacyRoutes);

const sourceHtml = await readFile(root("index.html"), "utf8");
const today = "2026-12-06";

function jsonLd(route) {
  const type = route.path.startsWith("/writings/") ? "Article" : "WebPage";
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": type,
    name: route.title,
    description: route.description,
    url: `${site}${route.canonicalPath ?? route.path}`,
    ...(type === "Article" ? { author: { "@type": "Person", name: "Cho-Han Hsiung", url: `${site}/` } } : {}),
  });
}

function routeHtml(route) {
  const canonical = `${site}${route.canonicalPath ?? route.path}`;
  const head = `
    <title>${escapeHtml(route.title)}</title>
    <meta name="description" content="${escapeHtml(route.description)}" />
    <link rel="canonical" href="${canonical}" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:type" content="${route.path.startsWith("/writings/") ? "article" : "website"}" />
    <meta property="og:site_name" content="Cho-Han Hsiung" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <script type="application/ld+json">${jsonLd(route)}</script>`;
  return sourceHtml.replace(/<title>[\s\S]*?<\/title>[\s\S]*?<meta name="theme-color" content="#[^"]*" \/>/, `${head}\n    <meta name="theme-color" content="#f4f0e8" />`);
}

for (const route of routes) {
  const relative = route.path === "/" ? "" : route.path.slice(1);
  const directory = route.path === "/" ? dist : new URL(`${relative}/`, dist);
  await mkdir(directory, { recursive: true });
  await writeFile(new URL("index.html", directory), routeHtml(route));
  if (route.path !== "/") {
    await writeFile(root(`${relative}.html`), routeHtml(route));
  }
}

const urls = routes.filter(route => route.includeInSitemap !== false).map(route => `  <url>\n    <loc>${escapeXml(site + (route.canonicalPath ?? route.path))}</loc>\n    <lastmod>${escapeXml(route.lastmod ?? today)}</lastmod>\n  </url>`).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile(root("sitemap.xml"), sitemap);
await writeFile(root("robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
await copyFile(root("index.html"), root("404.html"));
await writeFile(root(".nojekyll"), "");

console.log(`Generated ${routes.length} route shells, sitemap.xml, robots.txt, 404.html, and .nojekyll`);
