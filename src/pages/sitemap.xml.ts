import type { APIRoute } from "astro";
import { loadBlogFiles, loadPageFile, loadSiteFile } from "../lib/content";

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function abs(site: string, path: string): string {
  if (!path) return site;
  if (path.startsWith("http")) return path;
  return `${site}${path.startsWith("/") ? path : `/${path}`}`;
}

function imageTag(site: string, loc: string, caption: string): string {
  if (!loc) return "";
  return `    <image:image>
      <image:loc>${xmlEscape(abs(site, loc))}</image:loc>
      <image:title>${xmlEscape(`${caption} — Céline Lunakim`)}</image:title>
      <image:caption>${xmlEscape(caption)}</image:caption>
    </image:image>`;
}

function collectPageImages(page: any, site: any): Array<{ loc: string; caption: string }> {
  const images: Array<{ loc: string; caption: string }> = [];
  if (page?.seo?.ogImage) images.push({ loc: page.seo.ogImage, caption: page.seo.ogImageAlt || page.seo.title || "" });
  for (const block of page?.blocks || []) {
    if (block.image) images.push({ loc: block.image, caption: block.imageAlt || block.title || "" });
    for (const card of block.cards || []) {
      if (card.image) images.push({ loc: card.image, caption: card.imageAlt || card.title || "" });
    }
    for (const item of block.items || []) {
      if (item.image) images.push({ loc: item.image, caption: item.imageAlt || item.title || "" });
    }
    for (const post of block.posts || []) {
      if (post.image) images.push({ loc: post.image, caption: post.imageAlt || post.slug || "" });
    }
    if (block._template === "clients" && site.clients_image) {
      images.push({ loc: site.clients_image, caption: site.clients_image_alt || site.clients_title || "" });
    }
  }
  const seen = new Set<string>();
  return images.filter((image) => {
    if (!image.loc || seen.has(image.loc)) return false;
    seen.add(image.loc);
    return true;
  });
}

export const GET: APIRoute = () => {
  const siteData = loadSiteFile();
  const site = (siteData.site_url || "https://www.celine-lunakim.com").replace(/\/$/, "");
  const lastmod = new Date().toISOString().slice(0, 10);
  const pages = [
    { slug: "accueil", loc: `${site}/` },
    { slug: "ateliers-creatifs", loc: `${site}/ateliers-creatifs.html` },
    { slug: "evjf-baby-shower", loc: `${site}/evjf-baby-shower.html` },
    { slug: "entreprises", loc: `${site}/entreprises.html` },
    { slug: "collectivites", loc: `${site}/collectivites.html` },
    { slug: "contact", loc: `${site}/contact.html` },
  ];
  const posts = loadBlogFiles();

  const urls: string[] = [];
  for (const page of pages) {
    const data = loadPageFile(page.slug);
    const images = collectPageImages(data, siteData).map((image) => imageTag(site, image.loc, image.caption)).join("\n");
    urls.push(`  <url>
    <loc>${xmlEscape(page.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
${images}
  </url>`);
  }

  urls.push(`  <url>
    <loc>${xmlEscape(`${site}/blog/`)}</loc>
    <lastmod>${lastmod}</lastmod>
${imageTag(site, "/assets/img/hero-atelier-floral.webp", "Blog DIY et ateliers créatifs de Céline Lunakim")}
  </url>`);

  for (const post of posts) {
    urls.push(`  <url>
    <loc>${xmlEscape(`${site}/blog/${post.slug}.html`)}</loc>
    <lastmod>${xmlEscape(post.date.slice(0, 10) || lastmod)}</lastmod>
${imageTag(site, post.image, post.imageAlt || post.title)}
  </url>`);
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
