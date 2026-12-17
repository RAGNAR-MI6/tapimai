// Writes a ready-made HTML file for every page and language.
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
const {
  render,
  DICT,
  posts,
  LANGS,
  SLUGS,
  home,
  postPath,
  parseRoute,
  PHONE_TEL,
} = await import("../dist-ssr/entry-server.js");

// Netlify sets URL during its build. Without it, absolute-URL tags are skipped.
const site = (process.env.URL || "").replace(/\/$/, "");
const template = await readFile("dist/index.html", "utf8");
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const paths = LANGS.flatMap(({ code }) => [
  home(code),
  ...SLUGS.map((s) => postPath(code, s)),
]);

for (const path of [...paths, "/404"]) {
  const route = parseRoute(path);
  const t = DICT[route.lang];
  const post = route.page === "post" ? posts[route.slug][route.lang] : null;
  const title =
    route.page === "404"
      ? t.notFound.title
      : post
        ? `${post.title} | ${t.short}`
        : t.meta.title;
  const desc = post ? post.summary : t.meta.desc;
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:type" content="website" />`,
  ];
  if (route.page === "404")
    head.push('<meta name="robots" content="noindex" />');
  else if (site) {
    head.push(
      `<link rel="canonical" href="${site}${path}" />`,
      `<meta property="og:image" content="${site}/images/plant-inside.jpg" />`,
    );
    for (const { code } of LANGS) {
      const alt = route.slug ? postPath(code, route.slug) : home(code);
      head.push(
        `<link rel="alternate" hreflang="${code}" href="${site}${alt}" />`,
      );
    }
  }
  if (route.page === "home") {
    head.push(
      `<script type="application/ld+json">${JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: t.name,
        telephone: PHONE_TEL,
        foundingDate: "2019",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Daul, Shindkheda",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        ...(site && { url: site, logo: `${site}/images/logo.png` }),
      })}</script>`,
    );
  }
  const html = template
    .replace('<html lang="en">', `<html lang="${route.lang}">`)
    .replace("<!--head-->", () => head.join("\n  "))
    .replace("<!--app-->", () => render(path));
  const file = path === "/404" ? "dist/404.html" : `dist${path}index.html`;
  await mkdir(file.slice(0, file.lastIndexOf("/")), { recursive: true });
  await writeFile(file, html);
}

if (site) {
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join("\n")}\n</urlset>\n`,
  );
}
await writeFile(
  "dist/robots.txt",
  `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ""}`,
);
await rm("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${paths.length} pages + 404`);
